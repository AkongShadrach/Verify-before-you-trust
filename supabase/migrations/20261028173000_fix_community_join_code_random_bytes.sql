-- pgcrypto is installed in the extensions schema, while these SECURITY DEFINER
-- functions intentionally use an empty search_path. Qualify the function call.
do $$
declare r record; v_def text;
begin
 for r in
   select p.oid
   from pg_proc p
   join pg_namespace n on n.oid=p.pronamespace
   where n.nspname='public'
     and p.proname in ('create_competition_community','rotate_competition_community_join_code')
     and p.prosrc ilike '%gen_random_bytes%'
 loop
   v_def := pg_get_functiondef(r.oid);
   v_def := replace(v_def, 'gen_random_bytes(', 'extensions.gen_random_bytes(');
   execute v_def;
 end loop;
end $$;
