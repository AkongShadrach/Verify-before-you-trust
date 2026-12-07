import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";
export const runtime="nodejs";export const dynamic="force-dynamic";
const fail=(message:string,status:number)=>NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});
export async function GET(){try{
 const auth=await createSupabaseServerClient();const {data:{user},error}=await auth.auth.getUser();if(error||!user)return fail("Sign in with your public CybaKong account.",401);
 const {data:root,error:pe}=await auth.rpc("is_cybakong_public_root_admin" as never);if(pe)return fail("Root Admin permission could not be verified.",503);if(root!==true)return fail("Not authorised to access Premium administration.",403);
 const db=createSupabaseAdminClient() as unknown as SupabaseClient<any>;
 const [{data:payments,error:payError,count},{data:subscriptions,error:subError},{data:events,error:eventError},{data:userList,error:userError}]=await Promise.all([
  db.from("cybakong_public_payments").select("id,user_id,subscription_id,reference,provider_transaction_id,amount_minor,currency,plan_key,status,raw_verification,verified_at,created_at,paid_at",{count:"exact"}).order("created_at",{ascending:false}).limit(200),
  db.from("cybakong_public_subscriptions").select("id,user_id,plan_key,status,starts_at,current_period_start,current_period_end,created_at").order("created_at",{ascending:false}).limit(200),
  db.from("cybakong_public_entitlement_events").select("id,user_id,event_type,details,created_at").order("created_at",{ascending:false}).limit(100),
  db.auth.admin.listUsers({page:1,perPage:1000})
 ]);
 for(const e of [payError,subError,eventError,userError])if(e)throw e;
 const users=new Map((userList.users||[]).map((u:any)=>[u.id,u.email||u.user_metadata?.username||"Public user"]));
 const paymentRows=payments||[],subscriptionRows=subscriptions||[];
 const success=paymentRows.filter((p:any)=>p.status==="success");
 const total=success.reduce((n:number,p:any)=>n+Number(p.amount_minor||0),0)/100;
 const statuses=["pending","success","failed","abandoned","refunded","reversed"];
 return NextResponse.json({
  network:{name:"Paystack · Public CybaKong"},generated_at:new Date().toISOString(),total_records:count??paymentRows.length,
  summary:{payments:count??paymentRows.length,verified_payments:success.length,active_subscriptions:subscriptionRows.filter((s:any)=>s.status==="active"&&(!s.current_period_end||new Date(s.current_period_end).getTime()>Date.now())).length,pi_verified_total:total,status_counts:Object.fromEntries(statuses.map(s=>[s,paymentRows.filter((p:any)=>p.status===s).length]))},
  payments:paymentRows.map((p:any)=>({id:p.id,email:users.get(p.user_id)||"",username:(users.get(p.user_id)||"Public user").split("@")[0],payment_reference:p.reference,plan_key:p.plan_key,amount:Number(p.amount_minor||0)/100,currency:p.currency,status:p.status,network:"Paystack",transaction_id:p.provider_transaction_id||null,transaction_verified:p.status==="success"&&Boolean(p.provider_transaction_id),verified_at:p.verified_at,created_at:p.created_at,subscription_id:p.subscription_id})),
  subscriptions:subscriptionRows.map((s:any)=>({id:s.id,email:users.get(s.user_id)||"",username:(users.get(s.user_id)||"Public user").split("@")[0],plan_key:s.plan_key,status:s.status,starts_at:s.starts_at||s.current_period_start,expires_at:s.current_period_end,payment_reference:null,created_at:s.created_at})),
  events:(events||[]).map((e:any)=>({id:e.id,username:(users.get(e.user_id)||"Public user").split("@")[0],event_type:e.event_type,details:e.details||{},created_at:e.created_at})),
  scope:"Public Paystack payment and subscription records only. Pi UID accounts and Pi payment records are excluded."
 },{headers:{"Cache-Control":"private,no-store"}});
}catch(e){console.error("[Public CybaKong Admin Premium]",e);return fail("Public Premium payment and subscription records could not be loaded.",503);}}
