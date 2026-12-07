import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";
export const runtime="nodejs";export const dynamic="force-dynamic";
const fail=(message:string,status:number)=>NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});
export async function GET(request:Request){try{
 const auth=await createSupabaseServerClient();const {data:{user},error}=await auth.auth.getUser();if(error||!user)return fail("Sign in with your public CybaKong account.",401);
 const {data:root,error:pe}=await auth.rpc("is_cybakong_public_root_admin" as never);if(pe)return fail("Root Admin permission could not be verified.",503);if(root!==true)return fail("Not authorised to administer communities.",403);
 const params=new URL(request.url).searchParams,search=(params.get("q")||"").trim().slice(0,80),page=Math.max(1,Number(params.get("page"))||1),size=20;
 const db=createSupabaseAdminClient() as unknown as SupabaseClient<any>;
 let q=db.from("competition_communities").select("id,name,description,community_type,created_by,created_at",{count:"exact"}).order("created_at",{ascending:false});
 if(search)q=q.ilike("name","%"+search.replace(/[%_,]/g,"")+"%");
 const {data:communities,error:ce,count}=await q.range((page-1)*size,page*size-1);if(ce)throw ce;
 const rows=communities||[],ids=rows.map((c:any)=>c.id),owners=[...new Set(rows.map((c:any)=>c.created_by))];
 const [{data:members,error:me},{data:profiles,error:pe2}]=await Promise.all([
  ids.length?db.from("competition_community_members").select("community_id,user_id,role").in("community_id",ids):Promise.resolve({data:[],error:null}),
  owners.length?db.from("profiles").select("id,username,display_name").in("id",owners):Promise.resolve({data:[],error:null})
 ]);if(me)throw me;if(pe2)throw pe2;
 const counts=new Map<string,{total:number;admins:number}>();for(const m of members||[]){const v=counts.get(m.community_id)||{total:0,admins:0};v.total++;if(m.role==="owner"||m.role==="admin")v.admins++;counts.set(m.community_id,v);}
 const names=new Map((profiles||[]).map((p:any)=>[p.id,p.display_name||p.username||"CybaKong user"]));
 return NextResponse.json({communities:rows.map((c:any)=>({id:c.id,name:c.name,description:c.description,community_type:c.community_type,owner_pi_uid:c.created_by,owner_username:names.get(c.created_by)||"CybaKong user",created_at:c.created_at,member_count:counts.get(c.id)?.total||0,administrator_count:counts.get(c.id)?.admins||0,status:"active"})),pagination:{page,page_size:size,total:count||0,total_pages:Math.max(1,Math.ceil((count||0)/size))}},{headers:{"Cache-Control":"private,no-store"}});
}catch(e){console.error("[Public CybaKong Admin Communities]",e);return fail("The public community directory could not be loaded.",503);}}
