-- Keep attack_chain as a structured JSON array of displayable step labels.
update public.incidents
set attack_chain = '["Facebook movie","Malicious website","Two APKs","VPN permission","Device anomaly","Financial activity","External transfer","Loan attempt"]'::jsonb
where id = '001';
