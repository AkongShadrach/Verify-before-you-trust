-- Allow the trusted server-side Pi simulation API to read a learner's
-- simulation attempt history. Browser roles remain without direct access.
grant select on table public.cybertrust_pi_simulation_attempts to service_role;
