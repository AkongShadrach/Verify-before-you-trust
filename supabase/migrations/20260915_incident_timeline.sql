-- Add the timeline as a structured incident field while keeping the public incident model extensible.
alter table public.incidents
add column if not exists timeline jsonb not null default '[]'::jsonb;

update public.incidents
set timeline = '[
  {"time":"~4:10 PM","title":"Legitimate transaction","description":"The victim initiated a transfer of approximately ₦6,000 from First Save to the main FairMoney balance. The transaction reportedly completed successfully."},
  {"time":"Immediately after","title":"Device becomes inaccessible","description":"The victim reports that an Android logo/reboot-type screen appeared and that he could not normally use the phone or access his applications."},
  {"time":"4:13 PM","title":"Unauthorized balance movement","description":"More than ₦250,000 was moved from First Save to the main FairMoney balance. The victim says he did not initiate this transaction."},
  {"time":"4:20 PM","title":"External transfer","description":"The funds were then moved from the main FairMoney balance to an external bank account."},
  {"time":"After recovery","title":"Unauthorized activity discovered","description":"After regaining access to the phone, the victim reviewed the FairMoney account and discovered the transactions."},
  {"time":"After recovery","title":"Loan attempt discovered","description":"An attempt to initiate a FairMoney loan exceeding ₦5 million was reportedly found. The loan had not been approved when the victim regained access."}
]'::jsonb
where id = '001';
