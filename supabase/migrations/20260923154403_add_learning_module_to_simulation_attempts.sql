alter table public.simulation_attempts
add column if not exists learning_module_slug text;
