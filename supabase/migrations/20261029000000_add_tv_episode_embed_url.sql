alter table public.tv_episodes
  add column if not exists embed_url text;

-- Use EngineSpeak's supported embed URL for the already-published first episode.
update public.tv_episodes
set embed_url = split_part(video_url, '?', 1) || '?embed=1'
where embed_url is null
  and video_url like '%enginespeak.com/session/%/watch%';

-- For existing non-EngineSpeak episodes, preserve the current URL as the player source.
update public.tv_episodes
set embed_url = video_url
where embed_url is null;
