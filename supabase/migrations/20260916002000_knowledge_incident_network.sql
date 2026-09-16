create table if not exists public.incident_knowledge_links (
  incident_id text not null references public.incidents(id) on delete cascade,
  article_id uuid not null references public.knowledge_articles(id) on delete cascade,
  relationship text not null default 'illustrates' check (relationship in ('illustrates','deeper_reading','response','prevention')),
  sort_order integer not null default 0,
  primary key (incident_id, article_id)
);

create table if not exists public.knowledge_incident_links (
  article_id uuid not null references public.knowledge_articles(id) on delete cascade,
  incident_id text not null references public.incidents(id) on delete cascade,
  sort_order integer not null default 0,
  primary key (article_id, incident_id)
);

create table if not exists public.knowledge_simulation_links (
  article_id uuid not null references public.knowledge_articles(id) on delete cascade,
  simulation_id uuid not null references public.simulation_scenarios(id) on delete cascade,
  sort_order integer not null default 0,
  primary key (article_id, simulation_id)
);

create table if not exists public.knowledge_assessment_links (
  article_id uuid not null references public.knowledge_articles(id) on delete cascade,
  assessment_question_id uuid not null references public.security_assessment_questions(id) on delete cascade,
  sort_order integer not null default 0,
  primary key (article_id, assessment_question_id)
);

