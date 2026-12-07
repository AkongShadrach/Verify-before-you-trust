import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const fail=(message:string,status:number)=>NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});
export async function GET(request:Request){
 try{
  const auth=await createSupabaseServerClient(); const {data:{user},error}=await auth.auth.getUser();
  if(error||!user)return fail("Sign in with your public CybaKong account.",401);
  const {data:root,error:permissionError}=await auth.rpc("is_cybakong_public_root_admin" as never);
  if(permissionError)return fail("Root Admin permission could not be verified.",503);
  if(root!==true)return fail("Not authorised to manage public CybaKong users.",403);
  const params=new URL(request.url).searchParams,search=(params.get("q")||"").trim().toLowerCase().slice(0,100);
  const page=Math.max(1,Number(params.get("page"))||1),pageSize=25;
  const db=createSupabaseAdminClient();
  const {data:list,error:listError}=await db.auth.admin.listUsers({page:1,perPage:1000});
  if(listError)throw listError;
  const all=list.users||[],ids=all.map(u=>u.id);
  const {data:profiles,error:profileError}=ids.length?await db.from("profiles").select("id,username,display_name,account_status").in("id",ids):{data:[],error:null};
  if(profileError)throw profileError;
  const profileMap=new Map((profiles||[]).map(p=>[p.id,p]));
  const mapped=all.map(u=>{const p=profileMap.get(u.id);return {email:u.email||"",pi_username:p?.display_name||p?.username||u.email?.split("@")[0]||"CybaKong user",created_at:u.created_at,last_login_at:u.last_sign_in_at,onboarding_completed:Boolean(u.user_metadata?.onboarding_completed||u.app_metadata?.onboarding_completed),account_status:p?.account_status||"active"};})
   .filter(u=>!search||(u.email+" "+u.pi_username).toLowerCase().includes(search))
   .sort((a,b)=>new Date(b.created_at||0).getTime()-new Date(a.created_at||0).getTime());
  const from=(page-1)*pageSize,users=mapped.slice(from,from+pageSize);
  return NextResponse.json({users,pagination:{page,page_size:pageSize,total:mapped.length,total_pages:Math.max(1,Math.ceil(mapped.length/pageSize))},generated_at:new Date().toISOString()},{headers:{"Cache-Control":"private,no-store"}});
 }catch(e){console.error("[Public CybaKong Admin Users]",e);return fail("The public user directory could not be loaded.",503);}
}