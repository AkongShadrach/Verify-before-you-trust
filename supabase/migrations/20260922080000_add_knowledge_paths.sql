alter table public.knowledge_articles
  add column if not exists knowledge_path text not null default 'both'
  check (knowledge_path in ('personal','business','both'));

update public.knowledge_articles ka
set knowledge_path = 'business'
where ka.security_area_id = (
  select id
  from public.security_areas
  where name = 'Business & Organization Security'
)
and ka.published = true;

create index if not exists knowledge_articles_path_area_idx
  on public.knowledge_articles(knowledge_path, published, security_area_id);

notify pgrst, 'reload schema';