create table if not exists public.emerging_threats (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text not null,
  category text not null,
  status text not null default 'Watch' check (status in ('Watch','Developing','Established')),
  content text not null,
  verification_guidance text not null,
  published boolean not null default true,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists incident_knowledge_links_incident_idx on public.incident_knowledge_links(incident_id, sort_order);
create index if not exists incident_knowledge_links_article_idx on public.incident_knowledge_links(article_id, sort_order);
create index if not exists knowledge_incident_links_article_idx on public.knowledge_incident_links(article_id, sort_order);
create index if not exists knowledge_simulation_links_article_idx on public.knowledge_simulation_links(article_id, sort_order);
create index if not exists knowledge_assessment_links_article_idx on public.knowledge_assessment_links(article_id, sort_order);
create index if not exists emerging_threats_published_idx on public.emerging_threats(published, updated_at desc);

alter table public.incident_knowledge_links enable row level security;
alter table public.knowledge_incident_links enable row level security;
alter table public.knowledge_simulation_links enable row level security;
alter table public.knowledge_assessment_links enable row level security;
alter table public.emerging_threats enable row level security;

create policy "Public can read incident knowledge links" on public.incident_knowledge_links for select to anon, authenticated using (true);
create policy "Public can read knowledge incident links" on public.knowledge_incident_links for select to anon, authenticated using (true);
create policy "Public can read knowledge simulation links" on public.knowledge_simulation_links for select to anon, authenticated using (true);
create policy "Public can read knowledge assessment links" on public.knowledge_assessment_links for select to anon, authenticated using (true);
create policy "Public can read published emerging threats" on public.emerging_threats for select to anon, authenticated using (published = true);

grant select on public.incident_knowledge_links to anon, authenticated;
grant select on public.knowledge_incident_links to anon, authenticated;
grant select on public.knowledge_simulation_links to anon, authenticated;
grant select on public.knowledge_assessment_links to anon, authenticated;
grant select on public.emerging_threats to anon, authenticated;

insert into public.incident_knowledge_links (incident_id, article_id, relationship, sort_order)
select i.id, a.id, x.relationship, x.sort_order
from (values
  ('001','phishing-messages-explained','illustrates',1),
  ('001','suspicious-links-explained','prevention',2),
  ('001','app-permissions-explained','deeper_reading',3),
  ('001','device-security-explained','deeper_reading',4),
  ('001','incident-first-response','response',5),
  ('001','evidence-preservation-explained','response',6),
  ('002','social-engineering-explained','illustrates',1),
  ('002','protect-otp-and-pins','prevention',2),
  ('002','mfa-explained','prevention',3),
  ('002','active-sessions-explained','response',4),
  ('002','account-compromise-explained','response',5),
  ('002','account-recovery-explained','response',6),
  ('003','pos-safety-nigeria','illustrates',1),
  ('003','payment-confirmation-explained','prevention',2),
  ('003','fake-payment-evidence-explained','prevention',3),
  ('003','verify-before-you-pay','prevention',4),
  ('003','financial-scam-response-explained','response',5),
  ('004','social-engineering-explained','illustrates',1),
  ('004','personal-information-explained','prevention',2),
  ('004','sensitive-information-explained','prevention',3),
  ('004','what-not-to-share-explained','prevention',4),
  ('004','incident-first-response','response',5),
  ('004','evidence-preservation-explained','response',6)
) x(incident_id,slug,relationship,sort_order)
join public.incidents i on i.id=x.incident_id
join public.knowledge_articles a on a.slug=x.slug
on conflict do nothing;

insert into public.knowledge_incident_links(article_id, incident_id, sort_order)
select article_id, incident_id, sort_order from public.incident_knowledge_links
on conflict do nothing;

insert into public.emerging_threats (slug,title,summary,category,status,content,verification_guidance)
values
('malicious-app-installation-paths','Malicious App Installation Paths','Attackers can use unofficial download pages, redirects, fake app listings and persuasive instructions to move users from a normal web search into an unsafe installation.','Devices & Phone Security','Watch',
'An app can be presented as useful, urgent, entertaining or necessary while the real objective is to persuade the user to install software from a source they have not independently verified. The danger is not limited to the application file itself. The surrounding path matters: a search result, social post, shortened link, redirect, fake download page, permission request and installation prompt can form one continuous trust chain.\n\nA safer approach is to verify the application publisher, official distribution channel, expected app name, requested permissions and the reason the installation is being requested. Unexpected APK files deserve extra caution because installing software outside a trusted distribution path can remove some of the protections and reputation signals a user normally relies on.\n\nThis threat should be understood as a pattern rather than a claim that every unofficial download is malicious. The lesson is to slow down when the installation path is unexpected and verify the source before granting software access to a device.',
'Verify the official publisher and distribution channel independently. Do not use the download page itself as proof that the application is legitimate. Check the app name, publisher, permissions, reviews or reputation signals, and whether the request makes sense for what you intended to install.'),
('account-recovery-social-engineering','Account Recovery Social Engineering','Attackers may exploit a person\'s recovery process by pretending to be support, a friend, a bank or another trusted party.','Accounts & Identity','Watch',
'Recovery mechanisms are designed to help legitimate users regain access, but they can also become a target for social engineering. An attacker may ask for an OTP, recovery code, password, screenshot, email confirmation or device approval while claiming to be helping. The attacker does not necessarily need to break the account technically if the owner can be persuaded to provide the evidence needed to take over access.\n\nThe strongest protection is to treat recovery as a security-sensitive process. Legitimate support should not require you to hand over authentication secrets. When an account problem appears unexpectedly, open the service through its known official channel rather than following a link or phone number supplied by an unsolicited message.\n\nIf an account may already be compromised, secure the account and recovery methods through the legitimate provider, review active sessions and connected applications, and preserve useful evidence before deleting it.',
'Never share OTPs, recovery codes, passwords or authentication prompts with someone who contacts you unexpectedly. Start support from the service\'s official app or website and verify unusual recovery requests independently.'),
('payment-proof-manipulation','Payment Proof Manipulation','Screenshots, edited receipts and convincing messages can create the appearance that money has moved when the actual transaction has not been confirmed.','Payments & Money','Established',
'Payment fraud often depends on a gap between what a person is shown and what the payment system actually recorded. A screenshot can be genuine and still fail to prove that funds reached the intended beneficiary. A message can also be fabricated, delayed or taken out of context.\n\nThe practical principle is simple: verify the transaction in the system that processed it. Check the account balance or transaction history, reference, amount, beneficiary and status through the legitimate financial service. For businesses and POS operators, establish procedures that prevent a verbal claim or screenshot from becoming the sole basis for releasing goods or completing a service.\n\nThis is especially important when urgency is used. Pressure to release goods, reverse a transaction or hand over cash before independent confirmation is a warning signal.',
'Use the official banking or payment channel to verify the transaction. Do not rely on screenshots, SMS text, caller claims or a sender\'s explanation as the only proof that money arrived.'),
('impersonation-through-trusted-channels','Impersonation Through Trusted Channels','Compromised or look-alike accounts can make a request appear to come from someone you already know.','Social Engineering','Established',
'Impersonation becomes persuasive when it uses information the target already recognizes: a familiar name, profile picture, writing style, workplace, family relationship or recent event. A trusted channel is therefore not the same thing as verified identity.\n\nThe most important habit is to separate identity verification from the channel carrying the request. If a familiar person suddenly asks for money, an authentication code, a password, confidential information or an unusual action, contact that person through a different trusted channel. Do not use the same chat, link or phone number provided by the suspicious request as the only means of verification.\n\nThe same principle applies to businesses. Payment or account-change requests should use established approval procedures rather than relying on apparent authority or urgency.',
'Verify the identity and request through an independent channel. Treat unusual urgency, secrecy, payment requests and requests for authentication secrets as reasons to pause and verify.'),
('privacy-data-aggregation','Privacy Data Aggregation','Small pieces of public or shared information can be combined to make a more convincing scam, impersonation attempt or targeted request.','Privacy & Personal Information','Watch',
'Information that appears harmless in isolation can become more useful when combined. A public phone number, workplace, family relationship, birthday, recent purchase, travel detail or social-media post can help an attacker construct a believable story.\n\nThe risk is not that every public detail must be hidden. The practical goal is to understand what information is necessary to share, who needs it, where it is stored and what could happen if several pieces were combined. Review privacy settings and avoid posting information that reveals security answers, routines, account recovery clues or sensitive financial details.\n\nWhen a message demonstrates unusually specific knowledge about you, do not treat that knowledge as proof that the sender is legitimate. Information can be obtained from public sources, previous breaches, compromised accounts or other people.',
'Limit unnecessary personal details, review privacy settings and verify surprising requests independently even when the sender appears to know accurate information about you.')
on conflict (slug) do update set title=excluded.title,summary=excluded.summary,category=excluded.category,status=excluded.status,content=excluded.content,verification_guidance=excluded.verification_guidance,published=true,updated_at=now();
