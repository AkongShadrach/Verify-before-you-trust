import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Find out what is exposed",
    description:
      "Do not try to protect information you have never identified.",
    guidance:
      "Search for your own name, phone number, email addresses, usernames and other public identifiers. Review old social profiles, posts, documents, marketplace listings, public groups and shared files. Look at what another person could learn about you without logging in.",
  },
  {
    title: "Classify the information",
    description:
      "Not every public detail creates the same level of risk.",
    guidance:
      "Separate ordinary public information from identity documents, contact details, location information, family details, financial information and information that can help someone answer security questions or impersonate you. The more useful the combination is to an attacker, the more carefully you should treat it.",
  },
  {
    title: "Ask whether it still needs to be public",
    description:
      "Information can remain online simply because nobody remembered to remove it.",
    guidance:
      "For every exposed item, ask whether there is still a legitimate reason for it to be public. If the purpose has ended, use the platform's official deletion, privacy or access controls where appropriate.",
  },
  {
    title: "Check what the information reveals when combined",
    description:
      "Small details can become much more revealing when collected together.",
    guidance:
      "A phone number, workplace, family relationship, birthday, old school, location and photograph may each look harmless alone. Together they can create a useful profile for impersonation or social engineering. Review combinations, not only individual posts.",
  },
  {
    title: "Reduce access before deleting blindly",
    description:
      "Privacy controls can sometimes reduce exposure without destroying information you still need.",
    guidance:
      "Where appropriate, change a post or profile from public to a smaller audience, remove public contact details, restrict old posts, disable public directory listings or revoke old sharing links. Keep records you genuinely need before deleting them.",
  },
  {
    title: "Secure the accounts behind the exposure",
    description:
      "Public information becomes more dangerous when it helps someone target an account.",
    guidance:
      "If exposed information includes an old email address, phone number, recovery detail or information used in account-recovery questions, review the affected account's security settings through its official website or app. Change exposed authentication secrets and remove obsolete recovery methods where appropriate.",
  },
  {
    title: "Check again after cleanup",
    description:
      "Removing something from one place does not guarantee that it disappeared everywhere.",
    guidance:
      "Search again after making changes. Check the original profile, public links, search results and other services where the same information may have been copied. Some content may persist in caches, archives or another person's account, so treat cleanup as a process rather than a single deletion.",
  },
];

const examples = [
  {
    title: "Example 1: An old public phone number",
    text:
      "You find an old social-media profile that still displays a phone number you no longer use for the account. If the number is unnecessary, remove it or restrict who can see it. If it is still connected to an important account, review the account's recovery and authentication settings through the official service before making changes.",
  },
  {
    title: "Example 2: An old identity document",
    text:
      "A photograph of an identity document was posted publicly years ago and is still accessible. Treat this as higher-risk exposure. Remove the public copy where you control it, ask the platform or page owner about removal where appropriate, and review whether the exposed document could affect any account, identity or fraud risk.",
  },
  {
    title: "Example 3: A public travel post",
    text:
      "A post shows that you are away from home and includes your location, dates and photographs of your property. The individual details may seem ordinary, but together they reveal a useful pattern. Consider whether the post needs to be public and review the audience of similar posts.",
  },
  {
    title: "Example 4: An old business listing",
    text:
      "An old marketplace or business listing still displays your personal phone number and home address even though the listing is no longer active. If the listing no longer serves a legitimate purpose, use the platform's official removal or editing process and check whether other copies remain.",
  },
  {
    title: "Example 5: A shared cloud document",
    text:
      "A document containing names, phone numbers or other personal details was once shared for a project and the link is still accessible. Open the service directly, review the sharing settings, remove unnecessary public access and revoke old links where appropriate.",
  },
  {
    title: "Example 6: Family information in public posts",
    text:
      "Your profile repeatedly identifies your spouse, children, school, workplace and hometown. None of the individual facts proves an attack is coming, but the collection can make impersonation and social engineering easier. Review whether every detail needs to remain public.",
  },
  {
    title: "Example 7: A reused username",
    text:
      "The same username appears on several old services, including one with personal information. Someone can connect those profiles even if you never intended them to be connected. Where practical, reduce public details on older accounts and avoid exposing more information simply to make the profiles easier to link.",
  },
  {
    title: "Example 8: Information published by someone else",
    text:
      "A community page or another person's post publishes your phone number or photograph without your permission. Do not respond by exposing more personal information. Ask the person or page administrator to remove it, use the platform's official reporting or privacy process where appropriate, and keep a record of the request.",
  },
];

const priorityItems = [
  "Identity documents or images of them",
  "Phone numbers and personal email addresses",
  "Banking or financial information",
  "Recovery information or answers that can help identify you",
  "Home address and precise location information",
  "Information about children or vulnerable family members",
  "Public links to documents or folders",
  "Old accounts with weak or forgotten security",
  "Posts that reveal routines, travel or when a property is unattended",
  "Combinations of details that make impersonation easier",
];

