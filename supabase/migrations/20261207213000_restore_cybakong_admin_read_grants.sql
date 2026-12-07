-- Restore server-side read access required by the public CybaKong Root Admin
-- community directory and competition operations views.
-- These tables remain protected from browser roles; service_role is used only
-- by trusted server-side API routes.
GRANT SELECT ON TABLE
  public.competition_communities,
  public.competition_community_members,
  public.intercommunity_competitions,
  public.intercommunity_competition_players
TO service_role;
