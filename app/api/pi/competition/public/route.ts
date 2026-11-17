import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
function dbClient(){const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)throw new Error("Competition storage is not configured.");return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});}
function fail(message:string,status=503){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});}
export async function GET(request:NextRequest){
 try{
  const db=dbClient(),competitionId=request.nextUrl.searchParams.get("competition_id");
  let query=db.from("cybertrust_pi_intercommunity_competitions").select("id,title,description,starts_at,ends_at,status,community_a_id,community_b_id,created_at").in("status",["accepted"]).order("starts_at",{ascending:true}).limit(30);
  if(competitionId)query=query.eq("id",competitionId);
  const {data:rows,error}=await query;if(error)throw error;
  const competitions=rows||[];
  if(!competitions.length)return NextResponse.json(competitionId?{competition:null}:{competitions:[]},{headers:{"Cache-Control":"public,max-age=0,s-maxage=2,stale-while-revalidate=5"}});
  const communityIds=[...new Set(competitions.flatMap(c=>[c.community_a_id,c.community_b_id]))];
  const [{data:communities,error:communityError},{data:players,error:playerError}]=await Promise.all([
   db.from("cybertrust_pi_competition_communities").select("id,name,discovery_visibility").in("id",communityIds),
   db.from("cybertrust_pi_intercommunity_competition_players").select("competition_id,community_id,pi_uid,joined_at").in("competition_id",competitions.map(c=>c.id))
  ]);
  if(communityError)throw communityError;if(playerError)throw playerError;
  const communityMap=new Map((communities||[]).map(c=>[c.id,c]));
  const visible=competitions.filter(c=>communityMap.get(c.community_a_id)?.discovery_visibility==="discoverable"&&communityMap.get(c.community_b_id)?.discovery_visibility==="discoverable");
  if(competitionId&&!visible.length)return NextResponse.json({competition:null},{headers:{"Cache-Control":"no-store"}});
  const pRows=(players||[]).filter(p=>visible.some(c=>c.id===p.competition_id));
  const uids=[...new Set(pRows.map(p=>p.pi_uid))];
  const earliest=visible.length?new Date(Math.min(...visible.map(c=>new Date(c.starts_at).getTime()))).toISOString():null;
  const latest=visible.length?new Date(Math.max(...visible.map(c=>new Date(c.ends_at).getTime()))).toISOString():null;
  const {data:events,error:eventError}=uids.length&&earliest&&latest?await db.from("cybertrust_pi_activity").select("pi_uid,xp_earned,created_at").in("pi_uid",uids).gt("xp_earned",0).gte("created_at",earliest).lte("created_at",latest).order("created_at",{ascending:true}).range(0,9999):{data:[],error:null};
  if(eventError)throw eventError;
  const now=Date.now();
  const result=visible.map(c=>{
   const start=new Date(c.starts_at).getTime(),end=new Date(c.ends_at).getTime();
   const status=now<start?"upcoming":now<=end?"live":"completed";
   const scoreEnd=Math.min(now,end);
   const roster=pRows.filter(p=>p.competition_id===c.id).map(p=>{
    const eventXp=(events||[]).reduce((sum,e)=>{const t=new Date(e.created_at).getTime();return e.pi_uid===p.pi_uid&&t>=start&&t<=scoreEnd?sum+Math.max(0,Number(e.xp_earned)||0):sum;},0);
    return {pi_uid:p.pi_uid,community_id:p.community_id,event_xp:eventXp};
   });
   const team=(id:string)=>{const members=roster.filter(p=>p.community_id===id);return {count:members.length,total_xp:members.reduce((sum,p)=>sum+p.event_xp,0),participants:members.sort((a,b)=>b.event_xp-a.event_xp).map(p=>({pi_uid:p.pi_uid,event_xp:p.event_xp}))};};
   return {id:c.id,title:c.title,description:c.description,starts_at:c.starts_at,ends_at:c.ends_at,status,community_a:communityMap.get(c.community_a_id)?.name||"Community A",community_b:communityMap.get(c.community_b_id)?.name||"Community B",teams:{a:team(c.community_a_id),b:team(c.community_b_id)}};
  }).filter(c=>c.status!=="completed"||new Date(c.ends_at).getTime()+7*86400000>=now);
  const headers={"Cache-Control":"public,max-age=0,s-maxage=2,stale-while-revalidate=5"};
  if(competitionId)return NextResponse.json({competition:result[0]||null},{headers});
  return NextResponse.json({competitions:result},{headers});
 }catch(error){console.error("[CyberTrust public competitions] GET failed",error);return fail("Public community competitions are temporarily unavailable.");}
}