export default function DataExposureVerification() {
  return (
    <main>
      <Hero
        eyebrow="DIGITAL EXPOSURE VERIFICATION"
        title="Verify what you expose before you leave it online."
      >
        Digital exposure is not only about what you deliberately publish today.
        Old accounts, public documents, shared links, profile details and
        information posted by other people can continue to reveal useful
        information about you. Find what is exposed, decide whether it still
        needs to be public, reduce unnecessary access and check again.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Privacy protection starts with knowing what is already visible.</strong>

          <p>
            You do not need to disappear from the internet to protect your
            privacy. The goal is deliberate exposure: knowing what is public,
            why it is public, who can access it and whether it still needs to
            remain there.
          </p>

          <p>
            Nigeria's data-protection framework includes purpose limitation,
            data minimisation, storage limitation, accuracy and
            integrity/confidentiality principles. Those principles support a
            practical habit of questioning unnecessary collection and
            unnecessary retention, not simply reacting after information has
            already been misused.
          </p>

          <Explain term="What counts as digital exposure?">
            Digital exposure is information about you that can be accessed,
            discovered or connected through online services. It can include
            social-media posts, profiles, usernames, phone numbers, email
            addresses, photographs, documents, public comments, marketplace
            listings, shared cloud files, public repositories and information
            posted by other people.
          </Explain>

          <Explain term="Why can old information still matter?">
            Information does not become harmless merely because it is old. An
            old phone number may still identify you. An old document may still
            contain sensitive information. An old post may reveal relationships,
            routines or places. Old information can also be combined with newer
            information to create a more complete picture.
          </Explain>

          <Explain term="Does public mean safe?">
            No. Public means accessible, not harmless. A detail can be
            intentionally public and still become useful to someone trying to
            impersonate you, target an account or construct a convincing social
            engineering story.
          </Explain>

          <Explain term="What is the difference between deletion and privacy control?">
            Deletion removes something where the service actually supports
            deletion. A privacy control can instead reduce the audience,
            restrict discoverability or remove a public link. Choose the
            appropriate control based on whether you still need the information
            and whether anyone legitimately needs access to it.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>EXPOSURE VERIFICATION</small>

          <h2>Use these steps to audit your digital exposure.</h2>

          <p>
            Work through the process whenever you are reviewing an old account,
            public profile, shared document, social-media presence or other
            online information.
          </p>
        </div>

        <div className="grid">
          {checks.map((check, index) => (
            <article className="card" key={check.title}>
              <small>STEP {String(index + 1).padStart(2, "0")}</small>
              <h3>{check.title}</h3>
              <p>{check.description}</p>

              <Explain term="What should I do?">
                {check.guidance}
              </Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>START WITH HIGH-VALUE EXPOSURE</small>

          <h2>Review these areas first.</h2>

          <p>
            You do not need to audit your entire digital history in one sitting.
            Start with information that could create the greatest practical
            exposure if misused.
          </p>
        </div>

        <div className="grid">
          {priorityItems.map((item, index) => (
            <article className="card" key={item}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <h3>{item}</h3>
              <p>
                Ask whether it is necessary, who can access it and whether the
                exposure can be reduced without creating another problem.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WHERE TO LOOK</small>

          <h2>Check more than your social-media profile.</h2>

          <p>
            Exposure often survives outside the place where you first posted
            the information.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <h3>Old social accounts</h3>
            <p>
              Look for accounts you no longer use. If an account still contains
              personal details, photos or public contact information, use its
              official privacy, security or deletion controls.
            </p>
          </article>

          <article className="card">
            <h3>Public documents and shared links</h3>
            <p>
              Review cloud folders, document links and files that were once
              shared for a project. Check whether anyone with the link can still
              open them and revoke unnecessary access.
            </p>
          </article>

          <article className="card">
            <h3>Photos and screenshots</h3>
            <p>
              Look beyond the subject of a photograph. Backgrounds can reveal
              addresses, documents, school names, vehicle details, badges,
              screens, tickets or other information you did not intend to
              publish.
            </p>
          </article>

          <article className="card">
            <h3>Marketplace and business listings</h3>
            <p>
              Old listings may continue to display phone numbers, addresses,
              photographs or other contact details after the transaction or
              business activity has ended.
            </p>
          </article>

          <article className="card">
            <h3>Public groups and community pages</h3>
            <p>
              Comments and posts can expose your relationships, workplace,
              location or contact information even when your personal profile
              is restricted.
            </p>
          </article>

          <article className="card">
            <h3>Search results</h3>
            <p>
              Search for your own name, phone number, email address and
              distinctive usernames. Use the results to discover where your
              information appears, then return to the original service to make
              changes.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REAL-WORLD EXAMPLES</small>

          <h2>Put the exposure check into practice.</h2>

          <p>
            The goal is not to delete everything. The goal is to make deliberate
            decisions about what remains exposed.
          </p>
        </div>

        <div className="grid">
          {examples.map((example) => (
            <article className="card" key={example.title}>
              <h3>{example.title}</h3>
              <p>{example.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Use the seven-question Digital Exposure Test.</strong>

          <p>
            <strong>1. PURPOSE:</strong> Why is this information public?
          </p>

          <p>
            <strong>2. AUDIENCE:</strong> Who can actually see or access it?
          </p>

          <p>
            <strong>3. NECESSITY:</strong> Does it still need to be exposed?
          </p>

          <p>
            <strong>4. COMBINATION:</strong> What could someone learn by
            combining it with other public information?
          </p>

          <p>
            <strong>5. DURATION:</strong> How long does it need to remain
            available?
          </p>

          <p>
            <strong>6. REVERSIBILITY:</strong> If it is misused, can you
            realistically remove or change it?
          </p>

          <p>
            <strong>7. SECURITY:</strong> Does the account or service holding
            it still have appropriate security and access controls?
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WHEN EXPOSURE BECOMES A SECURITY PROBLEM</small>

          <h2>Know when to move from cleanup to protection.</h2>

          <p>
            Some exposure is primarily a privacy issue. Other exposure can
            directly increase account, financial or identity risk.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <h3>Account-security risk</h3>
            <p>
              If public information reveals a recovery email, old phone number,
              security-question answer or other account detail, review the
              affected account through its official website or app. Remove
              obsolete recovery methods and change authentication secrets that
              may have been exposed.
            </p>
          </article>

          <article className="card">
            <h3>Identity risk</h3>
            <p>
              If identity documents, identification numbers or a detailed
              identity profile have been exposed, keep a record of where the
              information appeared and consider the appropriate official
              service, platform or data-protection process for the situation.
            </p>
          </article>

          <article className="card">
            <h3>Financial risk</h3>
            <p>
              If exposure includes banking information or information that could
              be used to make a payment scam more convincing, review the
              affected financial account through its official channel and be
              especially cautious about unexpected calls, messages or payment
              requests.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>What if someone else published the information?</strong>

          <p>
            First preserve enough evidence to understand what was published and
            where. Then ask the person or page owner to remove it when
            appropriate. Use the platform's official reporting or privacy
            process if necessary.
          </p>

          <p>
            Do not respond by publishing the other person's private information,
            threatening them or attempting to break into their account. Keep
            the response focused on lawful removal, privacy protection and
            appropriate reporting.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>15-MINUTE EXPOSURE CHECK</small>

          <h2>A practical routine you can repeat every month.</h2>
        </div>

        <div className="grid">
          <article className="card">
            <small>01</small>
            <h3>Search</h3>
            <p>
              Search your name, phone number, main email address and distinctive
              usernames.
            </p>
          </article>

          <article className="card">
            <small>02</small>
            <h3>Review</h3>
            <p>
              Open the most relevant results and identify what information is
              exposed and who can access it.
            </p>
          </article>

          <article className="card">
            <small>03</small>
            <h3>Prioritise</h3>
            <p>
              Start with identity documents, contact details, financial
              information, location and information that could help target an
              account.
            </p>
          </article>

          <article className="card">
            <small>04</small>
            <h3>Reduce</h3>
            <p>
              Delete, restrict, edit or revoke access using the service's
              official controls where appropriate.
            </p>
          </article>

          <article className="card">
            <small>05</small>
            <h3>Secure</h3>
            <p>
              Review affected accounts if the exposed information could support
              impersonation or account takeover.
            </p>
          </article>

          <article className="card">
            <small>06</small>
            <h3>Check again</h3>
            <p>
              Repeat the search and confirm that the most important exposure
              has actually been reduced.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Do not make these common mistakes.</strong>

          <p>
            <strong>Deleting only one copy:</strong> Information may exist on
            another account, another page, a shared file or someone else's post.
          </p>

          <p>
            <strong>Assuming old means harmless:</strong> Old information can
            still identify you or make a new scam more convincing.
          </p>

          <p>
            <strong>Sharing more to explain a problem:</strong> If you are
            reporting unwanted exposure, do not send additional sensitive
            information unless it is actually necessary.
          </p>

          <p>
            <strong>Deleting evidence too quickly:</strong> If the exposure is
            connected to fraud, harassment, identity misuse or another
            incident, preserve relevant evidence before removing it where safe
            and appropriate.
          </p>

          <p>
            <strong>Changing privacy settings without checking recovery:</strong>
            A public detail may also be connected to an account or recovery
            method. Review the security implications before making changes.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Build the habit: FIND → CLASSIFY → PRIORITISE → REMOVE → RESTRICT → SECURE → CHECK → REPEAT</strong>

          <p>
            Find what is exposed. Classify its sensitivity. Prioritise the
            highest-risk exposure. Remove what no longer needs to exist.
            Restrict what still has a legitimate purpose. Secure the accounts
            affected by the exposure. Check whether the change worked. Repeat
            the process regularly.
          </p>

          <p>
            The goal is not to disappear from the internet. The goal is to make
            your digital presence intentional.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Information should remain exposed because there is a reason, not because nobody remembered to remove it.</strong>

          <p>
            Know what is visible, understand why it is visible, reduce
            unnecessary access and secure the accounts that could be affected.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
