import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE_NAME = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };

function readSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature), wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    return typeof payload.uid === "string" && typeof payload.exp === "number" && payload.exp > Math.floor(Date.now()/1000) ? payload : null;
  } catch { return null; }
}
function dbClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CyberTrust event storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}
function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
async function access(request: NextRequest, communityId: string) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return { response: fail("Your Pi session has expired. Sign in with Pi again.", 401) };
  const db = dbClient();
  const { data: profile, error: pe } = await db.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
  if (pe) throw pe;
  if (!profile) return { response: fail("Your Pi profile could not be verified.", 403) };
  const { data: membership, error: me } = await db.from("cybertrust_pi_competition_community_members")
    .select("role").eq("community_id", communityId).eq("pi_uid", session.uid).maybeSingle();
  if (me) throw me;
  if (!membership) return { response: fail("You are not a member of this community.", 403) };
  return { db, uid: session.uid, role: membership.role as "owner" | "admin" | "member" };
}
type Ctx = { params: Promise<{ communityId: string }> };

export async function GET(request: NextRequest, route: Ctx) {
  try {
    const { communityId } = await route.params;
    const ctx = await access(request, communityId);
    if ("response" in ctx) return ctx.response;
    const { data: community, error: ce } = await ctx.db.from("cybertrust_pi_competition_communities")
      .select("id,name,community_type").eq("id", communityId).maybeSingle();
    if (ce) throw ce;
    if (!community) return fail("Community not found.", 404);
    const { data: events, error: ee } = await ctx.db.from("cybertrust_pi_competition_community_events")
      .select("id,title,description,starts_at,ends_at,status,created_by_pi_uid,created_at")
      .eq("community_id", communityId).order("starts_at", { ascending: false });
    if (ee) throw ee;
    const ids = (events || []).map(e => e.id);
    const { data: players, error: pe } = ids.length
      ? await ctx.db.from("cybertrust_pi_competition_community_event_players").select("event_id,pi_uid,baseline_xp,joined_at").in("event_id", ids)
      : { data: [], error: null };
    if (pe) throw pe;
    const uids = [...new Set((players || []).map(p => p.pi_uid))];
    const [{ data: profiles, error: pfe }, { data: progress, error: pre }] = await Promise.all([
      uids.length ? ctx.db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", uids) : Promise.resolve({data:[],error:null}),
      uids.length ? ctx.db.from("cybertrust_pi_progress").select("pi_uid,total_xp,current_level,current_streak").in("pi_uid", uids) : Promise.resolve({data:[],error:null}),
    ]);
    if (pfe) throw pfe;
    if (pre) throw pre;
    const profileMap = new Map((profiles || []).map(p => [p.pi_uid,p]));
    const progressMap = new Map((progress || []).map(p => [p.pi_uid,p]));
    const playerMap = new Map<string, any[]>();
    (players || []).forEach(p => playerMap.set(p.event_id,[...(playerMap.get(p.event_id)||[]),p]));
    const now = Date.now();
    const result = (events || []).map(event => {
      const roster = (playerMap.get(event.id)||[]).map(p => {
        const current = progressMap.get(p.pi_uid);
        return { pi_uid:p.pi_uid, username:profileMap.get(p.pi_uid)?.pi_username || "Pioneer",
          baseline_xp:Number(p.baseline_xp), total_xp:current?.total_xp || 0,
          event_xp:Math.max(0,(current?.total_xp || 0)-Number(p.baseline_xp)),
          current_level:current?.current_level || 1, current_streak:current?.current_streak || 0,
          joined_at:p.joined_at, is_current_user:p.pi_uid===ctx.uid };
      }).sort((a,b)=>b.event_xp-a.event_xp || a.username.localeCompare(b.username))
        .map((p,i)=>({...p,rank:i+1}));
      const start = new Date(event.starts_at).getTime(), end = new Date(event.ends_at).getTime();
      const status = event.status === "cancelled" ? "cancelled" : now < start ? "scheduled" : now <= end ? "active" : "completed";
      return {...event,status,participant_count:roster.length,participants:roster,
        is_registered:roster.some(p=>p.pi_uid===ctx.uid),can_manage:ctx.role==="owner"||ctx.role==="admin"};
    });
    return NextResponse.json({community,actor_role:ctx.role,events:result},{headers:{"Cache-Control":"private, no-store"}});
  } catch(e) {
    console.error("[CyberTrust Community Events] Load failed:",e);
    return fail("Community competitions could not be loaded right now.",503);
  }
}

