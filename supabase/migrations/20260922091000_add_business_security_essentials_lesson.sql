-- Add the Business Security Essentials lesson to the Business & Organization
-- Knowledge path. It is intentionally a normal business-specific lesson so
-- it appears with the business lesson collection rather than as a separate
-- featured card on the path landing page.

insert into public.knowledge_articles
  (slug, title, category, content, locale, published, security_area_id, security_topic_id, knowledge_path)
select
  'business-security-essentials',
  'Business Security Essentials: Make Security Part of How Your Business Operates',
  'Business & Organization',
  $content$
BUSINESS SECURITY ESSENTIALS: MAKE SECURITY PART OF HOW YOUR BUSINESS OPERATES

Security is a business process. It is not only about technology. It also depends on clear responsibilities, appropriate access, payment verification, secure information handling, reliable recovery and knowing what to do when something goes wrong.

This lesson gives a practical foundation for protecting a small team, organization or growing business.

THE CORE PRINCIPLE

Protect the people, accounts, information, money and systems that could cause the greatest business impact if they were compromised.

1. PROTECT IMPORTANT BUSINESS ACCOUNTS

Identify the accounts that control important business resources.

Examples include:
• Business email
• Banking and payment accounts
• Cloud storage
• Accounting and payroll systems
• Administrator accounts
• Customer-management systems
• Company social-media accounts
• Website and domain-management accounts

For important accounts, confirm that strong unique passwords, MFA where supported, current recovery methods and reviewed active sessions are in place.

2. CONTROL ACCESS

People should receive the access required for their role—not everything available.

Use least privilege:
• Give users only the permissions they need.
• Separate administrative access from ordinary work where appropriate.
• Review permissions when responsibilities change.
• Remove access that is no longer required.

3. VERIFY MONEY AND HIGH-RISK REQUESTS

Treat unexpected payment instructions, beneficiary changes, urgent requests and unusual account changes as requests that require verification.

Before acting:
• Confirm who made the request.
• Verify the request through a known independent channel.
• Confirm the amount, destination and purpose.
• Use the organization's approval process for unusual or high-value transactions.

A familiar name or message is not proof that the request is genuine.

4. PROTECT BUSINESS INFORMATION

Know what information the organization holds and who actually needs access to it.

Pay particular attention to:
• Customer information
• Employee records
• Financial information
• Credentials and recovery information
• Internal business documents
• Payment and supplier information

Share sensitive information only through appropriate channels and securely dispose of information that is no longer needed.

5. SECURE DEVICES AND REMOTE ACCESS

Business accounts can be exposed through the devices used to access them.

Use screen locks, keep operating systems and applications updated, protect business devices from unauthorized use and know what to do if a device is lost or stolen.

Review remote access and connected applications so old or unnecessary access does not remain active.

6. PREPARE FOR RECOVERY

Identify the systems and information the business must be able to recover.

Maintain appropriate backups, protect them from unnecessary modification and periodically test whether important information can actually be restored.

Know who is responsible for recovery and what the approved recovery process is.

7. CONTROL THIRD-PARTY ACCESS

Vendors, applications and external partners may have access to business systems.

Know:
• Which external services have access.
• What permissions they have.
• Why the access is needed.
• When the access should be reviewed or removed.

Do not give a trusted vendor or application more access than its role requires.

8. KNOW HOW TO RESPOND

Every organization should have a simple way to report and respond to security problems.

People should know:
• Where to report suspicious activity.
• Who can secure a compromised account.
• Who can review or stop a suspicious payment.
• What evidence should be preserved.
• When an incident should be escalated.

Early reporting can give the organization more time to contain a problem.

PRACTICAL BUSINESS CHECK

Review your most important business accounts, users, payment processes, devices, information, backups and third-party connections.

For each important area, ask:

• Who has access?
• Why do they have access?
• Is the access still required?
• What would happen if the account or system were compromised?
• How would we recover?
• Who would act first?

WHY THIS MATTERS

A business does not become secure simply by buying security technology. Security becomes stronger when safer decisions are built into ordinary business operations.

VERIFY BEFORE YOU TRUST.

Before a request changes where money, access or sensitive information is going, stop and verify the change through a trusted and independent channel.
$content$,
  'en-NG',
  true,
  (select id from public.security_areas where name = 'Business & Organization Security'),
  (select id from public.security_topics where name = 'Business Account Security' and security_area_id = (select id from public.security_areas where name = 'Business & Organization Security') limit 1),
  'business'
where not exists (
  select 1 from public.knowledge_articles where slug = 'business-security-essentials'
);