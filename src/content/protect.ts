import type { Link, PageContent } from "./types";

const talk: Link = { label: "Request an Enterprise evaluation", href: "/contact?topic=enterprise#contact-form" };

const ctas: Link[] = [{ label: "Install FoxByte", href: "/download", primary: true }, talk];

const cta = {
  title: "Start with the database you have.",
  lede: "Install FoxByte on your own machine and import a copy of the Postgres you already run.",
  talk,
};

export const protectPages: PageContent[] = [
  {
    slug: "personal-data",
    path: "/product/personal-data",
    crumb: "Personal data",
    cta,
    meta: {
      title: "Find and mask personal data in PostgreSQL",
      description: "Find personal data in your Postgres tables, mask it for the accounts that don’t need it, and keep Aadhaar numbers in a vault, on your own machines.",
    },
    hero: {
      eyebrow: "Personal data",
      tag: "Enterprise",
      title: "Know where personal data is. Choose who sees it.",
      lede: "FoxByte finds the personal data in your tables, masks it for the accounts that don’t need it, and can move Aadhaar numbers out of your tables altogether. Nothing leaves your machines to do it.",
      ctas,
      visual: "mask",
    },
    blocks: [
      {
        kind: "steps",
        eyebrow: "How it works",
        title: "Find it, check it, mask it",
        items: [
          { title: "Find", body: "A scan samples every table and recognises Aadhaar, PAN, card and phone numbers, emails, dates of birth and more, inside JSON too. Free text that seems to mention people is flagged as a risk. FoxByte keeps where it found them, never the values." },
          { title: "Check", body: "A person confirms or rejects each finding from masked samples. New columns join the queue as they appear." },
          { title: "Mask", body: "Choose a mask for each confirmed column, and which accounts see masks. Nobody is masked until an admin says so." },
        ],
      },
      {
        kind: "table",
        eyebrow: "Masks",
        title: "Four masks, for four jobs",
        head: ["Mask", "What a masked account sees", "Good for"],
        rows: [
          ["Partial", "The last four characters: XXXX XXXX 0124", "Aadhaar, PAN, card and phone numbers"],
          ["Hash", "The same code for the same value, so joins still work", "Emails and customer IDs"],
          ["Fake", "A realistic value, the same one every time", "Names and cities in demos and tests"],
          ["Empty", "Nothing", "Notes that should not be shown at all"],
        ],
        note: "Aadhaar numbers can only be partial or empty. FoxByte refuses to hash them.",
      },
      {
        kind: "split",
        eyebrow: "Masked branches",
        title: "A full copy, with the personal data masked first",
        body: [
          "fox branch create qa --masked makes a copy that stays closed while its marked columns are overwritten with their masks. A scan then checks the result, and the branch opens only if it passes.",
          "So a tester or an AI agent works on realistic tables without the personal data you marked. A masked account’s agents always get masked branches.",
        ],
        bullets: ["A failed run leaves the branch closed.", "The branch’s own Blackbox starts empty, so old statements bring no values with them.", "One account can be shown real values on one branch, with every read in the audit log when it is on."],
        visual: "branch",
        reverse: true,
      },
      {
        kind: "grid",
        eyebrow: "The vault",
        title: "Keep Aadhaar numbers out of your tables",
        lede: "The vault holds the number, encrypted with keys in a hardware security module (HSM). Your tables hold a reference key in its place.",
        items: [
          { title: "Find what is exposed", body: "A report of where Aadhaar numbers sit in your tables, and in query history and logs if you ask, showing only the last four digits.", icon: "db" },
          { title: "Move it safely", body: "Rehearse the move on a branch first. Main then moves the same way, with the same reference keys.", icon: "branch" },
          { title: "Read with a reason", body: "Reading a number back needs a grant, with a limit per hour. The log keeps who and why, never the number.", icon: "shield" },
        ],
      },
      {
        kind: "grid",
        eyebrow: "Requests and records · Enterprise",
        title: "Answer a person, and keep the record",
        items: [
          { title: "Find one person", body: "fox subject find says which tables and columns on main and every running branch hold an email, phone or ID number, and in how many rows. It never prints a value.", icon: "db" },
          { title: "Access and correction", body: "Hand a person their rows as JSON or CSV, or correct them, on main and every branch.", icon: "import" },
          { title: "Erasure", body: "An erasure request removes a person from main and every branch, and lists the branches to remake.", icon: "shield" },
          { title: "Restriction", body: "Hide a person’s rows from every SQL session, table owners included, until the restriction is lifted.", icon: "box" },
          { title: "Retention", body: "Rows past the period you set are erased from the tables an admin arms, 48 hours after a signed notice to your webhook. The notice carries a message for you to pass on to the person.", icon: "rewind" },
          { title: "Records", body: "The DPDP inventory and the GDPR’s Article 30 record of processing, with the gaps marked.", icon: "pulse" },
        ],
      },
      {
        kind: "grid",
        eyebrow: "Breaches and safeguards · Enterprise",
        title: "Know the deadlines, and show the safeguards",
        items: [
          { title: "A breach register", body: "Each law’s clock from the moment you know. Under the DPDP Act, the Board and each person told without delay, and the Board’s report within 72 hours; under the GDPR, the authority within 72 hours. The console, fox check and your webhook warn 24 hours before a deadline and when one passes.", icon: "pulse" },
          { title: "Notice drafts", body: "A draft of each notice those laws ask for, filled from the register, with every missing item marked. FoxByte sends none of them; you check, complete and send each one.", icon: "import" },
          { title: "Rule 6 evidence", body: "fox dpdp evidence goes through the DPDP Rules’ security safeguards clause by clause, from encryption and access control to logs and backups. It records what you declare and says what each check guards against.", icon: "shield" },
        ],
      },
      {
        kind: "code",
        eyebrow: "The CLI",
        title: "From scan to masked branch",
        body: "The web console does the same.",
        lines: ["$ fox pii scan", "$ fox pii mark 12 confirm", "$ fox mask setup", "$ fox mask rule customers.phone partial", "$ fox mask account support@example.com", "$ fox branch create qa --masked"],
      },
      {
        kind: "list",
        eyebrow: "Limits",
        title: "What it cannot promise",
        items: [
          "A scan reads a sample and follows rules. It can miss personal data, so none found does not mean none there.",
          "Admins always see real values, and masking does not hold against a database superuser or the machine’s administrator.",
          "Main’s own backups and write-ahead log still hold the real values.",
          "Masked tables cost more to write to. FoxByte tells you before you set a mask.",
          "The vault’s built-in software token is for trying it out. Meeting UIDAI’s rules needs a real HSM.",
        ],
      },
      {
        kind: "faq",
        title: "Questions about personal data",
        items: [
          { q: "Does this help with the DPDP Act and the GDPR?", a: "Yes. FoxByte helps you meet your DPDP Act and GDPR obligations. It supplies the records and controls; meeting each law is still your process and your lawyers’ call." },
          { q: "What happens to my masks if the licence lapses?", a: "They keep working in every edition. You cannot add new ones until the licence is renewed, and no masked value is revealed." },
          { q: "What about embeddings built from personal data?", a: "A scan finds vector columns and suggests the text each was built from, and a person confirms it. From then on the embedding is hidden wherever that text is masked, and erased with it. The same works for chunks, summaries and caches." },
          { q: "Does the data go anywhere to be scanned?", a: "No. The scan runs on your machine, uses built-in rules rather than an AI model, and keeps no values." },
        ],
      },
    ],
    related: [
      { label: "Sign-in and access", href: "/product/access" },
      { label: "Audit and hardening", href: "/product/audit" },
      { label: "Regulated teams", href: "/regulated" },
    ],
  },
  {
    slug: "access",
    path: "/product/access",
    crumb: "Sign-in and access",
    cta,
    meta: {
      title: "Passkeys, SSO and access reviews for PostgreSQL",
      description: "Passkeys and authenticator apps in every edition, with single sign-on, directory checks and access reviews in Enterprise, for PostgreSQL you run yourself.",
    },
    hero: {
      eyebrow: "Sign-in and access",
      title: "Let the right people in, and know what they can reach",
      lede: "Everyone gets a second factor, whatever the edition. Enterprise adds your company’s own sign-in, and a review that shows what each person and key can reach.",
      ctas,
      visual: "signin",
    },
    blocks: [
      {
        kind: "grid",
        eyebrow: "Every edition",
        title: "A password alone is not enough",
        items: [
          { title: "Passkeys and authenticator apps", body: "Add either to your account, with ten recovery codes for when neither is at hand. Admins must have one by default.", icon: "shield" },
          { title: "A fresh code for what matters", body: "FoxByte asks again before someone reads from the vault, rotates its keys, shows an account unmasked data or makes an admin.", icon: "pulse" },
          { title: "Main is read-only by default", body: "On a new install, only admins and the accounts they choose can change main. Everyone else reads it and works on branches.", icon: "branch" },
        ],
      },
      {
        kind: "grid",
        eyebrow: "Enterprise",
        title: "Your company’s sign-in, and its leavers",
        columns: 2,
        items: [
          { title: "Single sign-on", body: "Sign in through Okta, Microsoft Entra ID, Keycloak, ADFS, Google Workspace or any other OpenID Connect provider. Only accounts an admin has made can use it." },
          { title: "Groups", body: "Map a group to admin rights or vault access. Someone who leaves the group loses what it gave them." },
          { title: "Required domains", body: "Make everyone with a company email sign in through the provider, admins included." },
          { title: "Leavers", body: "FoxByte checks your LDAP or Active Directory every hour. Someone disabled there loses their sessions and keys here." },
        ],
      },
      {
        kind: "steps",
        eyebrow: "Access reviews · Enterprise",
        title: "Review who can do what, line by line",
        lede: "A review lists every account, admin right, key, vault grant and right to see unmasked data.",
        items: [
          { title: "Start", body: "An admin opens a review with a deadline. FoxByte reminds you when 90 days pass without one." },
          { title: "Decide", body: "Admins approve or revoke each line, but never their own. A revoke takes effect at once." },
          { title: "Sign off", body: "The review closes only when every line is decided, and exports as CSV." },
        ],
      },
      {
        kind: "code",
        eyebrow: "The CLI",
        title: "Set it up from the terminal",
        body: "The web console does the same.",
        lines: ["$ fox mfa policy everyone --reason \"company policy\"", "$ fox access write grant priya@example.com", "$ fox access review", "$ fox access campaign start --name \"Q1 review\""],
      },
      {
        kind: "faq",
        title: "Questions about sign-in",
        items: [
          { q: "Does it support SAML?", a: "Not yet. Single sign-on uses OpenID Connect." },
          { q: "What if our sign-in provider is down?", a: "Someone with access to the machine can turn the requirement off from its terminal, so nobody is locked out for good." },
          { q: "Do API keys need a second factor?", a: "No. A key is a credential of its own, so guard it like a password. With single sign-on and no directory, a key stops working once its owner has not signed in for 30 days." },
          { q: "What changes on an install I already have?", a: "Admins are asked to add a second factor at their next sign-in. Who can change main stays as it is until an admin switches." },
        ],
      },
    ],
    related: [
      { label: "Personal data", href: "/product/personal-data" },
      { label: "Audit and hardening", href: "/product/audit" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    slug: "audit",
    path: "/product/audit",
    crumb: "Audit and hardening",
    cta,
    meta: {
      title: "PostgreSQL audit logging and hardening checks",
      description: "A hash-chained log of who changed and read the tables you mark, forwarded to your SIEM, and a report on how well Postgres is secured.",
    },
    hero: {
      eyebrow: "Audit and hardening",
      title: "Who touched which table, and how well it is locked down",
      lede: "The audit log records who changed or read the tables you choose, without keeping the data itself. The hardening report checks how Postgres is set up and tells you what to fix.",
      ctas,
      visual: "auditlog",
    },
    blocks: [
      {
        kind: "table",
        eyebrow: "Five records",
        title: "Which record answers which question",
        head: ["The question", "The record"],
        rows: [
          ["Who changed the schema?", "The Blackbox"],
          ["Who wrote to or read this table?", "The audit log, for the tables you mark"],
          ["Who signed in, made a key or became an admin?", "The security log"],
          ["What SQL did I run last week?", "Query history, which keeps the SQL and never the results"],
          ["Who last changed this row?", "Row tracking, for the tables you choose"],
        ],
        note: "All five are in every edition.",
      },
      {
        kind: "grid",
        eyebrow: "The audit log",
        title: "Evidence without a second copy of your data",
        lede: "It is built on pgAudit, and it is off until you turn it on.",
        items: [
          { title: "Who, what and when", body: "Each record names the login, the kind of statement, the table and how it ended. It keeps no SQL text and no values.", icon: "box" },
          { title: "Tamper-evident", body: "Records are hash-chained, and fox audit-log verify checks the chain. Enterprise anchors it every ten minutes.", icon: "shield" },
          { title: "To your SIEM", body: "Send a copy of every record over https or syslog, always encrypted.", icon: "pulse" },
          { title: "When you need more", body: "Forensic mode also keeps the SQL text, for 30 days by default. It needs an admin and a reason.", icon: "db" },
          { title: "Gaps are reported", body: "fox check warns when a database goes quiet, the log fills up or someone takes a mark off a table.", icon: "rewind" },
          { title: "For the auditor", body: "Enterprise exports one file with what was audited, what was not, and whether the chain holds.", icon: "import" },
        ],
      },
      {
        kind: "split",
        eyebrow: "Hardening",
        title: "A security check that shows its work",
        body: [
          "fox hardening checks Postgres and the install around it: roles, connections, files, logging, settings and backups. Each check passes, fails or asks you to judge, and shows the evidence and the fix.",
          "The report is in every edition. Enterprise can make many of the fixes for you, and shows each change before making it.",
        ],
        bullets: ["Two levels: basic, and strict for more protection at some cost.", "Every report and every fix is in the security log."],
        visual: "secure",
        reverse: true,
      },
      {
        kind: "code",
        eyebrow: "The CLI",
        title: "Turn it on, mark a table, check the result",
        body: "Turning the audit log on restarts main, so connections drop for a few seconds.",
        lines: ["$ fox audit-log setup", "$ fox audit-log table customers --reads", "$ fox audit-log show --table customers", "$ fox audit-log verify", "$ fox hardening --failed"],
      },
      {
        kind: "list",
        eyebrow: "Limits",
        title: "What the audit log does not see",
        items: [
          "Tables you have not marked. It is evidence about what you chose to audit, not a record of every query.",
          "Statements inside a function that runs as its owner (SECURITY DEFINER). FoxByte warns about each one that names a marked table.",
          "It costs some capacity, more on busy tables.",
        ],
      },
    ],
    related: [
      { label: "Blackbox", href: "/product/blackbox" },
      { label: "Personal data", href: "/product/personal-data" },
      { label: "Regulated teams", href: "/regulated" },
    ],
  },
];
