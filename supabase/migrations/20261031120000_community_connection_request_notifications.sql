CREATE OR REPLACE FUNCTION public.request_competition_community_connection(p_requester_community_id uuid,p_target_community_id uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public','pg_temp'
AS $function$
DECLARE v_user uuid:=auth.uid(); v_a uuid; v_b uuid; v_existing public.competition_community_connections%rowtype; v_requester_name text; v_target_name text;
BEGIN
 IF v_user IS NULL THEN RAISE EXCEPTION 'Sign in to request a community connection.'; END IF;
 IF p_requester_community_id=p_target_community_id THEN RAISE EXCEPTION 'Choose a different community.'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.competition_community_members m WHERE m.community_id=p_requester_community_id AND m.user_id=v_user AND m.role IN ('owner','admin')) THEN RAISE EXCEPTION 'Only a community owner or admin can request an official connection.'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.competition_communities c WHERE c.id=p_target_community_id AND c.discovery_visibility='discoverable' AND c.competition_requests_enabled=true) THEN RAISE EXCEPTION 'This community is not accepting connection requests.'; END IF;
 SELECT name INTO v_requester_name FROM public.competition_communities WHERE id=p_requester_community_id;
 SELECT name INTO v_target_name FROM public.competition_communities WHERE id=p_target_community_id;
 v_a:=least(p_requester_community_id,p_target_community_id); v_b:=greatest(p_requester_community_id,p_target_community_id);
 SELECT * INTO v_existing FROM public.competition_community_connections WHERE community_a_id=v_a AND community_b_id=v_b FOR UPDATE;
 IF FOUND THEN
  IF v_existing.status='approved' THEN RAISE EXCEPTION 'These communities are already connected.'; END IF;
  IF v_existing.status='pending' THEN RAISE EXCEPTION 'A connection request is already pending.'; END IF;
  UPDATE public.competition_community_connections SET status='pending',requested_by=v_user,requester_community_id=p_requester_community_id,target_community_id=p_target_community_id,responded_by=NULL,responded_at=NULL,created_at=now() WHERE id=v_existing.id RETURNING * INTO v_existing;
 ELSE
  INSERT INTO public.competition_community_connections(community_a_id,community_b_id,requested_by,requester_community_id,target_community_id) VALUES(v_a,v_b,v_user,p_requester_community_id,p_target_community_id) RETURNING * INTO v_existing;
 END IF;
 INSERT INTO public.user_notifications(user_id,type,title,body,data,dedupe_key)
 SELECT m.user_id,'community_connection_request_received','New community connection request',
  format('%s has requested to connect with %s.',v_requester_name,v_target_name),
  jsonb_build_object('connection_id',v_existing.id,'href','/competition/communities/connections?connection='||v_existing.id::text),
  'community_connection_received:'||v_existing.id::text||':'||m.user_id::text
 FROM public.competition_community_members m WHERE m.community_id=p_target_community_id AND m.role IN ('owner','admin')
 ON CONFLICT(user_id,dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
 RETURN jsonb_build_object('connection_id',v_existing.id,'status',v_existing.status);
END $function$;

CREATE OR REPLACE FUNCTION public.respond_competition_community_connection(p_connection_id uuid,p_approve boolean)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public','pg_temp'
AS $function$
DECLARE v_user uuid:=auth.uid(); v_row public.competition_community_connections%rowtype; v_requester_name text; v_target_name text; v_status text;
BEGIN
 IF v_user IS NULL THEN RAISE EXCEPTION 'Sign in first.'; END IF;
 SELECT * INTO v_row FROM public.competition_community_connections WHERE id=p_connection_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Connection request not found.'; END IF;
 IF v_row.status<>'pending' THEN RAISE EXCEPTION 'This request is no longer pending.'; END IF;
 IF v_row.target_community_id IS NULL OR NOT EXISTS(SELECT 1 FROM public.competition_community_members m WHERE m.community_id=v_row.target_community_id AND m.user_id=v_user AND m.role IN ('owner','admin')) THEN RAISE EXCEPTION 'Only an owner or admin of the receiving community can respond.'; END IF;
 UPDATE public.competition_community_connections SET status=CASE WHEN p_approve THEN 'approved' ELSE 'declined' END,responded_by=v_user,responded_at=now() WHERE id=p_connection_id RETURNING * INTO v_row;
 SELECT name INTO v_requester_name FROM public.competition_communities WHERE id=v_row.requester_community_id;
 SELECT name INTO v_target_name FROM public.competition_communities WHERE id=v_row.target_community_id;
 v_status:=CASE WHEN p_approve THEN 'accepted' ELSE 'declined' END;
 INSERT INTO public.user_notifications(user_id,type,title,body,data,dedupe_key)
 SELECT m.user_id,
  CASE WHEN p_approve THEN 'community_connection_request_accepted' ELSE 'community_connection_request_declined' END,
  CASE WHEN p_approve THEN 'Community connection request accepted' ELSE 'Community connection request declined' END,
  CASE WHEN p_approve THEN format('%s accepted your community connection request.',v_target_name) ELSE format('%s declined your community connection request.',v_target_name) END,
  jsonb_build_object('connection_id',v_row.id,'status',v_status,'href','/competition/communities/connections?connection='||v_row.id::text),
  'community_connection_response:'||v_row.id::text||':'||m.user_id::text
 FROM public.competition_community_members m WHERE m.community_id=v_row.requester_community_id AND m.role IN ('owner','admin')
 ON CONFLICT(user_id,dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
 RETURN jsonb_build_object('connection_id',v_row.id,'status',v_row.status);
END $function$;