export async function POST(request: NextRequest, route: Ctx) {
  const origin=request.headers.get("origin");
  if(origin && origin!==request.nextUrl.origin) return fail("Request origin was not accepted.",403);
  try {
    const {communityId}=await route.params;
    const ctx=await access(request,communityId);
    if("response" in ctx) return ctx.response;
    const body=await request.json().catch(()=>null) as Record<string,unknown>|null;
    if(!body || typeof body.action!=="string") return fail("Choose a valid event action.");
    if(body.action==="create") {
      if(ctx.role!=="owner" && ctx.role!=="admin") return fail("Only community owners and admins can schedule competitions.",403);
      const title=typeof body.title==="string"?body.title.trim():"";
      const description=typeof body.description==="string"?body.description.trim():"";
      const starts=typeof body.starts_at==="string"?Date.parse(body.starts_at):NaN;
      const ends=typeof body.ends_at==="string"?Date.parse(body.ends_at):NaN;
      if(title.length<4||title.length>100) return fail("Competition title must be 4 to 100 characters.");
      if(description.length>1000) return fail("Description must be 1,000 characters or fewer.");
      if(!Number.isFinite(starts)||!Number.isFinite(ends)||starts<=Date.now()||ends<=starts) return fail("Choose a future start and an end time after the start.");
      if(ends-starts>31*24*60*60*1000) return fail("A community competition cannot run longer than 31 days.");
      const {data:event,error}=await ctx.db.from("cybertrust_pi_competition_community_events")
        .insert({community_id:communityId,title,description,starts_at:new Date(starts).toISOString(),ends_at:new Date(ends).toISOString(),created_by_pi_uid:ctx.uid})
        .select("id,title,description,starts_at,ends_at,status,created_at").single();
      if(error) throw error;
      return NextResponse.json({success:true,event},{status:201,headers:{"Cache-Control":"no-store"}});
    }
    const eventId=typeof body.event_id==="string"?body.event_id:"";
    if(!eventId) return fail("Choose a competition.");
    const {data:event,error:eventError}=await ctx.db.from("cybertrust_pi_competition_community_events")
      .select("id,starts_at,ends_at,status").eq("id",eventId).eq("community_id",communityId).maybeSingle();
    if(eventError) throw eventError;
    if(!event) return fail("Competition not found.",404);
    if(body.action==="join") {
      if(event.status==="cancelled" || Date.now()>=new Date(event.ends_at).getTime()) return fail("Registration for this competition has closed.",409);
      const {data:progress,error:progressError}=await ctx.db.from("cybertrust_pi_progress").select("total_xp").eq("pi_uid",ctx.uid).maybeSingle();
      if(progressError) throw progressError;
      const {error}=await ctx.db.from("cybertrust_pi_competition_community_event_players")
        .insert({event_id:eventId,pi_uid:ctx.uid,baseline_xp:progress?.total_xp||0});
      if(error?.code==="23505") return fail("You are already registered for this competition.",409);
      if(error) throw error;
      return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
    }
    if(body.action==="leave") {
      if(Date.now()>=new Date(event.starts_at).getTime()) return fail("You can no longer withdraw after the competition starts.",409);
      const {error}=await ctx.db.from("cybertrust_pi_competition_community_event_players").delete().eq("event_id",eventId).eq("pi_uid",ctx.uid);
      if(error) throw error;
      return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
    }
    if(body.action==="cancel") {
      if(ctx.role!=="owner" && ctx.role!=="admin") return fail("Only community owners and admins can cancel competitions.",403);
      if(event.status==="completed") return fail("A completed competition cannot be cancelled.",409);
      const {error}=await ctx.db.from("cybertrust_pi_competition_community_events").update({status:"cancelled"}).eq("id",eventId);
      if(error) throw error;
      return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
    }
    return fail("Unsupported competition action.");
  } catch(e) {
    console.error("[CyberTrust Community Events] Action failed:",e);
    return fail("We could not complete that competition action. Please try again.",503);
  }
}
