revoke all on function public.start_cybertrust_pi_simulation_attempt(text, text, text, text, text, jsonb, boolean) from public;
revoke all on function public.start_cybertrust_pi_simulation_attempt(text, text, text, text, text, jsonb, boolean) from anon, authenticated;
grant execute on function public.start_cybertrust_pi_simulation_attempt(text, text, text, text, text, jsonb, boolean) to service_role;
