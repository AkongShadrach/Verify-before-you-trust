-- VERIFY BEFORE YOU TRUST
-- Incident Library: structured, searchable, public incident records.

create table if not exists public.incidents (
  id text primary key,
  slug text not null unique,
  title text not null,
  summary text not null,
  country text not null default 'Nigeria',
  category text not null,
  severity text not null default 'Medium' check (severity in ('Low', 'Medium', 'High', 'Critical')),
  status text not null default 'Preliminary',
  date_reported date,
  attack_chain jsonb not null default '[]'::jsonb,
  warning_signs jsonb not null default '[]'::jsonb,
  confirmed_facts jsonb not null default '[]'::jsonb,
  hypotheses jsonb not null default '[]'::jsonb,
  lessons jsonb not null default '[]'::jsonb,
  response_steps jsonb not null default '[]'::jsonb,
  source_urls jsonb not null default '[]'::jsonb,
  related_tools jsonb not null default '[]'::jsonb,
  related_learning jsonb not null default '[]'::jsonb,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists incidents_published_idx on public.incidents (published);
create index if not exists incidents_country_idx on public.incidents (country);
create index if not exists incidents_category_idx on public.incidents (category);
create index if not exists incidents_severity_idx on public.incidents (severity);
create index if not exists incidents_date_reported_idx on public.incidents (date_reported desc);

alter table public.incidents enable row level security;

drop policy if exists "Public can read published incidents" on public.incidents;
create policy "Public can read published incidents"
on public.incidents
for select
using (published = true);

-- Keep updated_at accurate when an incident record changes.
create or replace function public.set_incident_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists incidents_set_updated_at on public.incidents;
create trigger incidents_set_updated_at
before update on public.incidents
for each row execute function public.set_incident_updated_at();

-- CASE 001: The APK Trap
insert into public.incidents (
  id, slug, title, summary, country, category, severity, status, date_reported,
  attack_chain, warning_signs, confirmed_facts, hypotheses, lessons, response_steps,
  source_urls, related_tools, related_learning, published
)
values (
  '001',
  'the-apk-trap',
  'The APK Trap',
  'Movie download → APK → financial compromise',
  'Nigeria',
  'Mobile Malware',
  'High',
  'Preliminary',
  '2026-09-15',
  '[
    {"step":1,"label":"Facebook movie","description":"A movie/entertainment prompt created the initial trust opportunity."},
    {"step":2,"label":"Malicious website","description":"The user was redirected away from the official app store."},
    {"step":3,"label":"Two APKs","description":"Two applications were reportedly downloaded/installed."},
    {"step":4,"label":"VPN permission","description":"A sensitive VPN permission was reportedly granted."},
    {"step":5,"label":"Device anomaly","description":"The phone became inaccessible and showed unexpected Android/reboot-type behaviour."},
    {"step":6,"label":"Financial activity","description":"Unauthorized financial activity was later identified."},
    {"step":7,"label":"External transfer","description":"Funds were moved to an external bank account."},
    {"step":8,"label":"Loan attempt","description":"A high-value FairMoney loan attempt was reportedly discovered."}
  ]'::jsonb,
  '[
    {"signal":"External redirect","what_to_do":"Do not follow an external download path simply because it promises a movie, app or free service.","case_action":"He should have stopped before clicking the external download path."},
    {"signal":"Direct APK download","what_to_do":"Do not download an unsecured APK from an unknown website. Verify the official app source first.","case_action":"He should not have downloaded or installed the APK."},
    {"signal":"Two apps installing together","what_to_do":"Stop when an installation behaves differently from what you expected. Do not continue until both apps and their source are verified.","case_action":"He should have stopped the installation and verified why a second application appeared."},
    {"signal":"Sensitive VPN permission","what_to_do":"Do not grant a sensitive permission just to make an unfamiliar app work. Check what the permission enables and whether the app genuinely needs it.","case_action":"He should not have granted the VPN permission until the app and permission were independently verified."},
    {"signal":"Unexpected device behaviour","what_to_do":"Treat unexplained reboots, lockouts or unusual system behaviour as a reason to stop using the device for critical accounts.","case_action":"He should have moved immediately to a known-clean device for critical financial activity."},
    {"signal":"Suspicious banking message","what_to_do":"Never provide a banking PIN because a message claims it is needed to reverse or verify a transaction. Contact the bank through an official channel.","case_action":"He did not enter the PIN, which prevented that message from obtaining the credential."}
  ]'::jsonb,
  '[
    "The victim was following a Facebook movie/entertainment prompt.",
    "The link redirected him away from Google Play.",
    "Two APKs were reportedly downloaded/installed, including one presented as a TV application and another called Bado TV.",
    "The victim reports granting VPN permission.",
    "OPay repeatedly closed when he attempted an airtime transaction before the FairMoney incident.",
    "A suspicious FirstBank message asked for a PIN to reverse an unfamiliar transaction; the victim did not enter it.",
    "The surviving FairMoney records show the separate 4:13 PM and 4:20 PM transactions described in the case.",
    "The phone was later factory-reset, so the original APKs and local device evidence are unavailable."
  ]'::jsonb,
  '[
    "The malicious application may have interfered with the device or financial activity.",
    "The Android/reboot screen may have created a period in which the victim could not observe or respond to activity.",
    "The compromise could have involved remote control, accessibility abuse, credential/session compromise, VPN-related behaviour, or another mechanism.",
    "Phone cloning is one possible hypothesis, but the surviving information does not establish that the phone was cloned."
  ]'::jsonb,
  '[
    "Entertainment bait can become the entry point to a much larger attack.",
    "An official app store or independently verified official website is safer than an unknown APK download path.",
    "Sensitive permissions should be understood before they are granted.",
    "Unexpected device behaviour should trigger a pause and a move to a known-clean device for critical accounts.",
    "A suspicious message requesting a PIN should be treated as a separate warning signal and verified through the bank's official channel."
  ]'::jsonb,
  '[
    "Stop using the potentially compromised device for banking or other critical accounts.",
    "Use a known-clean device to contact affected financial providers immediately.",
    "Secure email and other critical accounts from the clean device and review active sessions.",
    "Preserve transaction records, timestamps, references and destination-account information.",
    "Do not reinstall or re-run the suspicious APK just to test it.",
    "Follow the provider's incident and recovery process and report the matter through appropriate channels."
  ]'::jsonb,
  '[]'::jsonb,
  '[
    {"label":"Website / Link Checker","href":"/link-checker","reason":"Check suspicious links before opening or following an external download path."},
    {"label":"Scam Analyzer","href":"/analyzer","reason":"Analyze suspicious messages, requests and social-engineering prompts."},
    {"label":"Emergency Center","href":"/emergency","reason":"Follow first-response guidance when a device or financial account may be compromised."}
  ]'::jsonb,
  '[
    {"label":"Phishing & malicious links","href":"/learn","reason":"Learn how redirects, fake websites and urgency can manipulate a user into unsafe actions."},
    {"label":"Emergency response","href":"/learn","reason":"Learn how to stop, preserve, secure, report and recover after an incident."},
    {"label":"Evidence & lawful reporting","href":"/learn","reason":"Understand what information can be preserved and reported responsibly."}
  ]'::jsonb,
  true
)
on conflict (id) do update set
  slug = excluded.slug,
  title = excluded.title,
  summary = excluded.summary,
  country = excluded.country,
  category = excluded.category,
  severity = excluded.severity,
  status = excluded.status,
  date_reported = excluded.date_reported,
  attack_chain = excluded.attack_chain,
  warning_signs = excluded.warning_signs,
  confirmed_facts = excluded.confirmed_facts,
  hypotheses = excluded.hypotheses,
  lessons = excluded.lessons,
  response_steps = excluded.response_steps,
  source_urls = excluded.source_urls,
  related_tools = excluded.related_tools,
  related_learning = excluded.related_learning,
  published = excluded.published;
