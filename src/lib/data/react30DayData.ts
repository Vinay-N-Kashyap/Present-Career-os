import { buildEnrichedDayQuests, DayConfig } from './curriculumEnricher';

/**
 * 1-Month React course (course-react-web): from JavaScript basics to a deployed React app.
 *
 * Week 1: the JavaScript React needs. Week 2: React basics. Week 3: real-app skills
 * (effects, data, routing, hooks, context). Week 4: Git, building and deploying the month
 * project, debugging, testing and interview practice.
 *
 * Month project: a Job Tracker (add jobs you applied to, track status, filter, load data, deploy).
 * Practice tasks are small JavaScript functions checked automatically; many of them are the
 * logic the Job Tracker needs.
 *
 * Quest ids (react-basics-lecture1/exam/assign-day-N) are unchanged, so saved progress stays valid.
 */
const lines = (...l: string[]) => l.join('\n');

export const REACT_30_DAYS_CONFIGS: DayConfig[] = [
  // ── WEEK 1: The JavaScript React needs ─────────────────────────────────────
  {
    title: "How a Website Works: From Typing a URL to Seeing a Page",
    desc: "Trace what happens when you open a website in plain steps: looking up an address with DNS, sending an HTTP request and receiving a response, turning HTML and CSS into pixels on screen, and understanding React's declarative UI = f(Data) mental model.",
    syllabus: [
      "From web address to server: how URLs, IP addresses, and DNS connect your browser to the right computer.",
      "Browser conversations and page drawing: HTTP requests, status codes, HTML/DOM, CSS/CSSOM, Layout, Paint, and Compositing.",
      "React thinking without manual DOM bugs: why modern apps use the declarative UI = f(Data) mental model."
    ],
    hasCodingLesson: false,
    examFormat: 'three-page',
    omitAssignment: true,
    eTitle: "How a Website Works Mastery Exam (Day 1)",
    eDesc: "Complete this 3-page conceptual exam covering all five parts of Day 1: URLs and DNS lookup, HTTP/HTTPS and status codes, DOM/CSSOM and the Render Tree, Layout/Paint/Compositing, and React's declarative UI = f(Data) model.",
    nonCodingExam: {
      coversLabel: 'Day 1: How a Website Works',
      page1Mcqs: [
        {
          id: 'd1-mcq-1',
          question: 'In https://pinit.in/jobs, what happens right after the browser reads the domain?',
          options: [
            'The browser paints page buttons before asking any network resolver for an IP.',
            'DNS translates pinit.in into a numeric IP address for the remote server.',
            'CSSOM converts the /jobs route directly into an encrypted TLS certificate.',
            'The server deletes cached HTML tags whenever a user types a path segment.'
          ],
          answerIndex: 1,
          why: 'After reading the URL domain pinit.in, the browser asks DNS to resolve it into the remote server numeric IP address.'
        },
        {
          id: 'd1-mcq-2',
          question: 'Which node sits inside the DOM tree yet is skipped by the browser Render Tree?',
          options: [
            'A visible <h1> title styled with bold dark text across the top banner.',
            'A <button> element showing bright green padding and rounded border edges.',
            'A non-visual <script> tag or an element styled with display: none.',
            'A job card <p> paragraph displaying the company name inside main content.'
          ],
          answerIndex: 2,
          why: 'The Render Tree includes only visible nodes that must be drawn; non-visual <script> tags and display: none elements are skipped.'
        },
        {
          id: 'd1-mcq-3',
          question: 'Why is React described as a declarative UI = f(Data) model instead of manual DOM?',
          options: [
            'You describe the screen from current data instead of patching DOM nodes.',
            'It removes DNS lookups and HTTP status codes completely from web browsers.',
            'It forces every CSS color update to rerun full page Layout and DNS caching.',
            'It sends raw database tables directly to the monitor without HTML or CSS.'
          ],
          answerIndex: 0,
          why: 'Declarative UI = f(Data) derives what the screen should show directly from current data instead of scattering fragile manual DOM edits.'
        }
      ],
      page2Match: {
        prompt: 'Match each Day 1 web concept on the left with its accurate role on the right.',
        pairs: [
          {
            id: 'd1-p1',
            left: 'URL & DNS',
            right: 'Parses web address and resolves the domain name to a server IP',
            explanation: 'A URL specifies protocol, domain, and path; DNS translates the domain into a numeric IP address.'
          },
          {
            id: 'd1-p2',
            left: 'HTTPS & Status 200',
            right: 'Encrypts HTTP traffic over TLS and confirms a successful reply',
            explanation: 'HTTPS protects HTTP traffic with TLS encryption, and 200 OK confirms a successful response.'
          },
          {
            id: 'd1-p3',
            left: 'DOM & CSSOM',
            right: 'Parsed element tree from HTML and style rule tree from CSS',
            explanation: 'The browser parses HTML into the DOM tree and CSS rules into the CSSOM tree.'
          },
          {
            id: 'd1-p4',
            left: 'Render Tree',
            right: 'Combined tree containing only visible nodes that need drawing',
            explanation: 'The Render Tree merges DOM and CSSOM while omitting scripts and display: none elements.'
          },
          {
            id: 'd1-p5',
            left: 'Layout, Paint & Compositing',
            right: 'Measures box geometry, fills pixels, and merges visual layers',
            explanation: 'Layout calculates box positions, Paint draws pixels, and Compositing combines visual layers.'
          },
          {
            id: 'd1-p6',
            left: 'UI = f(Data)',
            right: 'Declarative rule deriving screen output cleanly from app data',
            explanation: 'React computes UI cleanly from current data instead of manual imperative DOM patches.'
          }
        ]
      },
      page3Blanks: {
        prompt: 'Complete each Day 1 web pipeline statement using the exact term from the word bank.',
        wordBank: ['DNS', 'HTTPS', 'Render Tree', 'Layout', 'declarative'],
        blanks: [
          {
            id: 'd1-b1',
            prompt: 'Before contacting a server by IP address, the browser resolves the domain name using ___.',
            answer: 'DNS',
            explanation: 'DNS (Domain Name System) maps readable domain names to numeric IP addresses.'
          },
          {
            id: 'd1-b2',
            prompt: 'Wrapping HTTP requests inside TLS encryption produces ___, keeping web traffic private.',
            answer: 'HTTPS',
            explanation: 'HTTPS secures HTTP communication in transit using TLS encryption.'
          },
          {
            id: 'd1-b3',
            prompt: 'Merging visible DOM nodes with CSSOM styles creates the ___ used for drawing the page.',
            answer: 'Render Tree',
            explanation: 'The Render Tree combines visible DOM nodes and computed CSSOM styles.'
          },
          {
            id: 'd1-b4',
            prompt: 'Computing exact x/y box positions and sizes before painting pixels happens in the ___ stage.',
            answer: 'Layout',
            explanation: 'The Layout stage calculates exact coordinates and dimensions for every visible box.'
          },
          {
            id: 'd1-b5',
            prompt: 'React replaces scattered manual DOM edits with a ___ UI = f(Data) mental model.',
            answer: 'declarative',
            explanation: 'A declarative model describes what the UI should look like for any data state.'
          }
        ]
      }
    }
  },
  {
    title: "Variables and Data Types: Storing Job Tracker Data Safely",
    desc: "Store data cleanly in JavaScript using const and let, identify core types (strings, numbers, booleans, undefined, null) with typeof, build text and comparisons (+, >=, ===), and avoid real-world bugs like == coercion, decimal rounding errors, and accidental shared edits.",
    syllabus: [
      "Variables and core data types: choosing const vs let, naming cleanly, and checking string, number, boolean, undefined, and null.",
      "Building job text and rules: joining text safely, performing math, and using >= and === to return true/false answers.",
      "Everyday JavaScript traps: why == surprises beginners, how 0.1 + 0.2 breaks totals, and sticky-note copies vs shared folders."
    ],
    hasCodingLesson: true,
    examFormat: 'three-page',
    omitAssignment: true,
    eTitle: "Web Pipeline & Data Types Review (Days 1–2)",
    eDesc: "Complete this 3-page conceptual exam reviewing Day 1 (DNS TTL, HTTP, Render Tree, Layout, Compositing) and Day 2 (const vs let, typeof, === null, integer cents arithmetic, and non-mutating spread copies).",
    nonCodingExam: {
      coversLabel: 'Day 1 & Day 2: How a Website Works + Variables & Data Types',
      page1Mcqs: [
        {
          id: 'd2-mcq-1',
          question: 'When a cached DNS record TTL expires, what does the browser do on the next visit?',
          options: [
            'It skips Layout and Paint stages until the remote database restarts cleanly.',
            'It strips display: none elements out of HTML before asking for any CSS file.',
            'It queries the DNS resolver again to fetch the latest server IP address.',
            'It rewrites every HTTP 200 response into a 404 Not Found error message.'
          ],
          answerIndex: 2,
          why: 'TTL (Time To Live) controls how long a cached DNS IP stays valid; once expired, the browser asks DNS for a fresh IP address.'
        },
        {
          id: 'd2-mcq-2',
          question: 'Why is strict === preferred over loose == when checking Job Tracker input values?',
          options: [
            'Strict === compares value and type without silent string-to-number coercion.',
            'Strict === automatically converts text strings like "500" into integer cents.',
            'Loose == throws a syntax error whenever two different data types are tested.',
            'Loose == only works on boolean flags and fails whenever numbers are compared.'
          ],
          answerIndex: 0,
          why: 'Strict equality (===) checks both type and value, preventing surprising == coercions such as "50" == 50 or 0 == "".'
        },
        {
          id: 'd2-mcq-3',
          question: 'Why store money in integer cents and update cards with { ...card, status }?',
          options: [
            'Floating-point decimals cannot be printed, and spread deletes all old fields.',
            'Integer cents avoid 0.1 + 0.2 drift, and spread avoids mutating shared cards.',
            'JavaScript forbids decimal numbers in variables and requires spread for arrays.',
            'Spread converts cents into strings so typeof returns "currency" automatically.'
          ],
          answerIndex: 1,
          why: 'Integer cents prevent binary floating-point rounding drift (0.1 + 0.2), and { ...card, ... } creates a fresh copy without mutating shared objects.'
        }
      ],
      page2Match: {
        prompt: 'Match each Day 1 web pipeline concept or Day 2 JavaScript concept on the left with its role on the right.',
        pairs: [
          {
            id: 'd2-p1',
            left: 'DNS & TTL',
            right: 'Resolves domains to IPs and caches results until expiration',
            explanation: 'DNS maps domains to IP addresses and caches each lookup for its TTL window.'
          },
          {
            id: 'd2-p2',
            left: 'Render Tree',
            right: 'Visible DOM + CSSOM nodes ready for Layout and Paint',
            explanation: 'The Render Tree includes only visible nodes, skipping scripts and display: none elements.'
          },
          {
            id: 'd2-p3',
            left: 'Compositing',
            right: 'Combines painted layers smoothly without full Layout reflow',
            explanation: 'Compositing merges layers cleanly, keeping transform and opacity animations smooth.'
          },
          {
            id: 'd2-p4',
            left: 'const vs let',
            right: 'Prevents binding reassignment by default; allows updates only when needed',
            explanation: 'Default to const for stable bindings and use let only when reassignment is required.'
          },
          {
            id: 'd2-p5',
            left: '=== null',
            right: 'Safely detects intentional empty values since typeof null is "object"',
            explanation: 'Because typeof null returns "object" in JavaScript, check value === null directly.'
          },
          {
            id: 'd2-p6',
            left: '{ ...card } Spread',
            right: 'Creates a fresh shallow copy so original card objects stay untouched',
            explanation: 'Spreading into a new object prevents accidental shared-reference mutations.'
          }
        ]
      },
      page3Blanks: {
        prompt: 'Fill in each Day 1 and Day 2 blank using the exact term from the word bank.',
        wordBank: ['Layout', 'HTTP 404', 'const', 'typeof', 'cents'],
        blanks: [
          {
            id: 'd2-b1',
            prompt: 'When a requested path does not exist on the server, the response returns ___.',
            answer: 'HTTP 404',
            explanation: 'HTTP 404 Not Found signals that the requested resource path does not exist.'
          },
          {
            id: 'd2-b2',
            prompt: 'Recalculating exact element widths and coordinates happens during the browser ___ stage.',
            answer: 'Layout',
            explanation: 'The Layout stage computes box geometry before Paint fills colors and text.'
          },
          {
            id: 'd2-b3',
            prompt: 'Default to ___ when declaring variables whose binding should never be reassigned.',
            answer: 'const',
            explanation: 'const prevents accidental variable reassignment while keeping intent clear.'
          },
          {
            id: 'd2-b4',
            prompt: 'To inspect whether a value is a string, number, boolean, or undefined, use the ___ operator.',
            answer: 'typeof',
            explanation: 'The typeof operator returns a lowercase string describing a value type.'
          },
          {
            id: 'd2-b5',
            prompt: 'To avoid 0.1 + 0.2 floating-point rounding drift in totals, store money as integer ___.',
            answer: 'cents',
            explanation: 'Integer cents keep money arithmetic exact without binary decimal rounding errors.'
          }
        ]
      }
    }
  },
  {
    title: "Functions and Making Decisions: Reusable Logic, if / else, and Arrow Functions",
    desc: "Write clean reusable functions and decision rules in JavaScript: function inputs and return values, if / else / else if branching, combining conditions with && and ||, arrow functions (=>), and bug-free Job Tracker helpers.",
    syllabus: [
      "Functions as reusable recipes: parameters, arguments, return vs console.log, and local scope.",
      "Making decisions cleanly: if, else, else if boundaries, &&, ||, !, and the ternary operator (? :).",
      "Modern arrow functions (=>), default values, and pure helper functions for your Job Tracker."
    ],
    eTitle: "Evaluate Candidate Card (Days 2–3: Types, Cents, Spread & Guards)",
    eLanguage: "javascript",
    eDesc: "Write `evaluateCandidateCard(card, bonusCents = 0)` combining Day 2 (`typeof`, `=== null`, `Number(...)`, `Number.isNaN`, integer cents arithmetic + `.toFixed(2)`, template literals, non-mutating `{ ...card, ... }` copy) and Day 3 (default parameter `bonusCents = 0`, guard clauses, descending `if / else if / else` tiers, `&&`, and ternary `? :`): (1) if `!card || typeof card !== 'object' || typeof card.title !== 'string' || !card.title`, return `{ valid: false, reason: 'Invalid title' }`; (2) convert `base = Number(card.baseCents)` and `bonus = Number(bonusCents)` — if `card.baseCents === null || bonusCents === null || card.baseCents === '' || bonusCents === '' || typeof card.baseCents === 'boolean' || typeof bonusCents === 'boolean' || Number.isNaN(base) || Number.isNaN(bonus) || base < 0 || bonus < 0`, return `{ ...card, valid: false, reason: 'Invalid pay' }`; (3) compute `totalCents = base + bonus`, set `tier` (`< 300000` `'Rejected'`, `>= 700000` `'Senior Tier'`, `>= 500000` `'Target Tier'`, else `'Entry Tier'`), `tag = totalCents >= 500000 && card.isRemote === true ? 'Remote Priority' : 'Standard'`, `referralCleared = card.referral === null`, and `summary = `${card.title} -> ${tier} (${tag}) | ${(totalCents / 100).toFixed(2)}``; return `{ ...card, valid: true, totalCents, tier, tag, referralCleared, summary }` without mutating `card`.",
    eStarter: lines(
      "function evaluateCandidateCard(card, bonusCents = 0) {",
      "  // Guard invalid title & pay (null, empty, NaN, negative), classify totalCents tiers & tag, and return a fresh { ...card, ... } copy",
      "  return {};",
      "}"
    ),
    eHint: "if (!card || typeof card !== 'object' || typeof card.title !== 'string' || !card.title) return { valid: false, reason: 'Invalid title' }; const base = Number(card.baseCents); const bonus = Number(bonusCents); if (card.baseCents === null || bonusCents === null || card.baseCents === '' || bonusCents === '' || typeof card.baseCents === 'boolean' || typeof bonusCents === 'boolean' || Number.isNaN(base) || Number.isNaN(bonus) || base < 0 || bonus < 0) return { ...card, valid: false, reason: 'Invalid pay' }; const totalCents = base + bonus; let tier = 'Entry Tier'; if (totalCents < 300000) tier = 'Rejected'; else if (totalCents >= 700000) tier = 'Senior Tier'; else if (totalCents >= 500000) tier = 'Target Tier'; const tag = totalCents >= 500000 && card.isRemote === true ? 'Remote Priority' : 'Standard'; const referralCleared = card.referral === null; const summary = `${card.title} -> ${tier} (${tag}) | ${(totalCents / 100).toFixed(2)}`; return { ...card, valid: true, totalCents, tier, tag, referralCleared, summary };",
    eTest: lines(
      "if (typeof evaluateCandidateCard !== 'function') throw new Error('evaluateCandidateCard not found');",
      "const bad1 = evaluateCandidateCard({ id: 'j0', title: '', baseCents: 500000, isRemote: true, referral: null });",
      "if (bad1.valid !== false || bad1.reason !== 'Invalid title') throw new Error('empty title guard failed');",
      "const bad2 = evaluateCandidateCard({ id: 'j0b', title: 404, baseCents: 500000, isRemote: true, referral: null });",
      "if (bad2.valid !== false || bad2.reason !== 'Invalid title') throw new Error('numeric title guard failed');",
      "const cNull = { id: 'j1', title: 'QA', baseCents: null, isRemote: true, referral: null };",
      "const rNull = evaluateCandidateCard(cNull, 500000);",
      "if (rNull === cNull || rNull.valid !== false || rNull.reason !== 'Invalid pay' || cNull.valid !== undefined) throw new Error('null baseCents guard failed');",
      "const cNan = { id: 'j2', title: 'Data Analyst', baseCents: 'abc', isRemote: false, referral: null };",
      "const rNan = evaluateCandidateCard(cNan, 0);",
      "if (rNan === cNan || rNan.valid !== false || rNan.reason !== 'Invalid pay') throw new Error('NaN baseCents guard failed');",
      "const cNeg = { id: 'j3', title: 'Support', baseCents: 400000, isRemote: true, referral: null };",
      "const rNeg = evaluateCandidateCard(cNeg, -50);",
      "if (rNeg === cNeg || rNeg.valid !== false || rNeg.reason !== 'Invalid pay') throw new Error('negative bonus guard failed');",
      "const cRej = { id: 'j4', title: 'Intern', baseCents: 299999, isRemote: true, referral: '' };",
      "const rRej = evaluateCandidateCard(cRej, 0);",
      "if (rRej === cRej || cRej.totalCents !== undefined || rRej.valid !== true || rRej.totalCents !== 299999 || rRej.tier !== 'Rejected' || rRej.tag !== 'Standard' || rRej.referralCleared !== false || rRej.summary !== 'Intern -> Rejected (Standard) | 2999.99') throw new Error('299999 rejected boundary failed');",
      "const cEntry = { id: 'j5', title: 'Junior Dev', baseCents: 300000, isRemote: true, referral: null };",
      "const rEntry = evaluateCandidateCard(cEntry);",
      "if (rEntry === cEntry || cEntry.tier !== undefined || rEntry.totalCents !== 300000 || rEntry.tier !== 'Entry Tier' || rEntry.tag !== 'Standard' || rEntry.referralCleared !== true || rEntry.summary !== 'Junior Dev -> Entry Tier (Standard) | 3000.00') throw new Error('300000 omitted default boundary failed');",
      "const cEntryMax = { id: 'j6', title: 'QA Eng', baseCents: 499999, isRemote: true, referral: undefined };",
      "const rEntryMax = evaluateCandidateCard(cEntryMax, 0);",
      "if (rEntryMax.tier !== 'Entry Tier' || rEntryMax.tag !== 'Standard' || rEntryMax.referralCleared !== false || rEntryMax.summary !== 'QA Eng -> Entry Tier (Standard) | 4999.99') throw new Error('499999 entry upper boundary failed');",
      "const cTarget = { id: 'j7', title: 'Frontend Dev', baseCents: '480000', isRemote: true, referral: null, status: 'Saved' };",
      "const rTarget = evaluateCandidateCard(cTarget, '20000');",
      "if (rTarget === cTarget || cTarget.totalCents !== undefined || rTarget.status !== 'Saved' || rTarget.totalCents !== 500000 || rTarget.tier !== 'Target Tier' || rTarget.tag !== 'Remote Priority' || rTarget.referralCleared !== true || rTarget.summary !== 'Frontend Dev -> Target Tier (Remote Priority) | 5000.00') throw new Error('500000 string coercion & remote priority boundary failed');",
      "const cSenior = { id: 'j8', title: 'Staff Dev', baseCents: 700000, isRemote: true, referral: null };",
      "const rSenior = evaluateCandidateCard(cSenior);",
      "if (rSenior === cSenior || rSenior.tier !== 'Senior Tier' || rSenior.tag !== 'Remote Priority' || rSenior.summary !== 'Staff Dev -> Senior Tier (Remote Priority) | 7000.00') throw new Error('700000 senior remote boundary failed');",
      "const cOnsite = { id: 'j9', title: 'Principal Dev', baseCents: 650000, isRemote: false, referral: 'REF-7' };",
      "const rOnsite = evaluateCandidateCard(cOnsite, 75000);",
      "if (rOnsite === cOnsite || rOnsite.totalCents !== 725000 || rOnsite.tier !== 'Senior Tier' || rOnsite.tag !== 'Standard' || rOnsite.referralCleared !== false || rOnsite.summary !== 'Principal Dev -> Senior Tier (Standard) | 7250.00') throw new Error('senior onsite with bonus failed');"
    )
  },
  {
    title: "Arrays and Objects: Organizing Lists and Job Cards",
    desc: "Store lists of roles and structured Job Cards cleanly in JavaScript: arrays and zero-based indexing, length and last items, push and pop, creating objects with shorthand syntax, and safe copies inside arrays of job objects.",
    syllabus: [
      "Ordered lists with arrays ([...]): zero-based indexes, reading and replacing items, .length, and list[list.length - 1].",
      "Adding and removing list items cleanly with .push() and .pop(), and building new result arrays safely.",
      "Structured objects ({ ... }), shorthand properties ({ title, company }), safe spread copies, and arrays of job cards."
    ],
    eTitle: "Screen & Append Job Card (Days 3–4: Guards, Objects, Arrays & Spread)",
    eLanguage: "javascript",
    eDesc: "Write `screenAndAppendJob(jobs, role, salary, isRemote, bonus = 0, readField = 'tier')` combining Day 3 (default params, guard clauses, descending `if / else if / else` tiers, `&&` + ternary `? :`) and Day 4 (structured objects, non-mutating `[...jobs, created]`, zero-based & `length - 1` indexing, dynamic bracket lookup `created[readField]` — no loops or `.map`/`.filter`): (1) if `typeof role !== 'string' || !role`, return `{ ok: false, error: 'Invalid role', nextJobs: [...jobs], count: jobs.length }`; (2) if `typeof salary !== 'number' || Number.isNaN(salary) || salary < 0 || typeof bonus !== 'number' || Number.isNaN(bonus) || bonus < 0`, return `{ ok: false, error: 'Invalid pay', nextJobs: [...jobs], count: jobs.length }`; (3) compute `totalPay = salary + bonus`, classify `tier` (`< 300000` `'Rejected'`, `>= 700000` `'Senior Tier'`, `>= 500000` `'Target Tier'`, else `'Entry Tier'`), set `tag = totalPay >= 500000 && isRemote ? 'Remote Priority' : 'Standard'`, build `created = { role, totalPay, tier, tag, status: 'applied' }`, append non-destructively `nextJobs = [...jobs, created]`, and return `{ ok: true, created, nextJobs, count: nextJobs.length, firstRole: nextJobs[0].role, lastRole: nextJobs[nextJobs.length - 1].role, lookedUp: created[readField] }`.",
    eStarter: lines(
      "function screenAndAppendJob(jobs, role, salary, isRemote, bonus = 0, readField = 'tier') {",
      "  // Guard invalid role/pay, classify tier & tag, append { role, totalPay, tier, tag, status: 'applied' } via [...jobs, created], and read first/last/readField",
      "  return {};",
      "}"
    ),
    eHint: "if (typeof role !== 'string' || !role) return { ok: false, error: 'Invalid role', nextJobs: [...jobs], count: jobs.length }; if (typeof salary !== 'number' || Number.isNaN(salary) || salary < 0 || typeof bonus !== 'number' || Number.isNaN(bonus) || bonus < 0) return { ok: false, error: 'Invalid pay', nextJobs: [...jobs], count: jobs.length }; const totalPay = salary + bonus; let tier = 'Entry Tier'; if (totalPay < 300000) tier = 'Rejected'; else if (totalPay >= 700000) tier = 'Senior Tier'; else if (totalPay >= 500000) tier = 'Target Tier'; const tag = totalPay >= 500000 && isRemote ? 'Remote Priority' : 'Standard'; const created = { role, totalPay, tier, tag, status: 'applied' }; const nextJobs = [...jobs, created]; return { ok: true, created, nextJobs, count: nextJobs.length, firstRole: nextJobs[0].role, lastRole: nextJobs[nextJobs.length - 1].role, lookedUp: created[readField] };",
    eTest: lines(
      "if (typeof screenAndAppendJob !== 'function') throw new Error('screenAndAppendJob not found');",
      "const seed = [{ role: 'QA', totalPay: 400000, tier: 'Entry Tier', tag: 'Standard', status: 'applied' }];",
      "const gRole = screenAndAppendJob(seed, '', 600000, true);",
      "if (gRole.ok !== false || gRole.error !== 'Invalid role' || gRole.nextJobs === seed || gRole.count !== 1 || seed.length !== 1) throw new Error('empty role guard failed');",
      "const gPay1 = screenAndAppendJob(seed, 'Dev', '600000', true);",
      "if (gPay1.ok !== false || gPay1.error !== 'Invalid pay' || gPay1.nextJobs === seed || seed.length !== 1) throw new Error('string salary guard failed');",
      "const gPay2 = screenAndAppendJob(seed, 'Dev', 500000, true, -10);",
      "if (gPay2.ok !== false || gPay2.error !== 'Invalid pay') throw new Error('negative bonus guard failed');",
      "const emptyStart = [];",
      "const rEmpty = screenAndAppendJob(emptyStart, 'Intern', 299999, true, 0);",
      "if (rEmpty.ok !== true || emptyStart.length !== 0 || rEmpty.nextJobs === emptyStart || rEmpty.count !== 1 || rEmpty.firstRole !== 'Intern' || rEmpty.lastRole !== 'Intern' || rEmpty.created.tier !== 'Rejected' || rEmpty.created.tag !== 'Standard' || rEmpty.created.status !== 'applied' || rEmpty.lookedUp !== 'Rejected') throw new Error('empty array + 299999 rejected boundary failed');",
      "const rEntry = screenAndAppendJob(seed, 'Junior Dev', 300000, true);",
      "if (rEntry.ok !== true || seed.length !== 1 || rEntry.nextJobs === seed || rEntry.count !== 2 || rEntry.firstRole !== 'QA' || rEntry.lastRole !== 'Junior Dev' || rEntry.created.tier !== 'Entry Tier' || rEntry.created.tag !== 'Standard' || rEntry.lookedUp !== 'Entry Tier') throw new Error('300000 omitted default boundary failed');",
      "const rTarget = screenAndAppendJob(seed, 'Frontend Dev', 450000, true, 50000, 'tag');",
      "if (rTarget.ok !== true || rTarget.created.totalPay !== 500000 || rTarget.created.tier !== 'Target Tier' || rTarget.created.tag !== 'Remote Priority' || rTarget.lookedUp !== 'Remote Priority' || rTarget.firstRole !== 'QA' || rTarget.lastRole !== 'Frontend Dev') throw new Error('500000 bonus + bracket lookup tag failed');",
      "const rSenior = screenAndAppendJob(rTarget.nextJobs, 'Staff Dev', 700000, false, 0, 'totalPay');",
      "if (rSenior.ok !== true || rTarget.nextJobs.length !== 2 || rSenior.count !== 3 || rSenior.firstRole !== 'QA' || rSenior.lastRole !== 'Staff Dev' || rSenior.created.tier !== 'Senior Tier' || rSenior.created.tag !== 'Standard' || rSenior.lookedUp !== 700000) throw new Error('700000 senior onsite + bracket lookup totalPay failed');"
    )
  },
  {
    title: "Loops and Array Helpers: Working Through Lists of Job Cards",
    desc: "Process entire lists of Job Cards cleanly in JavaScript: repeating work with for and for...of loops, transforming items with .map(), picking matches with .filter(), counting totals with .reduce(), and sorting safely on copies for your Job Tracker.",
    syllabus: [
      "Repeating actions cleanly across lists with for and for...of loops (and avoiding off-by-one or for...in pitfalls).",
      "Building transformed arrays with .map() and selecting matching Job Cards cleanly with .filter() and .find().",
      "Summarizing job counts with .reduce(), sorting non-destructively on copies, and building Week 1 Job Tracker helpers."
    ],
    eTitle: "Analyze & Append Job Board (Days 4–5: Spread, Filter, Map, Reduce & Sort)",
    eLanguage: "javascript",
    eDesc: "Write `analyzeAndAppendBoard(jobs, newTitle, newCompany, newSalary, minSalary)` combining Day 4 (object creation, non-mutating `[...jobs, created]`, zero-based & `length - 1` reads) and Day 5 (`.filter()`, `.map()`, `.reduce(..., 0)`, non-mutating numeric `.sort((a, b) => a - b)`, `.find()`, `.some()`): create `created = { title: newTitle, company: newCompany, salary: newSalary, status: 'applied' }`, build `nextJobs = [...jobs, created]` without mutating `jobs`, then return `{ nextJobs, firstTitle, lastTitle, qualifyingTitles, totalPay, sortedSalaries, firstInterviewTitle, hasOffer }` where `firstTitle = nextJobs[0].title`, `lastTitle = nextJobs[nextJobs.length - 1].title`, `qualifyingTitles` contains titles of `nextJobs` with `salary >= minSalary`, `totalPay` sums every `salary` in `nextJobs` starting at `0`, `sortedSalaries` is an ascending numeric array of all salaries, `firstInterviewTitle` is the first job's `title` whose `status === 'interview'` (or `null`), and `hasOffer` is a boolean checking whether any job has `status === 'offer'`.",
    eStarter: lines(
      "function analyzeAndAppendBoard(jobs, newTitle, newCompany, newSalary, minSalary) {",
      "  // Append created card with spread, then compute first/last titles, filter/map qualifyingTitles, reduce totalPay, numeric sort salaries, find interview, and some offer",
      "  return {};",
      "}"
    ),
    eHint: "const created = { title: newTitle, company: newCompany, salary: newSalary, status: 'applied' }; const nextJobs = [...jobs, created]; const firstTitle = nextJobs[0].title; const lastTitle = nextJobs[nextJobs.length - 1].title; const qualifyingTitles = nextJobs.filter(j => j.salary >= minSalary).map(j => j.title); const totalPay = nextJobs.reduce((sum, j) => sum + j.salary, 0); const sortedSalaries = nextJobs.map(j => j.salary).sort((a, b) => a - b); const foundInterview = nextJobs.find(j => j.status === 'interview'); const firstInterviewTitle = foundInterview ? foundInterview.title : null; const hasOffer = nextJobs.some(j => j.status === 'offer'); return { nextJobs, firstTitle, lastTitle, qualifyingTitles, totalPay, sortedSalaries, firstInterviewTitle, hasOffer };",
    eTest: lines(
      "if (typeof analyzeAndAppendBoard !== 'function') throw new Error('analyzeAndAppendBoard not found');",
      "const b1 = [{ title: 'Intern', company: 'TCS', salary: 90000, status: 'applied' }, { title: 'Staff', company: 'Stripe', salary: 1000000, status: 'offer' }, { title: 'Dev', company: 'Zoho', salary: 500000, status: 'interview' }];",
      "const r1 = analyzeAndAppendBoard(b1, 'QA', 'Infosys', 450000, 500000);",
      "if (r1.nextJobs === b1 || b1.length !== 3 || b1[0].salary !== 90000) throw new Error('b1 must not be mutated');",
      "if (r1.firstTitle !== 'Intern' || r1.lastTitle !== 'QA' || r1.totalPay !== 2040000 || r1.firstInterviewTitle !== 'Dev' || r1.hasOffer !== true) throw new Error('b1 summary fields failed');",
      "if (JSON.stringify(r1.qualifyingTitles) !== JSON.stringify(['Staff', 'Dev'])) throw new Error('b1 qualifyingTitles failed');",
      "if (JSON.stringify(r1.sortedSalaries) !== JSON.stringify([90000, 450000, 500000, 1000000])) throw new Error('b1 numeric sort failed (90000 < 450000 < 500000 < 1000000)');",
      "const bEmpty = [];",
      "const rEmpty = analyzeAndAppendBoard(bEmpty, 'Trainee', 'Wipro', 250000, 300000);",
      "if (rEmpty.nextJobs === bEmpty || bEmpty.length !== 0 || rEmpty.firstTitle !== 'Trainee' || rEmpty.lastTitle !== 'Trainee' || rEmpty.totalPay !== 250000 || rEmpty.firstInterviewTitle !== null || rEmpty.hasOffer !== false || rEmpty.qualifyingTitles.length !== 0 || JSON.stringify(rEmpty.sortedSalaries) !== JSON.stringify([250000])) throw new Error('empty board case failed');",
      "const b2 = [{ title: 'Designer', company: 'Figma', salary: 600000, status: 'interview' }, { title: 'Lead', company: 'Atlassian', salary: 850000, status: 'interview' }];",
      "const r2 = analyzeAndAppendBoard(b2, 'Backend', 'Razorpay', 700000, 600000);",
      "if (r2.firstInterviewTitle !== 'Designer' || r2.hasOffer !== false || JSON.stringify(r2.qualifyingTitles) !== JSON.stringify(['Designer', 'Lead', 'Backend']) || JSON.stringify(r2.sortedSalaries) !== JSON.stringify([600000, 700000, 850000]) || r2.totalPay !== 2150000) throw new Error('b2 dual interview find-first case failed');",
      "const b3 = [{ title: 'Support', company: 'Freshworks', salary: 350000, status: 'offer' }];",
      "const r3 = analyzeAndAppendBoard(b3, 'Frontend', 'PinIT', 500000, 500000);",
      "if (r3.nextJobs === b3 || b3.length !== 1 || r3.firstInterviewTitle !== null || r3.hasOffer !== true || JSON.stringify(r3.qualifyingTitles) !== JSON.stringify(['Frontend']) || r3.firstTitle !== 'Support' || r3.lastTitle !== 'Frontend' || r3.totalPay !== 850000) throw new Error('b3 exact boundary & no interview case failed');"
    )
  },
  {
    title: "Modern JavaScript Shortcuts: Template Strings, Destructuring, and Safe Spread",
    desc: "Write clean, modern JavaScript used in every React component: formatting text with backtick template strings, unpacking fields with object and array destructuring, copying cleanly with spread and rest (...), and reading optional fields safely with ?. and ??.",
    syllabus: [
      "Clean string formatting with template literals, plus object destructuring and default values (=) for Job Cards.",
      "Unpacking lists with array destructuring ([first, ...rest]), rest parameters, and non-mutating spread copies ({ ...job, status }).",
      "Reading optional nested fields safely with optional chaining (?.), nullish fallbacks (??), Object.hasOwn, and dynamic keys."
    ],
    eTitle: "Build Patched Board Report (Days 5–6: Array Helpers + Modern JS Shortcuts)",
    eLanguage: "javascript",
    eDesc: "Write `buildPatchedBoardReport(jobs, minSalary, patchField, patchValue, ...tags)` combining Day 5 (`.filter()`, `.map()`, `.reduce(..., 0)`, numeric non-mutating `.sort((a, b) => a - b)`) and Day 6 (rest `...tags`, `[primaryTag = 'General', ...extraTags]`, object destructuring with rename & defaults `{ title: roleName = 'Untitled', company = 'Unknown' }`, `job.location?.city ?? 'Remote'`, `job.stipend ?? 0`, `Object.hasOwn(firstMatch, patchField)`, computed spread patch `{ ...firstMatch, [patchField]: patchValue }`, and backtick template strings): filter `matches = jobs.filter(j => j.salary >= minSalary)`; compute `sortedSalaries` numerically ascending, `totalStipend` summing `job.stipend ?? 0` from `0`, and `labels` mapping each match to `` `${roleName} at ${company} (${city})` ``; for `firstMatch = matches[0]`, set `hadField = firstMatch ? Object.hasOwn(firstMatch, patchField) : false` and `patchedFirst = firstMatch ? { ...firstMatch, [patchField]: patchValue } : null` without mutating `jobs` or `firstMatch`; return `{ primaryTag, extraTags, matchCount: matches.length, labels, sortedSalaries, totalStipend, hadField, patchedFirst, summary }` where `summary` is `` `[${primaryTag}] ${matches.length} matched | stipend ${totalStipend}` ``.",
    eStarter: lines(
      "function buildPatchedBoardReport(jobs, minSalary, patchField, patchValue, ...tags) {",
      "  // Unpack tags, filter/sort/reduce/map matches using destructuring, ?., ??, Object.hasOwn, and computed spread patch",
      "  return {};",
      "}"
    ),
    eHint: "const [primaryTag = 'General', ...extraTags] = tags; const matches = jobs.filter(job => job.salary >= minSalary); const sortedSalaries = matches.map(job => job.salary).sort((a, b) => a - b); const totalStipend = matches.reduce((sum, job) => sum + (job.stipend ?? 0), 0); const labels = matches.map(job => { const { title: roleName = 'Untitled', company = 'Unknown' } = job; const city = job.location?.city ?? 'Remote'; return `${roleName} at ${company} (${city})`; }); const firstMatch = matches[0]; const hadField = firstMatch ? Object.hasOwn(firstMatch, patchField) : false; const patchedFirst = firstMatch ? { ...firstMatch, [patchField]: patchValue } : null; const summary = `[${primaryTag}] ${matches.length} matched | stipend ${totalStipend}`; return { primaryTag, extraTags, matchCount: matches.length, labels, sortedSalaries, totalStipend, hadField, patchedFirst, summary };",
    eTest: lines(
      "if (typeof buildPatchedBoardReport !== 'function') throw new Error('buildPatchedBoardReport not found');",
      "const list1 = [{ title: 'Staff Dev', company: 'Stripe', salary: 1000000, stipend: 0, status: 'applied', location: { city: 'Bengaluru' } }, { title: 'Intern', company: 'TCS', salary: 90000, stipend: 25000, location: { city: 'Pune' } }, { title: 'Frontend Dev', company: 'Zoho', salary: 500000, stipend: 15000, location: null }];",
      "const r1 = buildPatchedBoardReport(list1, 500000, 'status', 'offer', 'Priority', 'React', 'JS');",
      "if (r1.primaryTag !== 'Priority' || JSON.stringify(r1.extraTags) !== JSON.stringify(['React', 'JS']) || r1.matchCount !== 2 || r1.totalStipend !== 15000 || r1.hadField !== true) throw new Error('r1 tags/stipend/hasOwn failed');",
      "if (JSON.stringify(r1.sortedSalaries) !== JSON.stringify([500000, 1000000])) throw new Error('r1 numeric sort failed');",
      "if (JSON.stringify(r1.labels) !== JSON.stringify(['Staff Dev at Stripe (Bengaluru)', 'Frontend Dev at Zoho (Remote)'])) throw new Error('r1 destructuring & ?./?? labels failed');",
      "if (!r1.patchedFirst || r1.patchedFirst === list1[0] || r1.patchedFirst.status !== 'offer' || list1[0].status !== 'applied') throw new Error('r1 non-mutating spread patch failed');",
      "if (r1.summary !== '[Priority] 2 matched | stipend 15000') throw new Error('r1 template summary failed');",
      "const list2 = [{ salary: 600000, note: null, stipend: 0 }];",
      "const r2 = buildPatchedBoardReport(list2, 500000, 'note', 'Reviewed');",
      "if (r2.primaryTag !== 'General' || r2.extraTags.length !== 0 || r2.hadField !== true || r2.patchedFirst.note !== 'Reviewed' || list2[0].note !== null || r2.totalStipend !== 0 || JSON.stringify(r2.labels) !== JSON.stringify(['Untitled at Unknown (Remote)']) || r2.summary !== '[General] 1 matched | stipend 0') throw new Error('r2 defaults, Object.hasOwn on null key, and 0 stipend failed');",
      "const list3 = [{ title: 'QA', company: 'Infosys', salary: 450000, location: {} }];",
      "const r3 = buildPatchedBoardReport(list3, 400000, 'reviewer', 'Asha', 'Frontend');",
      "if (r3.primaryTag !== 'Frontend' || r3.extraTags.length !== 0 || r3.hadField !== false || r3.patchedFirst.reviewer !== 'Asha' || Object.hasOwn(list3[0], 'reviewer') !== false || r3.totalStipend !== 0 || JSON.stringify(r3.labels) !== JSON.stringify(['QA at Infosys (Remote)'])) throw new Error('r3 new dynamic key & missing stipend failed');",
      "const rEmpty = buildPatchedBoardReport([], 500000, 'status', 'offer');",
      "if (rEmpty.primaryTag !== 'General' || rEmpty.matchCount !== 0 || rEmpty.labels.length !== 0 || rEmpty.sortedSalaries.length !== 0 || rEmpty.totalStipend !== 0 || rEmpty.hadField !== false || rEmpty.patchedFirst !== null || rEmpty.summary !== '[General] 0 matched | stipend 0') throw new Error('empty jobs case failed');",
      "const rNone = buildPatchedBoardReport(list3, 900000, 'status', 'offer', 'Senior', 'Onsite');",
      "if (rNone.primaryTag !== 'Senior' || JSON.stringify(rNone.extraTags) !== JSON.stringify(['Onsite']) || rNone.matchCount !== 0 || rNone.patchedFirst !== null || rNone.hadField !== false || rNone.summary !== '[Senior] 0 matched | stipend 0') throw new Error('no matching jobs case failed');"
    )
  },
  {
    title: "Organizing Code with Modules (export / import), JSON & Job Tracker Helpers",
    desc: "Finish Week 1 by splitting growing JavaScript code into reusable files with export and import, building non-mutating Job Tracker helpers (addJob and countByStatus), and saving or loading lists safely with JSON.stringify and JSON.parse.",
    syllabus: [
      "Splitting growing programs cleanly across files with named export, default export, and import statements.",
      "Reusable non-mutating module actions: appending items with addJob(jobs, job) and tallying records with countByStatus(jobs).",
      "Saving and restoring structured job lists cleanly using JSON.stringify and JSON.parse with safe error handling."
    ],
    eTitle: "Merge & Tally Saved Jobs (ES6 Shortcuts + Modules & JSON)",
    eLanguage: "javascript",
    eDesc: "Write `mergeAndTallySavedJobs(savedJson, incomingJob)` combining Day 6 (destructuring defaults, optional chaining `?.`, nullish coalescing `??`, non-mutating spread `{ ...incomingJob, ... }` and `[...existing, normalized]`, backtick template strings) and Day 7 (`try / catch` `JSON.parse` with `Array.isArray` fallback `[]`, dynamic status tallying without `NaN`, and `JSON.stringify`): (1) safely parse `savedJson` into `existing` (falling back to `[]` if JSON is invalid or not an array); (2) build a non-mutated copy `normalized = { ...incomingJob, title, company, stage, label }` where `title = incomingJob?.title ?? 'Untitled'`, `company = incomingJob?.company ?? 'Unknown'`, `stage = incomingJob?.meta?.stage ?? 'applied'`, and `label` is `` `${title} @ ${company}` ``; (3) append non-mutatingly `jobs = [...existing, normalized]`; (4) tally `counts` by each job's `job?.stage ?? 'applied'` starting unseen keys at `0`; (5) return `{ jobs, counts, savedText: JSON.stringify(jobs) }`.",
    eStarter: lines(
      "function mergeAndTallySavedJobs(savedJson, incomingJob) {",
      "  // Safely parse savedJson, normalize a non-mutated copy of incomingJob, append immutably, tally stages, and stringify",
      "  return {};",
      "}"
    ),
    eHint: "let existing = []; try { const parsed = JSON.parse(savedJson); if (Array.isArray(parsed)) existing = parsed; } catch { existing = []; } const title = incomingJob?.title ?? 'Untitled'; const company = incomingJob?.company ?? 'Unknown'; const stage = incomingJob?.meta?.stage ?? 'applied'; const label = `${title} @ ${company}`; const normalized = { ...incomingJob, title, company, stage, label }; const jobs = [...existing, normalized]; const counts = {}; for (const job of jobs) { const key = job?.stage ?? 'applied'; counts[key] = (counts[key] || 0) + 1; } return { jobs, counts, savedText: JSON.stringify(jobs) };",
    eTest: lines(
      "if (typeof mergeAndTallySavedJobs !== 'function') throw new Error('mergeAndTallySavedJobs not found');",
      "const frozen1 = Object.freeze({ id: 3, title: 'Frontend Dev', company: 'PinIT', meta: Object.freeze({ stage: 'interview' }) });",
      "const r1 = mergeAndTallySavedJobs('[{\"title\":\"QA\",\"company\":\"Wipro\"},{\"title\":\"PM\",\"company\":\"Stripe\",\"stage\":\"offer\"}]', frozen1);",
      "if (!Array.isArray(r1.jobs) || r1.jobs.length !== 3 || r1.jobs[2] === frozen1) throw new Error('r1 immutable append failed');",
      "if (r1.jobs[2].stage !== 'interview' || r1.jobs[2].label !== 'Frontend Dev @ PinIT' || r1.jobs[2].id !== 3) throw new Error('r1 normalization failed');",
      "if (r1.counts.applied !== 1 || r1.counts.offer !== 1 || r1.counts.interview !== 1 || Object.keys(r1.counts).length !== 3) throw new Error('r1 stage tally failed');",
      "if (r1.savedText !== JSON.stringify(r1.jobs)) throw new Error('r1 savedText mismatch');",
      "const r2 = mergeAndTallySavedJobs('{ broken json', { company: 'Zoho' });",
      "if (r2.jobs.length !== 1 || r2.jobs[0].title !== 'Untitled' || r2.jobs[0].company !== 'Zoho' || r2.jobs[0].stage !== 'applied' || r2.jobs[0].label !== 'Untitled @ Zoho') throw new Error('r2 broken json + defaults failed');",
      "if (r2.counts.applied !== 1 || Object.keys(r2.counts).length !== 1 || r2.savedText !== JSON.stringify(r2.jobs)) throw new Error('r2 counts/savedText failed');",
      "const r3 = mergeAndTallySavedJobs('{\"not\":\"array\"}', { title: 'Lead', meta: { stage: 'offer' } });",
      "if (r3.jobs.length !== 1 || r3.jobs[0].label !== 'Lead @ Unknown' || r3.jobs[0].stage !== 'offer' || r3.counts.offer !== 1 || Object.keys(r3.counts).length !== 1) throw new Error('r3 non-array JSON fallback failed');",
      "const frozen4 = Object.freeze({ title: 'QA', company: 'Infosys', meta: Object.freeze({ stage: null }) });",
      "const r4 = mergeAndTallySavedJobs('[]', frozen4);",
      "if (r4.jobs.length !== 1 || r4.jobs[0] === frozen4 || r4.jobs[0].stage !== 'applied' || r4.jobs[0].label !== 'QA @ Infosys' || r4.counts.applied !== 1 || r4.savedText !== JSON.stringify(r4.jobs)) throw new Error('r4 empty array + null stage fallback failed');",
      "const r5 = mergeAndTallySavedJobs('[{\"stage\":\"interview\"},{\"stage\":\"rejected\"},{\"stage\":\"offer\"}]', { id: 9, title: 'Backend', company: 'Razorpay', meta: { stage: 'interview' } });",
      "if (r5.jobs.length !== 4 || r5.counts.interview !== 2 || r5.counts.rejected !== 1 || r5.counts.offer !== 1 || Object.keys(r5.counts).length !== 3 || JSON.parse(r5.savedText).length !== 4) throw new Error('r5 multi-stage tally failed');"
    )
  },

  // ── WEEK 2: React basics ───────────────────────────────────────────────────
  {
    title: "Welcome to React: Components, JSX Tags, and Dynamic Expressions",
    desc: "Start Week 2 with React UI basics: writing PascalCase component functions that return JSX markup, inserting live variables inside {curly braces}, using className instead of class, reading TypeScript prop hints cleanly, and grouping siblings with <>...</> Fragments.",
    syllabus: [
      "What React components are: PascalCase JavaScript functions returning JSX elements cleanly instead of manual DOM boilerplate.",
      "Writing JSX syntax: inserting dynamic values inside {expressions}, switching class to className, closing tags, and using <>...</> Fragments.",
      "Destructuring component props alongside TSX starter type hints ({ name }: { name: string }) while keeping components pure."
    ],
    eTitle: "Tracker Summary Card (Safe JSON + JSX Component)",
    eDesc: "Write a TSX component `TrackerSummaryCard({ owner, savedJson }: { owner: string; savedJson: string })` combining Day 7 (`try / catch` `JSON.parse` with `Array.isArray` fallback `[]` and counting `status === 'interview'`) and Day 8 (PascalCase JSX component, destructured typed props, `className`, single root element, and `{curly brace}` expressions): safely parse `savedJson` into `jobs` (fallback `[]`), compute `total = jobs.length` and `interviews` (count of items where `status === 'interview'`), and return `<section className=\"tracker-card\"><h2>Board: {owner}</h2><p>{total} tracked, {interviews} interviews</p></section>`.",
    eLanguage: "tsx",
    eStarter: lines(
      "function TrackerSummaryCard({ owner, savedJson }: { owner: string; savedJson: string }) {",
      "  // Safely parse savedJson (fallback []), count total & status === 'interview', and return the <section className=\"tracker-card\"> JSX",
      "  return null;",
      "}"
    ),
    eHint: "let jobs: Array<{ status?: string }> = []; try { const parsed = JSON.parse(savedJson); if (Array.isArray(parsed)) jobs = parsed; } catch { jobs = []; } const total = jobs.length; const interviews = jobs.filter(j => j && j.status === 'interview').length; return (<section className=\"tracker-card\"><h2>Board: {owner}</h2><p>{total} tracked, {interviews} interviews</p></section>);",
    eTest: lines(
      "if (typeof TrackerSummaryCard !== 'function') throw new Error('TrackerSummaryCard not found');",
      "const h1 = render(TrackerSummaryCard, { owner: 'Asha', savedJson: '[{\"status\":\"interview\"},{\"status\":\"applied\"},{\"status\":\"interview\"}]' });",
      "if (h1 !== '<section class=\"tracker-card\"><h2>Board: Asha</h2><p>3 tracked, 2 interviews</p></section>') throw new Error('Case 1 render mismatch: ' + h1);",
      "const h2 = render(TrackerSummaryCard, { owner: 'Ravi', savedJson: '[{\"status\":\"offer\"}]' });",
      "if (h2 !== '<section class=\"tracker-card\"><h2>Board: Ravi</h2><p>1 tracked, 0 interviews</p></section>') throw new Error('Case 2 render mismatch: ' + h2);",
      "const h3 = render(TrackerSummaryCard, { owner: 'Priya', savedJson: '{ broken json' });",
      "if (h3 !== '<section class=\"tracker-card\"><h2>Board: Priya</h2><p>0 tracked, 0 interviews</p></section>') throw new Error('Case 3 broken JSON mismatch: ' + h3);",
      "const h4 = render(TrackerSummaryCard, { owner: 'Meera', savedJson: '{\"not\":\"array\"}' });",
      "if (h4 !== '<section class=\"tracker-card\"><h2>Board: Meera</h2><p>0 tracked, 0 interviews</p></section>') throw new Error('Case 4 non-array JSON mismatch: ' + h4);",
      "const e1 = TrackerSummaryCard({ owner: 'Asha', savedJson: '[{\"status\":\"interview\"},{\"status\":\"applied\"},{\"status\":\"interview\"}]' });",
      "if (!e1 || e1.type !== 'section' || !e1.props || e1.props.className !== 'tracker-card') throw new Error('e1 element check failed');",
      "const e2 = TrackerSummaryCard({ owner: 'Ravi', savedJson: '[{\"status\":\"offer\"}]' });",
      "if (!e2 || e2.type !== 'section' || !e2.props || e2.props.className !== 'tracker-card') throw new Error('e2 element check failed');",
      "const e3 = TrackerSummaryCard({ owner: 'Priya', savedJson: '{ broken json' });",
      "if (!e3 || e3.type !== 'section' || !e3.props || e3.props.className !== 'tracker-card') throw new Error('e3 element check failed');",
      "const e4 = TrackerSummaryCard({ owner: 'Meera', savedJson: '{\"not\":\"array\"}' });",
      "if (!e4 || e4.type !== 'section' || !e4.props || e4.props.className !== 'tracker-card') throw new Error('e4 element check failed');"
    )
  },
  {
    title: "Component Props: Passing Data Down, Default Values, and children Composition",
    desc: "Pass custom data into React components cleanly with props: one-way top-down flow, callback props, read-only prop safety, default prop values, and wrapping dynamic layouts with props.children.",
    syllabus: [
      "Passing custom data and callback handlers into child components using props.",
      "Keeping props read-only so parent data never mutates unexpectedly inside a component.",
      "Using default prop values and props.children to build flexible reusable cards."
    ],
    eTitle: "Section Card With Defaults & Children (JSX + Props)",
    eDesc: "Write a TSX component `SectionCard({ title, count, tone = 'slate', children }: { title: string; count: number; tone?: string | null; children?: React.ReactNode })` combining Day 8 (PascalCase JSX component, `className`, single root `<article>`, `{curly brace}` expressions) and Day 9 (destructured default prop `tone = 'slate'`, nullish fallback `tone ?? 'slate'`, dynamic ternary count label, read-only props safety, and `props.children` composition): compute `resolvedTone = tone ?? 'slate'` and `pill = count === 0 ? 'Empty' : `${count} active``, and return `<article className={`card card-${resolvedTone}`}><header><h3>{title}</h3><span className=\"count-pill\">{pill}</span></header><div className=\"card-body\">{children ?? 'Nothing queued'}</div></article>`.",
    eLanguage: "tsx",
    eStarter: lines(
      "function SectionCard({ title, count, tone = 'slate', children }: { title: string; count: number; tone?: string | null; children?: React.ReactNode }) {",
      "  // Resolve tone ?? 'slate', format count pill ('Empty' or `${count} active`), and render <article className={`card card-${resolvedTone}`}> with <header> and <div className=\"card-body\">",
      "  return null;",
      "}"
    ),
    eHint: "const resolvedTone = tone ?? 'slate'; const pill = count === 0 ? 'Empty' : `${count} active`; return (<article className={`card card-${resolvedTone}`}><header><h3>{title}</h3><span className=\"count-pill\">{pill}</span></header><div className=\"card-body\">{children ?? 'Nothing queued'}</div></article>);",
    eTest: lines(
      "if (typeof SectionCard !== 'function') throw new Error('SectionCard not found');",
      "const p1 = Object.freeze({ title: 'Interviews', count: 3, children: 'Stripe on Friday' });",
      "const h1 = render(SectionCard, p1);",
      "if (h1 !== '<article class=\"card card-slate\"><header><h3>Interviews</h3><span class=\"count-pill\">3 active</span></header><div class=\"card-body\">Stripe on Friday</div></article>') throw new Error('Case 1 default tone & frozen props mismatch: ' + h1);",
      "const h2 = render(SectionCard, { title: 'Offers', count: 0 });",
      "if (h2 !== '<article class=\"card card-slate\"><header><h3>Offers</h3><span class=\"count-pill\">Empty</span></header><div class=\"card-body\">Nothing queued</div></article>') throw new Error('Case 2 zero count & omitted children mismatch: ' + h2);",
      "const h3 = render(SectionCard, { title: 'Saved', count: 1, tone: null, children: 'Vercel Frontend' });",
      "if (h3 !== '<article class=\"card card-slate\"><header><h3>Saved</h3><span class=\"count-pill\">1 active</span></header><div class=\"card-body\">Vercel Frontend</div></article>') throw new Error('Case 3 null tone rescue mismatch: ' + h3);",
      "const h4 = render(SectionCard, { title: 'Follow-ups', count: 2, tone: 'amber', children: 'Send thank-you note' });",
      "if (h4 !== '<article class=\"card card-amber\"><header><h3>Follow-ups</h3><span class=\"count-pill\">2 active</span></header><div class=\"card-body\">Send thank-you note</div></article>') throw new Error('Case 4 custom amber tone mismatch: ' + h4);",
      "const e1 = SectionCard({ title: 'Interviews', count: 3, children: 'Stripe on Friday' });",
      "if (!e1 || e1.type !== 'article' || !e1.props || e1.props.className !== 'card card-slate') throw new Error('e1 article element check failed');",
      "const e2 = SectionCard({ title: 'Offers', count: 0 });",
      "if (!e2 || e2.type !== 'article' || !e2.props || e2.props.className !== 'card card-slate') throw new Error('e2 article element check failed');",
      "const e3 = SectionCard({ title: 'Saved', count: 1, tone: null, children: 'Vercel Frontend' });",
      "if (!e3 || e3.type !== 'article' || !e3.props || e3.props.className !== 'card card-slate') throw new Error('e3 article element check failed');",
      "const e4 = SectionCard({ title: 'Follow-ups', count: 2, tone: 'amber', children: 'Send thank-you note' });",
      "if (!e4 || e4.type !== 'article' || !e4.props || e4.props.className !== 'card card-amber') throw new Error('e4 article element check failed');"
    )
  },
  {
    title: "Rendering Lists in React: Mapping Arrays with .map(), Keys, and Unique IDs",
    desc: "Turn arrays of job objects into dynamic React lists using .map(), understand why stable unique key props prevent row mix-ups, wrap multi-element rows in keyed Fragments, and verify unique IDs with Set.",
    syllabus: [
      "Transforming JavaScript arrays into lists of JSX elements with .map().",
      "Assigning each mapped element a stable, unique key prop instead of an array index.",
      "Validating ID uniqueness with Set and rendering clear empty-state fallbacks."
    ],
    eTitle: "Filtered Stage Role List (Props Defaults + Keyed Lists)",
    eDesc: "Write a TSX component `StageRoleList({ jobs, stage, emptyLabel = 'No matching roles' }: { jobs: { id: string; title: string; company: string; stage: string }[]; stage: string; emptyLabel?: string })` combining Day 9 (destructured default prop `emptyLabel = 'No matching roles'` and read-only array prop immutability) and Day 10 (immutable `.filter()`, empty-state fallback, `.map()` into `<li>`, and permanent `key={job.id}`): filter `jobs` matching `job.stage === stage` without mutating `jobs`; if zero roles match, return `<p className=\"empty-list\">{emptyLabel}</p>`; otherwise return `<ul className=\"role-list\">{matching.map((job) => <li key={job.id}>{job.title} ({job.company})</li>)}</ul>`.",
    eLanguage: "tsx",
    eStarter: lines(
      "function StageRoleList({ jobs, stage, emptyLabel = 'No matching roles' }: { jobs: { id: string; title: string; company: string; stage: string }[]; stage: string; emptyLabel?: string }) {",
      "  // Filter jobs by stage without mutating jobs; return <p className=\"empty-list\">{emptyLabel}</p> when empty, else <ul className=\"role-list\"> with <li key={job.id}>{job.title} ({job.company})</li>",
      "  return null;",
      "}"
    ),
    eHint: "const matching = jobs.filter((job) => job.stage === stage); if (matching.length === 0) return <p className=\"empty-list\">{emptyLabel}</p>; return (<ul className=\"role-list\">{matching.map((job) => <li key={job.id}>{job.title} ({job.company})</li>)}</ul>);",
    eTest: lines(
      "if (typeof StageRoleList !== 'function') throw new Error('StageRoleList not found');",
      "const board = Object.freeze([Object.freeze({ id: 'job-101', title: 'Frontend', company: 'Vercel', stage: 'interview' }), Object.freeze({ id: 'job-204', title: 'Designer', company: 'Figma', stage: 'applied' }), Object.freeze({ id: 'job-309', title: 'Backend', company: 'Stripe', stage: 'interview' })]);",
      "const h1 = render(StageRoleList, { jobs: board, stage: 'interview' });",
      "if (h1 !== '<ul class=\"role-list\"><li>Frontend (Vercel)</li><li>Backend (Stripe)</li></ul>' || board.length !== 3) throw new Error('Case 1 filtered interview list mismatch: ' + h1);",
      "const h2 = render(StageRoleList, { jobs: board, stage: 'applied' });",
      "if (h2 !== '<ul class=\"role-list\"><li>Designer (Figma)</li></ul>') throw new Error('Case 2 single applied role mismatch: ' + h2);",
      "const h3 = render(StageRoleList, { jobs: board, stage: 'offer' });",
      "if (h3 !== '<p class=\"empty-list\">No matching roles</p>') throw new Error('Case 3 default emptyLabel mismatch: ' + h3);",
      "const h4 = render(StageRoleList, { jobs: board, stage: 'archived', emptyLabel: 'Archive is empty' });",
      "if (h4 !== '<p class=\"empty-list\">Archive is empty</p>') throw new Error('Case 4 custom emptyLabel mismatch: ' + h4);",
      "const e1 = StageRoleList({ jobs: board, stage: 'interview' });",
      "const kids1 = e1 && e1.props && Array.isArray(e1.props.children) ? e1.props.children : [];",
      "if (!e1 || e1.type !== 'ul' || !e1.props || e1.props.className !== 'role-list' || kids1.length !== 2 || kids1[0]?.key !== 'job-101' || kids1[1]?.key !== 'job-309') throw new Error('e1 must use stable job.id keys job-101 and job-309, not array indices');",
      "const e2 = StageRoleList({ jobs: board, stage: 'applied' });",
      "const kids2 = e2 && e2.props && Array.isArray(e2.props.children) ? e2.props.children : [];",
      "if (!e2 || e2.type !== 'ul' || !e2.props || e2.props.className !== 'role-list' || kids2.length !== 1 || kids2[0]?.key !== 'job-204') throw new Error('e2 must use stable job.id key job-204');",
      "const e3 = StageRoleList({ jobs: board, stage: 'offer' });",
      "if (!e3 || e3.type !== 'p' || !e3.props || e3.props.className !== 'empty-list') throw new Error('e3 default empty state element check failed');",
      "const e4 = StageRoleList({ jobs: board, stage: 'archived', emptyLabel: 'Archive is empty' });",
      "if (!e4 || e4.type !== 'p' || !e4.props || e4.props.className !== 'empty-list') throw new Error('e4 custom empty state element check failed');"
    )
  },
  {
    title: "Conditional Rendering in React: Ternaries, && Short-Circuiting, and Early Returns",
    desc: "Control what JSX appears on screen cleanly: ternary expressions for A/B UI choices, returning null intentionally to hide components, avoiding the falsy 0 bug in && checks, early return guards, and stage lookup objects.",
    syllabus: [
      "Choosing between two UI views cleanly with ternary expressions (? :) and empty-state checks.",
      "Returning null to hide optional badges and preventing && from printing a stray 0 on empty arrays.",
      "Keeping components flat with early return guards and plain object lookups for 3+ stages."
    ],
    eTitle: "Job Status Feed (Days 10–11: Keyed Lists, Unique IDs & Conditional Rendering)",
    eDesc: "Write a TSX component `JobStatusFeed({ jobs, showOfferAlert = false }: { jobs: { id: string | number; title: string; status: string; archived?: boolean }[] | null; showOfferAlert?: boolean })` combining Day 10 (keyed lists with permanent `key={job.id}`, `.filter()`, and `Set` ID uniqueness checks) and Day 11 (early `null` returns, strict boolean `&&` guards avoiding stray `0`, and lookup objects with `??`): (1) if `!Array.isArray(jobs)` return `null`; (2) compute `active = jobs.filter((j) => !j.archived)` and if `active.length === 0` return `<p className=\"empty\">No active jobs yet</p>`; (3) if `active` contains duplicate `job.id` values (checked via `Set`), return `<p className=\"error\">Duplicate job IDs</p>`; (4) map each `job.status` via `{ applied: { label: 'Applied', cls: 'badge-blue' }, interview: { label: 'Interview', cls: 'badge-amber' }, offer: { label: 'Offer!', cls: 'badge-green' } }` with `??` fallback `{ label: 'Saved', cls: 'badge-slate' }`; (5) compute `offerCount = active.filter((j) => j.status === 'offer').length` and return `<section>{showOfferAlert && offerCount > 0 && <p className=\"offer-alert\">{offerCount} offers ready</p>}<ul>{active.map((job) => { const st = styles[job.status] ?? { label: 'Saved', cls: 'badge-slate' }; return <li key={job.id}>{job.title}: <span className={st.cls}>{st.label}</span></li>; })}</ul></section>`.",
    eLanguage: "tsx",
    eStarter: lines(
      "function JobStatusFeed({ jobs, showOfferAlert = false }: { jobs: { id: string | number; title: string; status: string; archived?: boolean }[] | null; showOfferAlert?: boolean }) {",
      "  // 1) Guard !Array.isArray(jobs) -> null; 2) filter !j.archived -> empty <p className=\"empty\">; 3) Set duplicate IDs -> <p className=\"error\">; 4) stage lookup + ?? fallback; 5) guarded offer-alert && + keyed <ul>",
      "  return null;",
      "}"
    ),
    eHint: "if (!Array.isArray(jobs)) return null; const active = jobs.filter((j) => !j.archived); if (active.length === 0) return <p className=\"empty\">No active jobs yet</p>; if (new Set(active.map((j) => j.id)).size !== active.length) return <p className=\"error\">Duplicate job IDs</p>; const styles: Record<string, { label: string; cls: string }> = { applied: { label: 'Applied', cls: 'badge-blue' }, interview: { label: 'Interview', cls: 'badge-amber' }, offer: { label: 'Offer!', cls: 'badge-green' } }; const offerCount = active.filter((j) => j.status === 'offer').length; return (<section>{showOfferAlert && offerCount > 0 && <p className=\"offer-alert\">{offerCount} offers ready</p>}<ul>{active.map((job) => { const st = styles[job.status] ?? { label: 'Saved', cls: 'badge-slate' }; return <li key={job.id}>{job.title}: <span className={st.cls}>{st.label}</span></li>; })}</ul></section>);",
    eTest: lines(
      "if (typeof JobStatusFeed !== 'function') throw new Error('JobStatusFeed not found');",
      "const h1 = render(JobStatusFeed, { jobs: null });",
      "if (h1 !== '') throw new Error('Case 1 null jobs must render empty string, got ' + h1);",
      "const h2 = render(JobStatusFeed, { jobs: [{ id: 'a1', title: 'QA', status: 'applied', archived: true }] });",
      "if (h2 !== '<p class=\"empty\">No active jobs yet</p>') throw new Error('Case 2 all-archived empty state mismatch: ' + h2);",
      "const h3 = render(JobStatusFeed, { jobs: [{ id: 'd1', title: 'A', status: 'applied' }, { id: 'd1', title: 'B', status: 'offer' }] });",
      "if (h3 !== '<p class=\"error\">Duplicate job IDs</p>') throw new Error('Case 3 duplicate ID error mismatch: ' + h3);",
      "const h4 = render(JobStatusFeed, { jobs: [{ id: 'j1', title: 'Frontend', status: 'applied' }, { id: 'j2', title: 'Design', status: 'draft' }], showOfferAlert: true });",
      "if (h4 !== '<section><ul><li>Frontend: <span class=\"badge-blue\">Applied</span></li><li>Design: <span class=\"badge-slate\">Saved</span></li></ul></section>') throw new Error('Case 4 zero-offers no stray 0 + fallback mismatch: ' + h4);",
      "const h5 = render(JobStatusFeed, { jobs: [{ id: 'j1', title: 'Frontend', status: 'offer' }, { id: 'j2', title: 'Backend', status: 'interview' }, { id: 'j3', title: 'Platform', status: 'offer' }, { id: 'j4', title: 'Legacy', status: 'offer', archived: true }], showOfferAlert: true });",
      "if (h5 !== '<section><p class=\"offer-alert\">2 offers ready</p><ul><li>Frontend: <span class=\"badge-green\">Offer!</span></li><li>Backend: <span class=\"badge-amber\">Interview</span></li><li>Platform: <span class=\"badge-green\">Offer!</span></li></ul></section>') throw new Error('Case 5 two offers alert + archived filter mismatch: ' + h5);",
      "const h6 = render(JobStatusFeed, { jobs: [{ id: 101, title: 'SRE', status: 'offer' }] });",
      "if (h6 !== '<section><ul><li>SRE: <span class=\"badge-green\">Offer!</span></li></ul></section>') throw new Error('Case 6 default showOfferAlert=false mismatch: ' + h6);",
      "const e1 = JobStatusFeed({ jobs: null });",
      "if (e1 !== null) throw new Error('Direct call with null jobs must return null explicitly');",
      "const e2 = JobStatusFeed({ jobs: [{ id: 'x1', title: 'Old', status: 'applied', archived: true }] });",
      "if (!e2 || e2.type !== 'p' || e2.props?.className !== 'empty') throw new Error('Direct call with all-archived jobs must return <p className=\"empty\">');",
      "const e3 = JobStatusFeed({ jobs: [{ id: 'dup', title: 'A', status: 'applied' }, { id: 'dup', title: 'B', status: 'interview' }] });",
      "if (!e3 || e3.type !== 'p' || e3.props?.className !== 'error') throw new Error('Direct call with duplicate IDs must return <p className=\"error\">');",
      "const e4 = JobStatusFeed({ jobs: [{ id: 'job-101', title: 'Frontend', status: 'offer' }, { id: 'job-204', title: 'Backend', status: 'interview' }], showOfferAlert: true });",
      "const secKids = Array.isArray(e4?.props?.children) ? e4.props.children : [e4?.props?.children];",
      "const ulEl = secKids.find((c) => c && c.type === 'ul');",
      "const liKids = Array.isArray(ulEl?.props?.children) ? ulEl.props.children : [];",
      "if (!e4 || e4.type !== 'section' || liKids.length !== 2 || liKids[0]?.key !== 'job-101' || liKids[1]?.key !== 'job-204') throw new Error('Direct call must use stable key={job.id} (job-101, job-204), not array index');"
    )
  },
  {
    title: "Component State with useState: Making the PinIT Job Tracker Remember Changes",
    desc: "Make React components remember user interactions cleanly with useState: why normal local variables reset, functional updates (prev => ...), toggling flags and active tabs, updating object and array state immutably, and lazy state initializers.",
    syllabus: [
      "Tracking persistent component memory with const [value, setValue] = useState(initialValue).",
      "Updating values safely from previous state (prev => ...) without overwriting adjacent updates.",
      "Copying objects and arrays immutably ({ ...obj }, [...arr]) and passing lazy initializer callbacks."
    ],
    eTitle: "Step Tracker State (Days 11–12: Stage Guards, Lazy Init & Immutable State Updaters)",
    eLanguage: "javascript",
    eDesc: "Write `stepTrackerState(state, action, initFactory)` combining Day 11 (lookup tables with `??` fallback and strict boolean `showAlert = savedCount > 0`) and Day 12 (lazy initialization, `Object.is` bailouts, 0-floor counters, and immutable object/array spread updates): (1) compute `base = state === null ? initFactory() : state` (never call `initFactory` when `state !== null`); (2) handle `action.type`: `'ROUND_PLUS'` increments `rounds` by 1 (`changed = true`); `'ROUND_MINUS'` computes `nextRounds = Math.max(0, base.rounds - 1)` with `changed = !Object.is(base.rounds, nextRounds)`, returning `base` unchanged when already `0`; `'SET_TAB'` sets `activeTab: action.tab` only when `changed = !Object.is(base.activeTab, action.tab)`, else returns `base`; `'TOGGLE_SAVE'` immutably updates `jobs` via `.map` and `{ ...j, saved: !j.saved }` if `action.id` exists (`changed = true`), else returns `base` (`changed = false`); any unknown action keeps `base` with `changed = state === null`; (3) derive `badge = ({ all: 'All Roles', applied: 'Applied', interview: 'Interview', offer: 'Offer!' }[nextState.activeTab] ?? 'Custom')`, `savedCount = nextState.jobs.filter((j) => j.saved).length`, and `showAlert = savedCount > 0`, returning `{ nextState, changed, badge, savedCount, showAlert }`.",
    eStarter: lines(
      "function stepTrackerState(state, action, initFactory) {",
      "  // 1) Lazy init when state === null; 2) handle ROUND_PLUS, ROUND_MINUS (0-floor Object.is bailout), SET_TAB (Object.is bailout), TOGGLE_SAVE (immutable .map spread), unknown; 3) derive badge, savedCount, showAlert",
      "  return null;",
      "}"
    ),
    eHint: "const base = state === null ? initFactory() : state; let nextState = base; let changed = false; if (action.type === 'ROUND_PLUS') { nextState = { ...base, rounds: base.rounds + 1 }; changed = true; } else if (action.type === 'ROUND_MINUS') { const nextRounds = Math.max(0, base.rounds - 1); changed = !Object.is(base.rounds, nextRounds); nextState = changed ? { ...base, rounds: nextRounds } : base; } else if (action.type === 'SET_TAB') { changed = !Object.is(base.activeTab, action.tab); nextState = changed ? { ...base, activeTab: action.tab } : base; } else if (action.type === 'TOGGLE_SAVE') { if (base.jobs.some((j) => j.id === action.id)) { nextState = { ...base, jobs: base.jobs.map((j) => (j.id === action.id ? { ...j, saved: !j.saved } : j)) }; changed = true; } } else { changed = state === null; } const labels = { all: 'All Roles', applied: 'Applied', interview: 'Interview', offer: 'Offer!' }; const badge = labels[nextState.activeTab] ?? 'Custom'; const savedCount = nextState.jobs.filter((j) => j.saved).length; const showAlert = savedCount > 0; return { nextState, changed, badge, savedCount, showAlert };",
    eTest: lines(
      "if (typeof stepTrackerState !== 'function') throw new Error('stepTrackerState not found');",
      "let initCalls = 0;",
      "const makeInit = () => { initCalls++; return { rounds: 0, activeTab: 'all', jobs: [{ id: 1, title: 'Frontend', saved: false }, { id: 2, title: 'Backend', saved: false }] }; };",
      "const r1 = stepTrackerState(null, { type: 'INIT' }, makeInit);",
      "if (initCalls !== 1 || !r1 || r1.changed !== true || r1.badge !== 'All Roles' || r1.savedCount !== 0 || r1.showAlert !== false) throw new Error('Case 1 lazy init failed');",
      "const s0 = r1.nextState;",
      "const r2 = stepTrackerState(s0, { type: 'ROUND_PLUS' }, makeInit);",
      "if (initCalls !== 1 || r2.nextState === s0 || r2.nextState.rounds !== 1 || s0.rounds !== 0 || r2.changed !== true) throw new Error('Case 2 ROUND_PLUS and lazy init skip failed');",
      "const r3 = stepTrackerState({ ...s0, rounds: 2 }, { type: 'ROUND_MINUS' }, makeInit);",
      "if (r3.nextState.rounds !== 1 || r3.changed !== true) throw new Error('Case 3 ROUND_MINUS decrement failed');",
      "const r4 = stepTrackerState(s0, { type: 'ROUND_MINUS' }, makeInit);",
      "if (r4.nextState !== s0 || r4.nextState.rounds !== 0 || r4.changed !== false) throw new Error('Case 4 ROUND_MINUS 0-floor Object.is bailout failed');",
      "const r5 = stepTrackerState(s0, { type: 'SET_TAB', tab: 'offer' }, makeInit);",
      "if (r5.nextState === s0 || r5.nextState.activeTab !== 'offer' || r5.badge !== 'Offer!' || r5.changed !== true) throw new Error('Case 5 SET_TAB to offer failed');",
      "const r6 = stepTrackerState(r5.nextState, { type: 'SET_TAB', tab: 'offer' }, makeInit);",
      "if (r6.nextState !== r5.nextState || r6.changed !== false || r6.badge !== 'Offer!') throw new Error('Case 6 SET_TAB same-tab bailout failed');",
      "const r7 = stepTrackerState(s0, { type: 'SET_TAB', tab: 'archived' }, makeInit);",
      "if (r7.badge !== 'Custom' || r7.changed !== true) throw new Error('Case 7 SET_TAB unknown tab Custom fallback failed');",
      "const r8 = stepTrackerState(s0, { type: 'TOGGLE_SAVE', id: 1 }, makeInit);",
      "if (r8.nextState === s0 || r8.nextState.jobs === s0.jobs || r8.nextState.jobs[0] === s0.jobs[0] || r8.nextState.jobs[0].saved !== true || s0.jobs[0].saved !== false || r8.savedCount !== 1 || r8.showAlert !== true || r8.changed !== true) throw new Error('Case 8 immutable TOGGLE_SAVE failed');",
      "const r9 = stepTrackerState(r8.nextState, { type: 'TOGGLE_SAVE', id: 1 }, makeInit);",
      "if (r9.nextState.jobs[0].saved !== false || r9.savedCount !== 0 || r9.showAlert !== false || r9.changed !== true) throw new Error('Case 9 TOGGLE_SAVE unsave failed');",
      "const r10 = stepTrackerState(s0, { type: 'TOGGLE_SAVE', id: 999 }, makeInit);",
      "if (r10.nextState !== s0 || r10.changed !== false) throw new Error('Case 10 TOGGLE_SAVE missing ID bailout failed');",
      "const r11 = stepTrackerState(s0, { type: 'UNKNOWN' }, makeInit);",
      "if (r11.nextState !== s0 || r11.changed !== false || initCalls !== 1) throw new Error('Case 11 unknown action failed');"
    )
  },
  {
    title: "Handling User Events in React: Clicks, Passing Arguments, Keyboard Keys & Bubbling",
    desc: "Connect clicks, keyboard shortcuts, and event handlers to your PinIT Job Tracker: camelCase event props (onClick, onKeyDown), passing function references without calling them during render, passing item IDs with arrow wrappers, checking event.key cleanly, stopping event bubbling with stopPropagation(), and wiring click handlers to immutable useState updates.",
    syllabus: [
      "React event props & references: camelCase onClick handlers, passing functions vs calling them immediately during render, and passing arguments safely.",
      "Keyboard shortcuts & accessible controls: checking event.key for Enter/Escape, choosing native <button> elements, and using e.preventDefault().",
      "Event bubbling & state updates: isolating inner card button clicks with e.stopPropagation() and returning fresh immutable objects on click."
    ],
    eTitle: "Route Job Card Event (Days 12–13: Immutable State, Keyboard Keys & Event Bubbling)",
    eLanguage: "javascript",
    eDesc: "Write `routeJobCardEvent(state, event)` combining Day 12 (immutable object spread updates preserving sibling fields) and Day 13 (strict `event.key` checks, `stopBubble` propagation guards, and safe callbacks): (1) when `event.type === 'keydown'`: if `event.key === 'Enter'` return `{ nextState: { ...state, lastAction: 'submit:' + state.search }, bubbled: false, opened: false }`; if `event.key === 'Escape'` return `{ nextState: { ...state, search: '', lastAction: 'cleared' }, bubbled: false, opened: false }`; for any other key (`'enter'`, `' '`, `'a'`), keep the exact `state` reference `{ nextState: state, bubbled: false, opened: false }`; (2) when `event.type === 'like-click'`: compute immutable `nextPost = { ...state.post, liked: !state.post.liked, likes: state.post.liked ? state.post.likes - 1 : state.post.likes + 1 }`; set `bubbled = !Boolean(event.stopBubble)`; if `bubbled && typeof event.onOpen === 'function'`, call `event.onOpen(event.jobId)` and set `opened = true` (else `false`); return `{ nextState: { ...state, post: nextPost, selectedId: bubbled ? event.jobId : state.selectedId, lastAction: 'liked' }, bubbled, opened }`; (3) for any other `event.type`, return `{ nextState: state, bubbled: false, opened: false }`.",
    eStarter: lines(
      "function routeJobCardEvent(state, event) {",
      "  // 1) 'keydown': strict 'Enter' / 'Escape' vs unchanged state ref; 2) 'like-click': immutable post toggle + stopBubble guard + onOpen callback; 3) fallback unchanged state",
      "  return null;",
      "}"
    ),
    eHint: "if (event.type === 'keydown') { if (event.key === 'Enter') return { nextState: { ...state, lastAction: 'submit:' + state.search }, bubbled: false, opened: false }; if (event.key === 'Escape') return { nextState: { ...state, search: '', lastAction: 'cleared' }, bubbled: false, opened: false }; return { nextState: state, bubbled: false, opened: false }; } if (event.type === 'like-click') { const nextPost = { ...state.post, liked: !state.post.liked, likes: state.post.liked ? state.post.likes - 1 : state.post.likes + 1 }; const bubbled = !Boolean(event.stopBubble); let opened = false; if (bubbled && typeof event.onOpen === 'function') { event.onOpen(event.jobId); opened = true; } return { nextState: { ...state, post: nextPost, selectedId: bubbled ? event.jobId : state.selectedId, lastAction: 'liked' }, bubbled, opened }; } return { nextState: state, bubbled: false, opened: false };",
    eTest: lines(
      "if (typeof routeJobCardEvent !== 'function') throw new Error('routeJobCardEvent not found');",
      "const s0 = { search: 'react', selectedId: null, lastAction: 'idle', post: { id: 1, title: 'Frontend Tips', liked: false, likes: 5 } };",
      "const r1 = routeJobCardEvent(s0, { type: 'keydown', key: 'Enter' });",
      "if (!r1 || r1.nextState === s0 || r1.nextState.lastAction !== 'submit:react' || r1.nextState.search !== 'react' || r1.nextState.post !== s0.post || r1.bubbled !== false || r1.opened !== false) throw new Error('Case 1 Enter keydown failed');",
      "const r2 = routeJobCardEvent(s0, { type: 'keydown', key: 'enter' });",
      "const r2b = routeJobCardEvent(s0, { type: 'keydown', key: ' ' });",
      "if (r2.nextState !== s0 || r2b.nextState !== s0 || r2.bubbled !== false || r2.opened !== false) throw new Error('Case 2 non-Enter key should keep exact state reference');",
      "const r3 = routeJobCardEvent(s0, { type: 'keydown', key: 'Escape' });",
      "if (r3.nextState === s0 || r3.nextState.search !== '' || r3.nextState.lastAction !== 'cleared' || s0.search !== 'react' || r3.bubbled !== false || r3.opened !== false) throw new Error('Case 3 Escape keydown failed');",
      "let openedIds = [];",
      "const r4 = routeJobCardEvent(s0, { type: 'like-click', jobId: 42, stopBubble: true, onOpen: (id) => openedIds.push(id) });",
      "if (openedIds.length !== 0 || r4.bubbled !== false || r4.opened !== false || r4.nextState === s0 || r4.nextState.post === s0.post || r4.nextState.post.liked !== true || r4.nextState.post.likes !== 6 || r4.nextState.post.title !== 'Frontend Tips' || s0.post.liked !== false || s0.post.likes !== 5 || r4.nextState.selectedId !== null || r4.nextState.lastAction !== 'liked') throw new Error('Case 4 stopBubble like-click failed');",
      "const r5 = routeJobCardEvent(r4.nextState, { type: 'like-click', jobId: 42, stopBubble: false, onOpen: (id) => openedIds.push(id) });",
      "if (openedIds.length !== 1 || openedIds[0] !== 42 || r5.bubbled !== true || r5.opened !== true || r5.nextState.post.liked !== false || r5.nextState.post.likes !== 5 || r5.nextState.selectedId !== 42 || r5.nextState.lastAction !== 'liked') throw new Error('Case 5 bubbled unlike + onOpen failed');",
      "const r6 = routeJobCardEvent(s0, { type: 'like-click', jobId: 77, stopBubble: false, onOpen: 'not-a-fn' });",
      "if (r6.bubbled !== true || r6.opened !== false || r6.nextState.selectedId !== 77 || r6.nextState.post.liked !== true) throw new Error('Case 6 non-function onOpen guard failed');",
      "const r7 = routeJobCardEvent(s0, { type: 'hover' });",
      "if (r7.nextState !== s0 || r7.bubbled !== false || r7.opened !== false) throw new Error('Case 7 unknown event type should return unchanged state');"
    )
  },
  {
    title: "React Forms & Controlled Inputs: Building and Validating the PinIT Add-Job Form",
    desc: "Build interactive controlled forms for your PinIT Job Tracker: binding input value and onChange to useState, managing multi-field form objects immutably with computed property names, wiring checkboxes/select dropdowns/textareas, handling onSubmit with e.preventDefault() and form resets, and validating required fields cleanly.",
    syllabus: [
      "Controlled inputs & multi-field state: syncing input value with useState, reading e.target.value, and updating form fields immutably via { ...form, [name]: value }.",
      "All common form controls: handling checkboxes with checked and e.target.checked alongside select dropdowns and textareas.",
      "Submission & validation: stopping page reloads with e.preventDefault() inside onSubmit, resetting state cleanly, and returning user-friendly validation errors."
    ],
    eTitle: "Process Job Form Event (Days 13–14: Events, Controlled Controls, preventDefault & Validation)",
    eLanguage: "javascript",
    eDesc: "Write `processJobFormEvent(form, event, emptyForm)` combining Day 13 (strict `'Escape'` keyboard handling and event guards) and Day 14 (controlled text/checkbox `change` updates via `[name]`, `preventDefault()`, form reset, and trimmed validation): (1) when `event.type === 'change'`: set `nextVal = event.target.type === 'checkbox' ? event.target.checked : event.target.value` and return `{ status: 'UPDATED', nextForm: { ...form, [event.target.name]: nextVal }, errors: [], saved: null, prevented: false }`; (2) when `event.type === 'keydown'`: if `event.key === 'Escape'` return `{ status: 'CLEARED', nextForm: { ...emptyForm }, errors: [], saved: null, prevented: false }`, else return `{ status: 'IGNORED', nextForm: form, errors: [], saved: null, prevented: false }`; (3) when `event.type === 'submit'`: call `event.preventDefault()` if it is a function (`prevented = true`, else `false`), collect `errors = []` adding `'Title is required'` if `!form.title || !form.title.trim()` and `'Company is required'` if `!form.company || !form.company.trim()`; if `errors.length > 0` return `{ status: 'INVALID', nextForm: form, errors, saved: null, prevented }`, else return `{ status: 'SAVED', nextForm: { ...emptyForm }, errors: [], saved: { ...form, title: form.title.trim(), company: form.company.trim() }, prevented }`; (4) for any other `event.type`, return `{ status: 'IGNORED', nextForm: form, errors: [], saved: null, prevented: false }`.",
    eStarter: lines(
      "function processJobFormEvent(form, event, emptyForm) {",
      "  // 1) 'change' -> UPDATED; 2) 'keydown' ('Escape' -> CLEARED else IGNORED); 3) 'submit' (preventDefault + validate -> INVALID or SAVED); 4) fallback IGNORED",
      "  return null;",
      "}"
    ),
    eHint: "if (event.type === 'change') { const nextVal = event.target.type === 'checkbox' ? event.target.checked : event.target.value; return { status: 'UPDATED', nextForm: { ...form, [event.target.name]: nextVal }, errors: [], saved: null, prevented: false }; } if (event.type === 'keydown') { if (event.key === 'Escape') return { status: 'CLEARED', nextForm: { ...emptyForm }, errors: [], saved: null, prevented: false }; return { status: 'IGNORED', nextForm: form, errors: [], saved: null, prevented: false }; } if (event.type === 'submit') { let prevented = false; if (typeof event.preventDefault === 'function') { event.preventDefault(); prevented = true; } const errors = []; if (!form.title || !form.title.trim()) errors.push('Title is required'); if (!form.company || !form.company.trim()) errors.push('Company is required'); if (errors.length > 0) return { status: 'INVALID', nextForm: form, errors, saved: null, prevented }; return { status: 'SAVED', nextForm: { ...emptyForm }, errors: [], saved: { ...form, title: form.title.trim(), company: form.company.trim() }, prevented }; } return { status: 'IGNORED', nextForm: form, errors: [], saved: null, prevented: false };",
    eTest: lines(
      "if (typeof processJobFormEvent !== 'function') throw new Error('processJobFormEvent not found');",
      "const empty = { title: '', company: '', remote: false };",
      "const f0 = { title: '', company: 'TCS', remote: false };",
      "const r1 = processJobFormEvent(f0, { type: 'change', target: { name: 'title', type: 'text', value: 'Frontend' } }, empty);",
      "if (!r1 || r1.status !== 'UPDATED' || r1.nextForm === f0 || r1.nextForm.title !== 'Frontend' || r1.nextForm.company !== 'TCS' || f0.title !== '' || r1.errors.length !== 0 || r1.saved !== null || r1.prevented !== false) throw new Error('Case 1 text input change failed');",
      "const r2 = processJobFormEvent(r1.nextForm, { type: 'change', target: { name: 'remote', type: 'checkbox', checked: true, value: 'on' } }, empty);",
      "if (r2.status !== 'UPDATED' || r2.nextForm === r1.nextForm || r2.nextForm.remote !== true || typeof r2.nextForm.remote !== 'boolean' || r1.nextForm.remote !== false) throw new Error('Case 2 checkbox checked boolean failed');",
      "const r3 = processJobFormEvent(r2.nextForm, { type: 'keydown', key: 'Escape' }, empty);",
      "if (r3.status !== 'CLEARED' || r3.nextForm === empty || r3.nextForm.title !== '' || r3.nextForm.company !== '' || r3.nextForm.remote !== false || r3.prevented !== false) throw new Error('Case 3 Escape key clear failed');",
      "const r4 = processJobFormEvent(r2.nextForm, { type: 'keydown', key: 'Enter' }, empty);",
      "const r4b = processJobFormEvent(r2.nextForm, { type: 'keydown', key: 'escape' }, empty);",
      "if (r4.status !== 'IGNORED' || r4.nextForm !== r2.nextForm || r4b.status !== 'IGNORED' || r4b.nextForm !== r2.nextForm || r4.prevented !== false) throw new Error('Case 4 non-Escape keydown should be IGNORED');",
      "let preventCalls = 0;",
      "const badForm = { title: '   ', company: '', remote: true };",
      "const r5 = processJobFormEvent(badForm, { type: 'submit', preventDefault: () => { preventCalls++; } }, empty);",
      "if (preventCalls !== 1 || r5.prevented !== true || r5.status !== 'INVALID' || r5.errors.length !== 2 || r5.errors[0] !== 'Title is required' || r5.errors[1] !== 'Company is required' || r5.nextForm !== badForm || r5.saved !== null) throw new Error('Case 5 invalid whitespace submit failed');",
      "const partialBad = { title: 'Dev', company: '  ', remote: false };",
      "const r6 = processJobFormEvent(partialBad, { type: 'submit', preventDefault: () => { preventCalls++; } }, empty);",
      "if (preventCalls !== 2 || r6.prevented !== true || r6.status !== 'INVALID' || r6.errors.length !== 1 || r6.errors[0] !== 'Company is required' || r6.nextForm !== partialBad) throw new Error('Case 6 partial invalid submit failed');",
      "const validForm = { title: '  Dev  ', company: ' TCS ', remote: true };",
      "const r7 = processJobFormEvent(validForm, { type: 'submit', preventDefault: () => { preventCalls++; } }, empty);",
      "if (preventCalls !== 3 || r7.prevented !== true || r7.status !== 'SAVED' || r7.errors.length !== 0 || !r7.saved || r7.saved === validForm || r7.saved.title !== 'Dev' || r7.saved.company !== 'TCS' || r7.saved.remote !== true || r7.nextForm === empty || r7.nextForm.title !== '' || r7.nextForm.company !== '') throw new Error('Case 7 valid submit trim + reset failed');",
      "const r8 = processJobFormEvent(validForm, { type: 'submit', preventDefault: 'noop' }, empty);",
      "if (r8.prevented !== false || r8.status !== 'SAVED' || r8.saved.title !== 'Dev') throw new Error('Case 8 missing preventDefault function guard failed');",
      "const r9 = processJobFormEvent(f0, { type: 'blur' }, empty);",
      "if (r9.status !== 'IGNORED' || r9.nextForm !== f0 || r9.errors.length !== 0 || r9.saved !== null || r9.prevented !== false) throw new Error('Case 9 unknown event type failed');"
    )
  },

  // ── WEEK 3: Real-app skills ────────────────────────────────────────────────
  {
    title: "Lifting State Up & Shared State: Connecting Sibling Components in the PinIT Job Tracker",
    desc: "Share and update live state cleanly across sibling components in your PinIT Job Tracker: lifting shared jobs state to the closest common parent, flowing data down via props and actions up via callbacks, removing items immutably with removeJob(jobs, id), updating one matching record safely with changeJobStatus(jobs, id, status), and avoiding prop drilling with children composition and derived values.",
    syllabus: [
      "Lifting state up: keeping one single source of truth in the closest common parent so AddJobForm and JobList stay synced.",
      "Callback props & immutable array updates: passing onDelete and onStatusChange handlers to power removeJob and changeJobStatus.",
      "Clean component boundaries: keeping UI-only state local, computing derived counts during render, and avoiding prop drilling with children."
    ],
    eTitle: "Apply Shared Board Action (Days 14–15: Form Validation, Lifted State CRUD & Derived Summary)",
    eLanguage: 'javascript',
    eDesc: "Write `applySharedBoardAction(jobs, action)` combining Day 14 (trimmed form validation) and Day 15 (immutable lifted-state CRUD and derived summary). Define `derive(list)` returning `{ total: list.length, offers: list.filter((j) => j.status === 'offer').length, remoteCount: list.filter((j) => j.remote === true).length }`. Handle actions: (1) `'ADD'`: trim-validate `action.draft?.title` (`'Title is required'`) and `action.draft?.company` (`'Company is required'`); if invalid return `{ ok: false, errors, nextJobs: jobs, summary: derive(jobs) }`; if valid create `{ id: action.id, title: d.title.trim(), company: d.company.trim(), status: d.status ?? 'applied', remote: Boolean(d.remote) }`, set `nextJobs = [...jobs, created]`, and return `{ ok: true, errors: [], nextJobs, summary: derive(nextJobs) }`; (2) `'STATUS'`: map `jobs` immutably setting `{ ...j, status: action.status }` for `j.id === action.id` and return `{ ok: true, errors: [], nextJobs, summary: derive(nextJobs) }`; (3) `'DELETE'`: filter out `j.id === action.id` and return `{ ok: true, errors: [], nextJobs, summary: derive(nextJobs) }`; (4) unknown action: return `{ ok: false, errors: ['Unknown action'], nextJobs: jobs, summary: derive(jobs) }`.",
    eStarter: lines(
      "function applySharedBoardAction(jobs, action) {",
      "  // Handle 'ADD' (trim-validate title/company), 'STATUS' (.map + spread), 'DELETE' (.filter), or unknown action, plus derived summary",
      "  return null;",
      "}"
    ),
    eHint: "const derive = (list) => ({ total: list.length, offers: list.filter((j) => j.status === 'offer').length, remoteCount: list.filter((j) => j.remote === true).length }); if (action && action.type === 'ADD') { const d = action.draft || {}; const errors = []; if (!d.title || !String(d.title).trim()) errors.push('Title is required'); if (!d.company || !String(d.company).trim()) errors.push('Company is required'); if (errors.length > 0) return { ok: false, errors, nextJobs: jobs, summary: derive(jobs) }; const created = { id: action.id, title: d.title.trim(), company: d.company.trim(), status: d.status ?? 'applied', remote: Boolean(d.remote) }; const nextJobs = [...jobs, created]; return { ok: true, errors: [], nextJobs, summary: derive(nextJobs) }; } if (action && action.type === 'STATUS') { const nextJobs = jobs.map((j) => (j.id === action.id ? { ...j, status: action.status } : j)); return { ok: true, errors: [], nextJobs, summary: derive(nextJobs) }; } if (action && action.type === 'DELETE') { const nextJobs = jobs.filter((j) => j.id !== action.id); return { ok: true, errors: [], nextJobs, summary: derive(nextJobs) }; } return { ok: false, errors: ['Unknown action'], nextJobs: jobs, summary: derive(jobs) };",
    eTest: lines(
      "if (typeof applySharedBoardAction !== 'function') throw new Error('applySharedBoardAction not found');",
      "const initial = [{ id: 1, title: 'Frontend', company: 'Vercel', status: 'applied', remote: false }];",
      "const badAdd = applySharedBoardAction(initial, { type: 'ADD', id: 2, draft: { title: '   ', company: '', remote: true } });",
      "if (!badAdd || badAdd.ok !== false || badAdd.errors.length !== 2 || badAdd.errors[0] !== 'Title is required' || badAdd.errors[1] !== 'Company is required' || badAdd.nextJobs !== initial || badAdd.summary.total !== 1 || badAdd.summary.offers !== 0 || badAdd.summary.remoteCount !== 0) throw new Error('Case 1 invalid ADD failed');",
      "const partialAdd = applySharedBoardAction(initial, { type: 'ADD', id: 2, draft: { title: 'Backend', company: '  ' } });",
      "if (!partialAdd || partialAdd.ok !== false || partialAdd.errors.length !== 1 || partialAdd.errors[0] !== 'Company is required' || partialAdd.nextJobs !== initial) throw new Error('Case 2 partial invalid ADD failed');",
      "const added = applySharedBoardAction(initial, { type: 'ADD', id: 2, draft: { title: '  Backend  ', company: ' Stripe ', remote: 1 } });",
      "if (!added || added.ok !== true || added.errors.length !== 0 || added.nextJobs === initial || initial.length !== 1 || added.nextJobs.length !== 2 || added.nextJobs[1].id !== 2 || added.nextJobs[1].title !== 'Backend' || added.nextJobs[1].company !== 'Stripe' || added.nextJobs[1].status !== 'applied' || added.nextJobs[1].remote !== true || added.summary.total !== 2 || added.summary.offers !== 0 || added.summary.remoteCount !== 1) throw new Error('Case 3 valid ADD failed');",
      "const promoted = applySharedBoardAction(added.nextJobs, { type: 'STATUS', id: 2, status: 'offer' });",
      "if (!promoted || promoted.ok !== true || promoted.errors.length !== 0 || promoted.nextJobs === added.nextJobs || promoted.nextJobs[1] === added.nextJobs[1] || added.nextJobs[1].status !== 'applied' || promoted.nextJobs[1].status !== 'offer' || promoted.nextJobs[1].title !== 'Backend' || promoted.nextJobs[1].company !== 'Stripe' || promoted.nextJobs[0] !== added.nextJobs[0] || promoted.summary.total !== 2 || promoted.summary.offers !== 1 || promoted.summary.remoteCount !== 1) throw new Error('Case 4 STATUS promote failed');",
      "const deleted = applySharedBoardAction(promoted.nextJobs, { type: 'DELETE', id: 1 });",
      "if (!deleted || deleted.ok !== true || deleted.errors.length !== 0 || deleted.nextJobs === promoted.nextJobs || deleted.nextJobs.length !== 1 || deleted.nextJobs[0].id !== 2 || deleted.nextJobs[0].status !== 'offer' || deleted.summary.total !== 1 || deleted.summary.offers !== 1 || deleted.summary.remoteCount !== 1) throw new Error('Case 5 DELETE failed');",
      "const emptyDel = applySharedBoardAction([], { type: 'DELETE', id: 99 });",
      "if (!emptyDel || emptyDel.ok !== true || !Array.isArray(emptyDel.nextJobs) || emptyDel.nextJobs.length !== 0 || emptyDel.summary.total !== 0 || emptyDel.summary.offers !== 0 || emptyDel.summary.remoteCount !== 0) throw new Error('Case 6 empty DELETE failed');",
      "const unk = applySharedBoardAction(initial, { type: 'RESET' });",
      "if (!unk || unk.ok !== false || unk.errors.length !== 1 || unk.errors[0] !== 'Unknown action' || unk.nextJobs !== initial || unk.summary.total !== 1) throw new Error('Case 7 unknown action failed');"
    )
  },
  {
    title: "Side Effects with useEffect: Running Code After Render, Dependency Arrays & Cleanup",
    desc: "Synchronize React components with the outside browser world cleanly using useEffect: separating pure JSX renders from side effects like document.title and timers, mastering all three dependency array modes (omitted, [], and [dep]), returning cleanup functions to stop intervals and listeners without leaks, avoiding infinite effect loops and unnecessary effects, and formatting live timer displays.",
    syllabus: [
      "Pure renders vs side effects: why useEffect runs after React updates the screen and how to sync document.title safely.",
      "Dependency arrays & cleanup: choosing between no array, [], and [search] (shouldReload), plus returning clearInterval/removeEventListener teardown functions.",
      "Healthy effect habits: preventing infinite render loops, computing derived values during render instead of in effects, and building a PinIT Interview Prep Timer."
    ],
    eTitle: "Sync Job Board & Timer Effect (Days 15–16: Lifted State + useEffect)",
    eLanguage: 'javascript',
    eDesc: "Write `syncJobBoardEffect(jobs, action, prevSearch, search, elapsedSeconds)` combining Day 15 (immutable job list updates and derived offer counts) and Day 16 (dependency change detection, cleanup signal, and `MM:SS` timer formatting). Apply `action` immutably: `{ type: 'remove', id }` filters out `id`; `{ type: 'status', id, status }` maps `{ ...j, status }`; `{ type: 'noop' }` returns `[...jobs]`. Derive `offerCount` (`status === 'offer'`), `shouldResync = prevSearch !== search`, `cleanupNeeded = shouldResync`, format `elapsedSeconds` into `'MM:SS'` (`timer`), build `docTitle = `PinIT (${nextJobs.length} jobs, ${offerCount} offers) - ${timer}``, and return `{ nextJobs, offerCount, shouldResync, cleanupNeeded, timer, docTitle }`.",
    eStarter: lines(
      "function syncJobBoardEffect(jobs, action, prevSearch, search, elapsedSeconds) {",
      "  // Apply action ('remove' / 'status' / 'noop') immutably, derive offerCount, check prevSearch !== search, format MM:SS timer, and build docTitle",
      "  return null;",
      "}"
    ),
    eHint: "let nextJobs; if (action && action.type === 'remove') { nextJobs = jobs.filter((j) => j.id !== action.id); } else if (action && action.type === 'status') { nextJobs = jobs.map((j) => (j.id === action.id ? { ...j, status: action.status } : j)); } else { nextJobs = [...jobs]; } const offerCount = nextJobs.filter((j) => j.status === 'offer').length; const shouldResync = prevSearch !== search; const cleanupNeeded = shouldResync; const m = Math.floor(elapsedSeconds / 60); const s = elapsedSeconds % 60; const timer = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); const docTitle = `PinIT (${nextJobs.length} jobs, ${offerCount} offers) - ${timer}`; return { nextJobs, offerCount, shouldResync, cleanupNeeded, timer, docTitle };",
    eTest: lines(
      "if (typeof syncJobBoardEffect !== 'function') throw new Error('syncJobBoardEffect not found');",
      "const jobs0 = [{ id: 1, title: 'Frontend', status: 'applied' }, { id: 2, title: 'Backend', status: 'applied' }, { id: 3, title: 'QA', status: 'offer' }];",
      "const r1 = syncJobBoardEffect(jobs0, { type: 'remove', id: 1 }, 'dev', 'devops', 75);",
      "if (!r1 || r1.nextJobs === jobs0 || jobs0.length !== 3 || r1.nextJobs.length !== 2 || r1.nextJobs[0].id !== 2 || r1.nextJobs[1].id !== 3 || r1.offerCount !== 1 || r1.shouldResync !== true || r1.cleanupNeeded !== true || r1.timer !== '01:15' || r1.docTitle !== 'PinIT (2 jobs, 1 offers) - 01:15') throw new Error('Case 1 remove + resync + 75s failed');",
      "const r2 = syncJobBoardEffect(jobs0, { type: 'status', id: 2, status: 'offer' }, 'vue', 'dev', 605);",
      "if (!r2 || r2.nextJobs === jobs0 || r2.nextJobs[1] === jobs0[1] || jobs0[1].status !== 'applied' || r2.nextJobs[1].title !== 'Backend' || r2.nextJobs[1].status !== 'offer' || r2.nextJobs[0] !== jobs0[0] || r2.offerCount !== 2 || r2.shouldResync !== true || r2.cleanupNeeded !== true || r2.timer !== '10:05' || r2.docTitle !== 'PinIT (3 jobs, 2 offers) - 10:05') throw new Error('Case 2 status + same-length swap + 605s failed');",
      "const r3 = syncJobBoardEffect(jobs0, { type: 'noop' }, 'dev', 'dev', 60);",
      "if (!r3 || r3.nextJobs === jobs0 || r3.nextJobs.length !== 3 || r3.offerCount !== 1 || r3.shouldResync !== false || r3.cleanupNeeded !== false || r3.timer !== '01:00' || r3.docTitle !== 'PinIT (3 jobs, 1 offers) - 01:00') throw new Error('Case 3 unchanged search + 60s failed');",
      "const r4 = syncJobBoardEffect(jobs0, { type: 'remove', id: 99 }, 'react', '', 5);",
      "if (!r4 || r4.nextJobs === jobs0 || r4.nextJobs.length !== 3 || r4.offerCount !== 1 || r4.shouldResync !== true || r4.cleanupNeeded !== true || r4.timer !== '00:05' || r4.docTitle !== 'PinIT (3 jobs, 1 offers) - 00:05') throw new Error('Case 4 cleared search + 5s failed');",
      "const r5 = syncJobBoardEffect([], { type: 'noop' }, '', '', 0);",
      "if (!r5 || !Array.isArray(r5.nextJobs) || r5.nextJobs.length !== 0 || r5.offerCount !== 0 || r5.shouldResync !== false || r5.cleanupNeeded !== false || r5.timer !== '00:00' || r5.docTitle !== 'PinIT (0 jobs, 0 offers) - 00:00') throw new Error('Case 5 empty unchanged + 0s failed');"
    )
  },
  {
    title: "Fetching Data in React with useEffect: Loading, Error & Success States",
    desc: "Load live job listings cleanly in React using fetch and useEffect: placing async functions inside useEffect instead of making the effect callback async, checking res.ok and reading JSON envelopes safely via parseJobsResponse(json), rendering clear loading/error/success views with RequestView, cancelling stale search responses with a cleanup flag, and wiring a retry button.",
    syllabus: [
      "Async fetch inside useEffect: calling an inner async helper on mount and validating HTTP responses with res.ok and parseJobsResponse(json).",
      "Three-state UI feedback: rendering distinct loading, error, and success views cleanly with TSX RequestView({ status }).",
      "Stale response protection & retries: ignoring out-of-order search replies using a cleanup flag and recovering from network failures."
    ],
    eTitle: "Resolve Live Job Feed Sync (Days 16–17: Cleanup Guard, res.ok & 3-State Fetch)",
    eLanguage: 'javascript',
    eDesc: "Write `resolveJobFeedSync(prevSearch, search, response, currentJobs, isCancelled)` combining Day 16 (search dependency change detection and cleanup guard) and Day 17 (3-state async fetch lifecycle, `res.ok` HTTP checks, and safe `{ data: [...] }` envelope extraction). Compute `shouldFetch = prevSearch !== search`. If `isCancelled` is truthy, return `{ shouldFetch, status: 'stale', jobs: [...currentJobs], error: null, ignoredStale: true }`. Else if `!response`, return `{ shouldFetch, status: 'loading', jobs: [...currentJobs], error: null, ignoredStale: false }`. Else if `!response.ok`, return `{ shouldFetch, status: 'error', jobs: [], error: 'HTTP ' + response.status, ignoredStale: false }`. Otherwise extract `jobs = response.json && Array.isArray(response.json.data) ? response.json.data : []` and return `{ shouldFetch, status: 'success', jobs, error: null, ignoredStale: false }`.",
    eStarter: lines(
      "function resolveJobFeedSync(prevSearch, search, response, currentJobs, isCancelled) {",
      "  // Compute shouldFetch, guard isCancelled, handle null response, !response.ok, and { data: [...] } JSON",
      "  return null;",
      "}"
    ),
    eHint: "const shouldFetch = prevSearch !== search; if (isCancelled) { return { shouldFetch, status: 'stale', jobs: [...currentJobs], error: null, ignoredStale: true }; } if (!response) { return { shouldFetch, status: 'loading', jobs: [...currentJobs], error: null, ignoredStale: false }; } if (!response.ok) { return { shouldFetch, status: 'error', jobs: [], error: 'HTTP ' + response.status, ignoredStale: false }; } const jobs = response.json && Array.isArray(response.json.data) ? response.json.data : []; return { shouldFetch, status: 'success', jobs, error: null, ignoredStale: false };",
    eTest: lines(
      "if (typeof resolveJobFeedSync !== 'function') throw new Error('resolveJobFeedSync not found');",
      "const cur1 = [{ id: 1, title: 'Node' }];",
      "const r1 = resolveJobFeedSync('react', 'node', { ok: true, status: 200, json: { data: [{ id: 9, title: 'Stale' }] } }, cur1, true);",
      "if (!r1 || r1.shouldFetch !== true || r1.status !== 'stale' || r1.jobs === cur1 || r1.jobs.length !== 1 || r1.jobs[0].id !== 1 || r1.error !== null || r1.ignoredStale !== true) throw new Error('Case 1 cancelled stale reply failed');",
      "const r2 = resolveJobFeedSync('node', 'node', null, cur1, false);",
      "if (!r2 || r2.shouldFetch !== false || r2.status !== 'loading' || r2.jobs === cur1 || r2.jobs.length !== 1 || r2.jobs[0].id !== 1 || r2.error !== null || r2.ignoredStale !== false) throw new Error('Case 2 null loading response failed');",
      "const r3 = resolveJobFeedSync('', 'fe', { ok: false, status: 500, json: { data: [{ id: 2 }] } }, cur1, false);",
      "if (!r3 || r3.shouldFetch !== true || r3.status !== 'error' || !Array.isArray(r3.jobs) || r3.jobs.length !== 0 || r3.error !== 'HTTP 500' || r3.ignoredStale !== false) throw new Error('Case 3 HTTP 500 error failed');",
      "const r4 = resolveJobFeedSync('fe', 'be', { ok: true, status: 200, json: { data: [{ id: 2, title: 'BE' }, { id: 3, title: 'QA' }] } }, [], false);",
      "if (!r4 || r4.shouldFetch !== true || r4.status !== 'success' || r4.jobs.length !== 2 || r4.jobs[0].id !== 2 || r4.jobs[1].title !== 'QA' || r4.error !== null || r4.ignoredStale !== false) throw new Error('Case 4 valid 200 payload failed');",
      "const r5 = resolveJobFeedSync('be', 'be', { ok: true, status: 200, json: null }, cur1, false);",
      "if (!r5 || r5.shouldFetch !== false || r5.status !== 'success' || !Array.isArray(r5.jobs) || r5.jobs.length !== 0 || r5.error !== null || r5.ignoredStale !== false) throw new Error('Case 5 null json payload failed');",
      "const r6 = resolveJobFeedSync('be', 'ops', { ok: true, status: 200, json: { data: 'not-an-array' } }, cur1, false);",
      "if (!r6 || r6.shouldFetch !== true || r6.status !== 'success' || !Array.isArray(r6.jobs) || r6.jobs.length !== 0 || r6.error !== null || r6.ignoredStale !== false) throw new Error('Case 6 non-array json.data failed');"
    )
  },
  {
    title: "Styling React Apps & Responsive Layouts: className, classNames(), Inline Styles & Breakpoints",
    desc: "Style responsive React interfaces cleanly for your PinIT Job Tracker: using JSX className with external CSS stylesheets, joining conditional class lists cleanly via classNames(...names), writing camelCase inline style={{ ... }} objects when values are dynamic, designing mobile-first grid breakpoints with columnsFor(width), and scoping styles cleanly across cards and badges.",
    syllabus: [
      "JSX styling & conditional classes: className vs class, external stylesheets, and building classNames(...names) with .filter(Boolean).join(' ').",
      "Inline style objects vs CSS classes: camelCase style={{ ... }} syntax, numeric px defaults, and when CSS classes fit better.",
      "Responsive mobile-first layouts: switching grid column counts cleanly across phone, tablet, and desktop breakpoints via columnsFor(width)."
    ],
    eTitle: "Build Responsive Job Grid Presentation (Days 17–18: Safe Feed + Rest classNames + Breakpoints)",
    eLanguage: 'javascript',
    eDesc: "Write `buildJobGridPresentation(width, status, responseJson, ...extraClasses)` combining Day 17 (safe `{ data: [...] }` envelope extraction and 3-state status mapping) and Day 18 (rest-parameter `classNames` joining, mobile-first `cols` breakpoints, and camelCase inline `gridStyle`). Extract `jobs = responseJson && Array.isArray(responseJson.data) ? responseJson.data : []`. Compute `cols = width < 600 ? 1 : width < 1000 ? 2 : 3`. Map `status` to `statusClass`: `'loading' -> 'state-loading'`, `'error' -> 'state-error'`, else `'state-ready'`. Build `containerClass = ['job-grid', statusClass, ...extraClasses].filter(Boolean).join(' ')` across any number of extra class arguments. Build `gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(' + cols + ', minmax(0, 1fr))', borderRadius: 8 }`. Return `{ cols, jobCount: jobs.length, containerClass, gridStyle }`.",
    eStarter: lines(
      "function buildJobGridPresentation(width, status, responseJson, ...extraClasses) {",
      "  // Extract jobs safely, compute mobile-first cols, map statusClass, join all truthy extraClasses, and build gridStyle",
      "  return null;",
      "}"
    ),
    eHint: "const jobs = responseJson && Array.isArray(responseJson.data) ? responseJson.data : []; const cols = width < 600 ? 1 : width < 1000 ? 2 : 3; const statusClass = status === 'loading' ? 'state-loading' : status === 'error' ? 'state-error' : 'state-ready'; const containerClass = ['job-grid', statusClass, ...extraClasses].filter(Boolean).join(' '); const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(' + cols + ', minmax(0, 1fr))', borderRadius: 8 }; return { cols, jobCount: jobs.length, containerClass, gridStyle };",
    eTest: lines(
      "if (typeof buildJobGridPresentation !== 'function') throw new Error('buildJobGridPresentation not found');",
      "const g1 = buildJobGridPresentation(599, 'loading', null, '', false, 'compact', null, undefined, 'pinned', 'extra-7');",
      "if (!g1 || g1.cols !== 1 || g1.jobCount !== 0 || g1.containerClass !== 'job-grid state-loading compact pinned extra-7' || !g1.gridStyle || g1.gridStyle.display !== 'grid' || g1.gridStyle.gridTemplateColumns !== 'repeat(1, minmax(0, 1fr))' || g1.gridStyle.borderRadius !== 8) throw new Error('Case 1 599px loading + 7 rest args failed');",
      "const g2 = buildJobGridPresentation(600, 'error', { data: 'invalid' }, 'c1', 'c2', '', 'c3', false, 'c4', 'c5', 'c6');",
      "if (!g2 || g2.cols !== 2 || g2.jobCount !== 0 || g2.containerClass !== 'job-grid state-error c1 c2 c3 c4 c5 c6' || !g2.gridStyle || g2.gridStyle.gridTemplateColumns !== 'repeat(2, minmax(0, 1fr))' || g2.gridStyle.borderRadius !== 8) throw new Error('Case 2 600px error + 8 rest args failed');",
      "const g3 = buildJobGridPresentation(999, 'success', { data: [{ id: 1 }, { id: 2 }] }, 'wide', false);",
      "if (!g3 || g3.cols !== 2 || g3.jobCount !== 2 || g3.containerClass !== 'job-grid state-ready wide' || !g3.gridStyle || g3.gridStyle.gridTemplateColumns !== 'repeat(2, minmax(0, 1fr))') throw new Error('Case 3 999px success failed');",
      "const g4 = buildJobGridPresentation(1000, 'success', { data: [{ id: 1 }, { id: 2 }, { id: 3 }] }, 'dense', 'theme-dark', null, 'a4', 'a5', 'a6', 'a7', 'a8');",
      "if (!g4 || g4.cols !== 3 || g4.jobCount !== 3 || g4.containerClass !== 'job-grid state-ready dense theme-dark a4 a5 a6 a7 a8' || !g4.gridStyle || g4.gridStyle.display !== 'grid' || g4.gridStyle.gridTemplateColumns !== 'repeat(3, minmax(0, 1fr))' || g4.gridStyle.borderRadius !== 8) throw new Error('Case 4 1000px success + 8 rest args failed');",
      "const g5 = buildJobGridPresentation(375, 'custom', {});",
      "if (!g5 || g5.cols !== 1 || g5.jobCount !== 0 || g5.containerClass !== 'job-grid state-ready' || !g5.gridStyle || g5.gridStyle.gridTemplateColumns !== 'repeat(1, minmax(0, 1fr))') throw new Error('Case 5 375px zero rest args failed');"
    )
  },
  {
    title: "Client-Side Routing & URL Parameters: Multi-Page React Apps, matchRoute() & jobIdFromPath()",
    desc: "Build smooth multi-page React experiences without full browser reloads. Learn how client-side routing maps URL paths to screens, write matchRoute(path) for static and dynamic job routes, extract URL parameters safely with jobIdFromPath(path), manage shareable query strings with URLSearchParams, and design friendly Not-Found recovery screens.",
    syllabus: [
      "Multi-page React apps vs full page reloads: mapping URL paths to screens without losing state.",
      "Matching static and dynamic routes cleanly with split('/'), matchRoute(path), and safe 404 fallbacks.",
      "Extracting dynamic job IDs with jobIdFromPath(path), shareable URLSearchParams filters, and browser history sync."
    ],
    eTitle: "Resolve Responsive Route & Query State (Days 18–19: Breakpoints + Routing + URLSearchParams)",
    eLanguage: 'javascript',
    eDesc: "Write `resolveRouteViewState(path, searchString, width)` combining Day 18 (mobile-first `cols` breakpoints and filtered `navClass`) and Day 19 (strict `split('/')` route classification, dynamic `:id` extraction, and `URLSearchParams` query parsing). Split `path` on `'/'`: treat `'/jobs/:id'` as `'job-detail'` ONLY when `parts.length === 3 && parts[0] === '' && parts[1] === 'jobs' && Boolean(parts[2])`. Classify `route` as `'home'` (`'/'`), `'jobs'` (`'/jobs'`), `'job-detail'`, or `'not-found'`; extract `jobId` (`parts[2]` on `'job-detail'`, else `null`); and set `activeTab` (`'home'`, `'jobs'` for `'jobs'` or `'job-detail'`, else `'none'`). Parse `searchString` with `new URLSearchParams(searchString || '')` for `statusFilter` (`params.get('status') || 'all'`) and `query` (`params.get('q') || ''`). Compute `cols = width < 600 ? 1 : width < 1000 ? 2 : 3` and `navClass = ['pinit-nav', activeTab !== 'none' && 'has-active', cols === 1 && 'nav-compact'].filter(Boolean).join(' ')`. Return `{ route, jobId, activeTab, statusFilter, query, cols, navClass }`.",
    eStarter: lines(
      "function resolveRouteViewState(path, searchString, width) {",
      "  // Classify route via split('/'), parse URLSearchParams, compute cols (< 600 / < 1000), and build navClass",
      "  return null;",
      "}"
    ),
    eHint: "let route = 'not-found'; let jobId = null; if (path === '/') { route = 'home'; } else if (path === '/jobs') { route = 'jobs'; } else { const parts = path.split('/'); if (parts.length === 3 && parts[0] === '' && parts[1] === 'jobs' && Boolean(parts[2])) { route = 'job-detail'; jobId = parts[2]; } } const activeTab = route === 'home' ? 'home' : (route === 'jobs' || route === 'job-detail') ? 'jobs' : 'none'; const params = new URLSearchParams(searchString || ''); const statusFilter = params.get('status') || 'all'; const query = params.get('q') || ''; const cols = width < 600 ? 1 : width < 1000 ? 2 : 3; const navClass = ['pinit-nav', activeTab !== 'none' && 'has-active', cols === 1 && 'nav-compact'].filter(Boolean).join(' '); return { route, jobId, activeTab, statusFilter, query, cols, navClass };",
    eTest: lines(
      "if (typeof resolveRouteViewState !== 'function') throw new Error('resolveRouteViewState not found');",
      "const r1 = resolveRouteViewState('/', '', 375);",
      "if (!r1 || r1.route !== 'home' || r1.jobId !== null || r1.activeTab !== 'home' || r1.statusFilter !== 'all' || r1.query !== '' || r1.cols !== 1 || r1.navClass !== 'pinit-nav has-active nav-compact') throw new Error('Case 1 home mobile failed');",
      "const r2 = resolveRouteViewState('/jobs', '?status=interview&q=react', 600);",
      "if (!r2 || r2.route !== 'jobs' || r2.jobId !== null || r2.activeTab !== 'jobs' || r2.statusFilter !== 'interview' || r2.query !== 'react' || r2.cols !== 2 || r2.navClass !== 'pinit-nav has-active') throw new Error('Case 2 /jobs?status=interview&q=react at 600px failed');",
      "const r3 = resolveRouteViewState('/jobs/react-99', '?q=frontend', 999);",
      "if (!r3 || r3.route !== 'job-detail' || r3.jobId !== 'react-99' || r3.activeTab !== 'jobs' || r3.statusFilter !== 'all' || r3.query !== 'frontend' || r3.cols !== 2 || r3.navClass !== 'pinit-nav has-active') throw new Error('Case 3 /jobs/react-99?q=frontend at 999px failed');",
      "const r4 = resolveRouteViewState('/jobs/', null, 1000);",
      "if (!r4 || r4.route !== 'not-found' || r4.jobId !== null || r4.activeTab !== 'none' || r4.statusFilter !== 'all' || r4.query !== '' || r4.cols !== 3 || r4.navClass !== 'pinit-nav') throw new Error('Case 4 trailing slash /jobs/ at 1000px failed');",
      "const r5 = resolveRouteViewState('/users/42', 'status=applied', 599);",
      "if (!r5 || r5.route !== 'not-found' || r5.jobId !== null || r5.activeTab !== 'none' || r5.statusFilter !== 'applied' || r5.query !== '' || r5.cols !== 1 || r5.navClass !== 'pinit-nav nav-compact') throw new Error('Case 5 /users/42 at 599px failed');",
      "const r6 = resolveRouteViewState('/jobs/42/edit', '', 1280);",
      "if (!r6 || r6.route !== 'not-found' || r6.jobId !== null || r6.activeTab !== 'none' || r6.statusFilter !== 'all' || r6.query !== '' || r6.cols !== 3 || r6.navClass !== 'pinit-nav') throw new Error('Case 6 /jobs/42/edit at 1280px failed');",
      "const r7 = resolveRouteViewState('foo/jobs/42', '?status=offer&q=ts', 800);",
      "if (!r7 || r7.route !== 'not-found' || r7.jobId !== null || r7.activeTab !== 'none' || r7.statusFilter !== 'offer' || r7.query !== 'ts' || r7.cols !== 2 || r7.navClass !== 'pinit-nav') throw new Error('Case 7 non-root prefix foo/jobs/42 failed');"
    )
  },
  {
    title: "Custom Hooks, Reusable Logic & Block 4 Capstone: PinIT Job Search & Isolated Counter Hooks",
    desc: "Turn repeated React stateful logic into clean, reusable custom hooks. Understand how closures power isolated per-component state through createCounter(start), pair pure helpers like searchJobs(jobs, text) with custom hooks, follow the Rules of Hooks, and assemble the Block 4 PinIT Job Explorer capstone.",
    syllabus: [
      "Why custom hooks exist: extracting shared useState/useEffect logic while keeping each component's state isolated.",
      "How closures hold private state (createCounter) and pairing pure helpers (searchJobs) with custom hooks.",
      "Rules of Hooks, ergonomic return APIs, and the Block 4 PinIT Job Explorer synthesis capstone."
    ],
    eTitle: "Build Isolated Job Explorer Engine (Days 19–20: Routing, Closure State & Pure Search)",
    eLanguage: 'javascript',
    eDesc: "Write `createJobExplorer(initialJobs, startViews)` combining Day 19 (strict `split('/')` routing and `String(j.id) === jobId` lookup) and Day 20 (private closure state and pure case-insensitive `filterJobs`). Hold `let views = startViews;` privately inside the closure (never shared across instances) and return `{ getViews, filterJobs, inspectPath }`: `getViews()` returns `views`; `filterJobs(text)` returns a fresh case-insensitive filtered array matching `j.title` without mutating `initialJobs`; and `inspectPath(path)` classifies `route` (`'home'`, `'jobs'`, `'job-detail'`, or `'not-found'` requiring `parts.length === 3 && parts[0] === '' && parts[1] === 'jobs' && Boolean(parts[2])`), extracts `jobId` (or `null`), finds `job` matching `String(j.id) === jobId` (or `null`), increments `views += 1` ONLY when `job` is found, and returns `{ route, jobId, job, views }`.",
    eStarter: lines(
      "function createJobExplorer(initialJobs, startViews) {",
      "  // Hold private let views = startViews and return { getViews, filterJobs, inspectPath }",
      "  return null;",
      "}"
    ),
    eHint: "let views = startViews; const getViews = () => views; const filterJobs = (text) => { const q = String(text ?? '').toLowerCase(); return initialJobs.filter((j) => j.title.toLowerCase().includes(q)); }; const inspectPath = (path) => { let route = 'not-found'; let jobId = null; if (path === '/') { route = 'home'; } else if (path === '/jobs') { route = 'jobs'; } else { const parts = path.split('/'); if (parts.length === 3 && parts[0] === '' && parts[1] === 'jobs' && Boolean(parts[2])) { route = 'job-detail'; jobId = parts[2]; } } const job = jobId ? (initialJobs.find((j) => String(j.id) === jobId) || null) : null; if (job) { views += 1; } return { route, jobId, job, views }; }; return { getViews, filterJobs, inspectPath };",
    eTest: lines(
      "if (typeof createJobExplorer !== 'function') throw new Error('createJobExplorer not found');",
      "const jobsA = [{ id: 42, title: 'React Developer' }, { id: 'react-99', title: 'Senior React Engineer' }, { id: 7, title: 'QA Analyst' }];",
      "const e1 = createJobExplorer(jobsA, 0);",
      "if (!e1 || e1.getViews() !== 0) throw new Error('e1 initial views should be 0');",
      "const mReact = e1.filterJobs('REACT');",
      "if (!Array.isArray(mReact) || mReact.length !== 2 || mReact[0].id !== 42 || mReact[1].id !== 'react-99') throw new Error('Case-insensitive filterJobs failed');",
      "const mAll = e1.filterJobs('');",
      "if (mAll === jobsA || mAll.length !== 3 || jobsA.length !== 3) throw new Error('Empty filterJobs must return fresh non-mutated copy');",
      "if (e1.filterJobs('python').length !== 0) throw new Error('Non-matching query should return empty array');",
      "const pHome = e1.inspectPath('/');",
      "if (!pHome || pHome.route !== 'home' || pHome.jobId !== null || pHome.job !== null || pHome.views !== 0) throw new Error('inspectPath / failed');",
      "const pJobs = e1.inspectPath('/jobs');",
      "if (!pJobs || pJobs.route !== 'jobs' || pJobs.jobId !== null || pJobs.job !== null || pJobs.views !== 0) throw new Error('inspectPath /jobs failed');",
      "const pNum = e1.inspectPath('/jobs/42');",
      "if (!pNum || pNum.route !== 'job-detail' || pNum.jobId !== '42' || !pNum.job || pNum.job.id !== 42 || pNum.views !== 1 || e1.getViews() !== 1) throw new Error('Numeric id string comparison failed');",
      "const pSlug = e1.inspectPath('/jobs/react-99');",
      "if (!pSlug || pSlug.route !== 'job-detail' || pSlug.jobId !== 'react-99' || !pSlug.job || pSlug.job.title !== 'Senior React Engineer' || pSlug.views !== 2) throw new Error('Slug id lookup failed');",
      "const pMiss = e1.inspectPath('/jobs/999');",
      "if (!pMiss || pMiss.route !== 'job-detail' || pMiss.jobId !== '999' || pMiss.job !== null || pMiss.views !== 2 || e1.getViews() !== 2) throw new Error('Missing job id must not increment views');",
      "const pUser = e1.inspectPath('/users/42');",
      "const pSlash = e1.inspectPath('/jobs/');",
      "const pEdit = e1.inspectPath('/jobs/42/edit');",
      "if (pUser.route !== 'not-found' || pUser.jobId !== null || pUser.job !== null || pUser.views !== 2 || pSlash.route !== 'not-found' || pEdit.route !== 'not-found') throw new Error('Unknown/invalid paths must return not-found without incrementing views');",
      "const e2 = createJobExplorer([{ id: 'fe-1', title: 'Node Backend' }], 10);",
      "if (e2.getViews() !== 10 || e1.getViews() !== 2) throw new Error('Creating e2 must not overwrite e1 views');",
      "const p2 = e2.inspectPath('/jobs/fe-1');",
      "if (!p2 || p2.views !== 11 || p2.job.title !== 'Node Backend' || e1.getViews() !== 2) throw new Error('e2 inspectPath leaked into e1');",
      "const e3 = createJobExplorer([{ id: 101, title: 'UI Lead' }], 5);",
      "const p3 = e3.inspectPath('/jobs/101');",
      "if (e3.filterJobs('ui').length !== 1 || p3.views !== 6 || e1.getViews() !== 2 || e2.getViews() !== 11) throw new Error('e3 closure isolation check failed');",
      "const e4 = createJobExplorer([], 3);",
      "const p4 = e4.inspectPath('/jobs/1');",
      "if (e4.filterJobs('').length !== 0 || p4.route !== 'job-detail' || p4.jobId !== '1' || p4.job !== null || p4.views !== 3 || e4.getViews() !== 3) throw new Error('e4 empty-list explorer check failed');"
    )
  },
  {
    title: "Sharing Data Across Components with React Context: createContext, Providers, useContext & Avoiding Prop Drilling",
    desc: "Share app-wide settings like Light/Dark theme and signed-in user state across deeply nested PinIT components without prop drilling. Learn createContext, Provider, and useContext, resolve fallback defaults safely without losing falsy values, nest scoped Providers, wrap consumers in safe custom hooks, and check Object.is reference stability.",
    syllabus: [
      "The prop drilling problem: sharing app-wide values cleanly with createContext, Provider, and useContext.",
      "Fallback defaults & nested Providers: preserving falsy values (!== undefined), nearest-Provider overrides, and guarded custom hooks.",
      "Reference stability & Context splitting: Object.is identity checks, separating state from stable updaters, and when to use Props vs Context."
    ],
    eTitle: "Scoped Context Search & Dispatch Stability (Days 20–21)",
    eLanguage: 'javascript',
    eDesc: "Write `buildContextSearchState(scopes, jobs, prevDispatch, nextDispatch)` combining Day 20 (pure case-insensitive job filtering without mutating `jobs`) and Day 21 (nearest-scope Context lookup preserving falsy values with `!== undefined`, plus `Object.is` dispatch identity stability). Walk `scopes` (ordered from outermost to innermost) backwards from `scopes.length - 1` down to `0`, stopping at the first scope where `scope[key] !== undefined` to resolve `query` (`'ctx_query'`, fallback `''`) and `minSalary` (`'ctx_minSalary'`, fallback `0`). Filter `jobs` immutably into `matches` keeping roles where `job.title.toLowerCase().includes(String(query).toLowerCase())` AND `job.salary >= minSalary`. Compute `dispatchStable = Object.is(prevDispatch, nextDispatch)` and return `{ query, minSalary, matches, dispatchStable }`.",
    eStarter: lines(
      "function buildContextSearchState(scopes, jobs, prevDispatch, nextDispatch) {",
      "  // Walk scopes innermost-to-outermost (ctx_query -> '', ctx_minSalary -> 0), filter jobs immutably, and check Object.is(prevDispatch, nextDispatch)",
      "  return null;",
      "}"
    ),
    eHint: "const resolve = (key, fallback) => { for (let i = scopes.length - 1; i >= 0; i--) { if (scopes[i] && scopes[i][key] !== undefined) return scopes[i][key]; } return fallback; }; const query = resolve('ctx_query', ''); const minSalary = resolve('ctx_minSalary', 0); const q = String(query).toLowerCase(); const matches = jobs.filter((j) => j.title.toLowerCase().includes(q) && j.salary >= minSalary); const dispatchStable = Object.is(prevDispatch, nextDispatch); return { query, minSalary, matches, dispatchStable };",
    eTest: lines(
      "if (typeof buildContextSearchState !== 'function') throw new Error('buildContextSearchState not found');",
      "const jobs = [",
      "  { id: 1, title: 'React Engineer', salary: 120000 },",
      "  { id: 2, title: 'Senior React Dev', salary: 160000 },",
      "  { id: 3, title: 'UI Designer', salary: 95000 },",
      "  { id: 4, title: 'Backend Node', salary: 140000 }",
      "];",
      "const d1 = () => {};",
      "const d2 = () => {};",
      "const c1 = buildContextSearchState([{ ctx_query: 'react', ctx_minSalary: 150000 }, { ctx_query: '', ctx_minSalary: 0 }], jobs, d1, d1);",
      "if (!c1 || c1.query !== '' || c1.minSalary !== 0 || c1.matches.length !== 4 || c1.matches === jobs || c1.dispatchStable !== true) throw new Error('Case 1 falsy overrides (empty string, 0) + same dispatch failed');",
      "const c2 = buildContextSearchState([{ ctx_query: 'REACT', ctx_minSalary: 90000 }, { ctx_minSalary: 140000 }], jobs, d1, () => {});",
      "if (!c2 || c2.query !== 'REACT' || c2.minSalary !== 140000 || c2.matches.length !== 1 || c2.matches[0].id !== 2 || c2.dispatchStable !== false) throw new Error('Case 2 partial override + fresh inline dispatch failed');",
      "const c3 = buildContextSearchState([{ ctx_query: 'react' }, { ctx_query: 'ui' }], jobs, d1, d2);",
      "if (!c3 || c3.query !== 'ui' || c3.minSalary !== 0 || c3.matches.length !== 1 || c3.matches[0].id !== 3 || c3.dispatchStable !== false) throw new Error('Case 3 inner query override + default minSalary failed');",
      "const c4 = buildContextSearchState([], jobs, NaN, NaN);",
      "if (!c4 || c4.query !== '' || c4.minSalary !== 0 || c4.matches.length !== 4 || c4.matches === jobs || c4.dispatchStable !== true) throw new Error('Case 4 empty scopes + Object.is(NaN, NaN) failed');",
      "const c5 = buildContextSearchState([{ ctx_query: 'python', ctx_minSalary: 50000 }], jobs, +0, -0);",
      "if (!c5 || c5.query !== 'python' || c5.minSalary !== 50000 || c5.matches.length !== 0 || c5.dispatchStable !== false || jobs.length !== 4) throw new Error('Case 5 no-match + immutability + Object.is(+0, -0) failed');"
    )
  },

  // ── WEEK 4: Build, ship and get job-ready ──────────────────────────────────
  {
    title: "Keeping React Fast: React.memo, useMemo, useCallback & Shallow Prop Comparison",
    desc: "Keep large React job lists snappy without premature over-engineering. Learn why components re-render, skip unchanged PinIT cards with React.memo using shallow and custom prop comparisons, cache expensive filtering with useMemo, keep callbacks stable with useCallback, and measure first with React DevTools Profiler.",
    syllabus: [
      "Default parent-to-child re-renders: when re-renders are harmless vs when repeated cards slow down typing.",
      "React.memo & shallow prop comparison: checking Object.is one level deep and building custom domain comparators.",
      "useMemo, useCallback & React DevTools Profiler: caching list filters, stabilizing callbacks, and verifying gray skipped bars."
    ],
    eTitle: "Context Theme + Memoized Card Bailout (Days 21–22)",
    eLanguage: 'javascript',
    eDesc: "Write `evaluateMemoizedCard(scopes, prevProps, nextProps, prevDeps, nextDeps)` combining Day 21 (nearest-scope Context lookup preserving falsy values with `!== undefined`) and Day 22 (one-level shallow prop comparison + `useMemo` dependency comparison with `Object.is`). Walk `scopes` (ordered from outermost to innermost) backwards to resolve `theme` (`'ctx_theme'`, fallback `'light'`). Compute `propsMatch` using one-level shallow equality between `prevProps` and `nextProps` (`Object.is` shortcut, non-null object guard, equal key count, `Object.prototype.hasOwnProperty.call` and `Object.is` values). Compute `memoCacheHit` (`Array.isArray(prevDeps) && Array.isArray(nextDeps)`, equal length, and `Object.is` at every index). Return `{ theme, propsMatch, memoCacheHit, skipRender: propsMatch && memoCacheHit }`.",
    eStarter: lines(
      "function evaluateMemoizedCard(scopes, prevProps, nextProps, prevDeps, nextDeps) {",
      "  // Resolve nearest ctx_theme ('light'), compute shallow propsMatch and memoCacheHit, and return skipRender",
      "  return null;",
      "}"
    ),
    eHint: "let theme = 'light'; for (let i = scopes.length - 1; i >= 0; i--) { if (scopes[i] && scopes[i].ctx_theme !== undefined) { theme = scopes[i].ctx_theme; break; } } let propsMatch = false; if (Object.is(prevProps, nextProps)) { propsMatch = true; } else if (prevProps && nextProps && typeof prevProps === 'object' && typeof nextProps === 'object') { const keysA = Object.keys(prevProps); const keysB = Object.keys(nextProps); if (keysA.length === keysB.length) { propsMatch = keysA.every((k) => Object.prototype.hasOwnProperty.call(nextProps, k) && Object.is(prevProps[k], nextProps[k])); } } const memoCacheHit = Array.isArray(prevDeps) && Array.isArray(nextDeps) && prevDeps.length === nextDeps.length && prevDeps.every((d, i) => Object.is(d, nextDeps[i])); return { theme, propsMatch, memoCacheHit, skipRender: propsMatch && memoCacheHit };",
    eTest: lines(
      "if (typeof evaluateMemoizedCard !== 'function') throw new Error('evaluateMemoizedCard not found');",
      "const jobs = [{ id: '1', title: 'React Dev' }];",
      "const saveFn = (id) => id;",
      "const e1 = evaluateMemoizedCard([{ ctx_theme: 'dark' }], { id: '42', title: 'React Dev', onSave: saveFn }, { id: '42', title: 'React Dev', onSave: saveFn }, [jobs, 'react'], [jobs, 'react']);",
      "if (!e1 || e1.theme !== 'dark' || e1.propsMatch !== true || e1.memoCacheHit !== true || e1.skipRender !== true) throw new Error('Case 1 full bailout failed');",
      "const e2 = evaluateMemoizedCard([{ ctx_theme: 'dark' }, { ctx_theme: '' }], { id: '42', onSave: saveFn }, { id: '42', onSave: () => {} }, [jobs, 'react'], [jobs, 'react']);",
      "if (!e2 || e2.theme !== '' || e2.propsMatch !== false || e2.memoCacheHit !== true || e2.skipRender !== false) throw new Error('Case 2 inline callback + falsy empty theme failed');",
      "const e3 = evaluateMemoizedCard([{ ctx_user: 'Maya' }], { job: { id: 1 } }, { job: { id: 1 } }, [NaN, 'ui'], [NaN, 'ui']);",
      "if (!e3 || e3.theme !== 'light' || e3.propsMatch !== false || e3.memoCacheHit !== true || e3.skipRender !== false) throw new Error('Case 3 nested fresh object + NaN deps failed');",
      "const e4 = evaluateMemoizedCard([], { a: undefined }, { b: undefined }, [jobs], [jobs, 'ui']);",
      "if (!e4 || e4.theme !== 'light' || e4.propsMatch !== false || e4.memoCacheHit !== false || e4.skipRender !== false) throw new Error('Case 4 own-key vs dep-length mismatch failed');",
      "const e5 = evaluateMemoizedCard([{ ctx_theme: 'contrast' }], { z: +0 }, { z: -0 }, ['a'], ['a']);",
      "if (!e5 || e5.theme !== 'contrast' || e5.propsMatch !== false || e5.memoCacheHit !== true || e5.skipRender !== false) throw new Error('Case 5 +0 vs -0 prop mismatch failed');",
      "const sharedProps = { id: '99' };",
      "const e6 = evaluateMemoizedCard([{ ctx_theme: 'light' }, { ctx_theme: 'dark' }], sharedProps, sharedProps, [+0], [-0]);",
      "if (!e6 || e6.theme !== 'dark' || e6.propsMatch !== true || e6.memoCacheHit !== false || e6.skipRender !== false) throw new Error('Case 6 same-ref props + +0 vs -0 deps failed');",
      "const e7 = evaluateMemoizedCard([], null, {}, null, ['react']);",
      "if (!e7 || e7.theme !== 'light' || e7.propsMatch !== false || e7.memoCacheHit !== false || e7.skipRender !== false) throw new Error('Case 7 null props / null prevDeps guard failed');"
    )
  },
  {
    title: "Loading Code Only When Needed: Code Splitting, Dynamic import() & React.lazy",
    desc: "Make the PinIT Job Tracker open fast on mobile and slower connections by splitting large JavaScript bundles. Learn dynamic import(), top-level React.lazy with Suspense fallbacks, route-based splitting between initial and deferred chunks, hover prefetching, tree-shaking named imports, and enforcing initial bundle size budgets.",
    syllabus: [
      "Monolithic bundles vs code splitting: deferring heavy screens and measuring initial payload reduction safely.",
      "Dynamic import(), React.lazy & Suspense: downloading modules once on demand and wrapping lazy components safely.",
      "Route-based splitting, hover prefetching, tree-shaking & size budgets: partitioning initial, active-route, and deferred chunks."
    ],
    eTitle: "Profiler Summary & Split Bundle Release Audit (Days 22–23)",
    eLanguage: 'javascript',
    eDesc: "Write `auditSplitRelease(chunks, activeRoute, maxInitialKb, profileEntries)` combining Day 22 (Profiler render/skip tally + 1-decimal ms sum) and Day 23 (route chunk partitioning, rounded bundle reduction %, and initial KB budget). Without mutating `chunks` (`{ route, kb, eager }`), sum `initialKb` (chunks where `eager` is true), `activeRouteKb` (non-eager chunks matching `activeRoute`), and `deferredKb` (other non-eager chunks). Let `totalKb = initialKb + activeRouteKb + deferredKb`; compute `reductionPct` as `0` if `totalKb <= 0 || initialKb >= totalKb`, `100` if `initialKb <= 0`, else `Math.round(((totalKb - initialKb) / totalKb) * 100)`, and `withinBudget = initialKb <= maxInitialKb`. From `profileEntries` (`{ rendered, ms }`), tally `renderedCount`, `skippedCount`, and `totalRenderMs = Number(sumMs.toFixed(1))` summing `entry.ms` across rendered entries. Return `{ initialKb, activeRouteKb, deferredKb, reductionPct, withinBudget, renderedCount, skippedCount, totalRenderMs }`.",
    eStarter: lines(
      "function auditSplitRelease(chunks, activeRoute, maxInitialKb, profileEntries) {",
      "  // Classify chunks, compute rounded reductionPct and budget check, and summarize profileEntries",
      "  return {};",
      "}"
    ),
    eHint: "let initialKb = 0; let activeRouteKb = 0; let deferredKb = 0; for (const chunk of chunks) { if (chunk.eager) initialKb += chunk.kb; else if (chunk.route === activeRoute) activeRouteKb += chunk.kb; else deferredKb += chunk.kb; } const totalKb = initialKb + activeRouteKb + deferredKb; const reductionPct = (totalKb <= 0 || initialKb >= totalKb) ? 0 : initialKb <= 0 ? 100 : Math.round(((totalKb - initialKb) / totalKb) * 100); const withinBudget = initialKb <= maxInitialKb; let renderedCount = 0; let skippedCount = 0; let sumMs = 0; for (const entry of profileEntries) { if (entry.rendered) { renderedCount += 1; sumMs += entry.ms; } else { skippedCount += 1; } } return { initialKb, activeRouteKb, deferredKb, reductionPct, withinBudget, renderedCount, skippedCount, totalRenderMs: Number(sumMs.toFixed(1)) };",
    eTest: lines(
      "if (typeof auditSplitRelease !== 'function') throw new Error('auditSplitRelease not found');",
      "const chunks1 = [{ route: '*', kb: 180, eager: true }, { route: '/jobs', kb: 90, eager: false }, { route: '/analytics', kb: 320, eager: false }, { route: '/resume', kb: 240, eager: false }];",
      "const prof1 = [{ rendered: true, ms: 0.6 }, { rendered: true, ms: 1.8 }, { rendered: false, ms: 0 }, { rendered: false, ms: 0 }, { rendered: false, ms: 0 }];",
      "const r1 = auditSplitRelease(chunks1, '/jobs', 250, prof1);",
      "if (!r1 || Object.keys(r1).length !== 8 || r1.initialKb !== 180 || r1.activeRouteKb !== 90 || r1.deferredKb !== 560 || r1.reductionPct !== 78 || r1.withinBudget !== true || r1.renderedCount !== 2 || r1.skippedCount !== 3 || r1.totalRenderMs !== 2.4) throw new Error('Case 1 active split + fractional ms failed');",
      "const chunks2 = [{ route: '*', kb: 180, eager: true }, { route: '/analytics', kb: 200, eager: false }, { route: '/jobs', kb: 100, eager: false }];",
      "const r2 = auditSplitRelease(chunks2, '/analytics', 150, [{ rendered: true, ms: 4.2 }, { rendered: false, ms: 0 }]);",
      "if (!r2 || r2.initialKb !== 180 || r2.activeRouteKb !== 200 || r2.deferredKb !== 100 || r2.reductionPct !== 63 || r2.withinBudget !== false || r2.renderedCount !== 1 || r2.skippedCount !== 1 || r2.totalRenderMs !== 4.2) throw new Error('Case 2 over-budget route failed');",
      "const r3 = auditSplitRelease([{ route: '/jobs', kb: 120, eager: false }, { route: '/resume', kb: 180, eager: false }], '/jobs', 100, [{ rendered: true, ms: 2.34 }, { rendered: true, ms: 1.11 }]);",
      "if (!r3 || r3.initialKb !== 0 || r3.activeRouteKb !== 120 || r3.deferredKb !== 180 || r3.reductionPct !== 100 || r3.withinBudget !== true || r3.renderedCount !== 2 || r3.skippedCount !== 0 || r3.totalRenderMs !== 3.5) throw new Error('Case 3 zero-initial 100% + 1-decimal rounding failed');",
      "const r4 = auditSplitRelease([], '/jobs', 0, []);",
      "if (!r4 || r4.initialKb !== 0 || r4.activeRouteKb !== 0 || r4.deferredKb !== 0 || r4.reductionPct !== 0 || r4.withinBudget !== true || r4.renderedCount !== 0 || r4.skippedCount !== 0 || r4.totalRenderMs !== 0) throw new Error('Case 4 empty inputs failed');",
      "const chunks5 = [{ route: '*', kb: 250, eager: true }, { route: '/jobs', kb: 50, eager: true }];",
      "const r5 = auditSplitRelease(chunks5, '/jobs', 300, [{ rendered: false, ms: 0 }]);",
      "if (!r5 || r5.initialKb !== 300 || r5.activeRouteKb !== 0 || r5.deferredKb !== 0 || r5.reductionPct !== 0 || r5.withinBudget !== true || r5.renderedCount !== 0 || r5.skippedCount !== 1 || r5.totalRenderMs !== 0 || chunks1.length !== 4 || chunks1[0].kb !== 180 || chunks5.length !== 2) throw new Error('Case 5 all-eager 0% + budget boundary + immutability failed');"
    )
  },
  {
    title: "Suspense, Smooth Transitions & Error Boundaries: Loading Gracefully and Catching Crashes in PinIT",
    desc: "Build calm, crash-safe React dashboards in the PinIT Job Tracker. Coordinate loading fallbacks cleanly with Suspense, eliminate slow request waterfalls by launching independent requests in parallel, keep typing responsive with useTransition, and isolate render crashes with Error Boundaries and Try Again recovery.",
    syllabus: [
      "Declarative Suspense boundaries: replacing scattered loading spinners with one clean skeleton fallback.",
      "Parallel loading & smooth transitions: eliminating sequential request waterfalls and keeping inputs urgent with useTransition.",
      "Crash-safe Error Boundaries: isolating widget render errors into calm fallback UI with Try Again recovery."
    ],
    eTitle: "Resilient Lazy Route & Boundary Coordinator (Days 23–24)",
    eLanguage: 'javascript',
    eDesc: "Write `evaluateResilientRoute(chunks, activeRoute, requests, error)` combining Day 23 (`bootKb` summing `kb` for chunks where `eager` is true or `route === activeRoute`, `deferredKb` summing `kb` for remaining chunks, and rounded `savedPct`: `0` if `bootKb + deferredKb <= 0 || deferredKb <= 0`, `100` if `bootKb <= 0`, else `Math.round((deferredKb / (bootKb + deferredKb)) * 100)`) and Day 24 (`parallelMs` max of `r.latencyMs` across `requests` with empty-array guard `0`, `timeSavedMs` as sequential waterfall sum minus `parallelMs`, `hasError` as `false` when `error == null` else `true`, `errorMessage` as `''` when `error == null` else `error.message` if non-empty or `String(error)`, and `uiStage`: `'error'` if `hasError`, else `'loading'` if `parallelMs > 0`, else `'ready'`). Without mutating inputs, return `{ bootKb, deferredKb, savedPct, parallelMs, timeSavedMs, hasError, errorMessage, uiStage }`.",
    eStarter: lines(
      "function evaluateResilientRoute(chunks, activeRoute, requests, error) {",
      "  // Compute boot/deferred split metrics, parallel latency savings, error normalization, and uiStage",
      "  return {};",
      "}"
    ),
    eHint: "let bootKb = 0; let deferredKb = 0; for (const c of chunks) { if (c.eager || c.route === activeRoute) bootKb += c.kb; else deferredKb += c.kb; } const totalKb = bootKb + deferredKb; const savedPct = (totalKb <= 0 || deferredKb <= 0) ? 0 : bootKb <= 0 ? 100 : Math.round((deferredKb / totalKb) * 100); const waterfallMs = requests.reduce((sum, r) => sum + r.latencyMs, 0); const parallelMs = requests.length === 0 ? 0 : Math.max(...requests.map((r) => r.latencyMs)); const timeSavedMs = waterfallMs - parallelMs; const hasError = error !== null && error !== undefined; const errorMessage = !hasError ? '' : (error && error.message ? error.message : String(error)); const uiStage = hasError ? 'error' : parallelMs > 0 ? 'loading' : 'ready'; return { bootKb, deferredKb, savedPct, parallelMs, timeSavedMs, hasError, errorMessage, uiStage };",
    eTest: lines(
      "if (typeof evaluateResilientRoute !== 'function') throw new Error('evaluateResilientRoute not found');",
      "const chunks1 = [{ route: '*', kb: 180, eager: true }, { route: '/jobs', kb: 90, eager: false }, { route: '/analytics', kb: 320, eager: false }, { route: '/resume', kb: 240, eager: false }];",
      "const reqs1 = [{ id: 'profile', latencyMs: 120 }, { id: 'jobs', latencyMs: 250 }, { id: 'alerts', latencyMs: 80 }];",
      "const r1 = evaluateResilientRoute(chunks1, '/jobs', reqs1, null);",
      "if (!r1 || Object.keys(r1).length !== 8 || r1.bootKb !== 270 || r1.deferredKb !== 560 || r1.savedPct !== 67 || r1.parallelMs !== 250 || r1.timeSavedMs !== 200 || r1.hasError !== false || r1.errorMessage !== '' || r1.uiStage !== 'loading') throw new Error('Case 1 active loading failed');",
      "const r2 = evaluateResilientRoute([{ route: '*', kb: 100, eager: true }, { route: '/analytics', kb: 200, eager: false }, { route: '/resume', kb: 300, eager: false }], '/analytics', [], undefined);",
      "if (!r2 || r2.bootKb !== 300 || r2.deferredKb !== 300 || r2.savedPct !== 50 || r2.parallelMs !== 0 || r2.timeSavedMs !== 0 || r2.hasError !== false || r2.errorMessage !== '' || r2.uiStage !== 'ready') throw new Error('Case 2 empty-requests ready failed');",
      "const r3 = evaluateResilientRoute([{ route: '/resume', kb: 240, eager: false }], '/analytics', [{ id: 'chart', latencyMs: 310 }], new Error('CHUNK_OFFLINE'));",
      "if (!r3 || r3.bootKb !== 0 || r3.deferredKb !== 240 || r3.savedPct !== 100 || r3.parallelMs !== 310 || r3.timeSavedMs !== 0 || r3.hasError !== true || r3.errorMessage !== 'CHUNK_OFFLINE' || r3.uiStage !== 'error') throw new Error('Case 3 Error CHUNK_OFFLINE + zero-boot 100% failed');",
      "const r4 = evaluateResilientRoute([{ route: '*', kb: 400, eager: true }], '/jobs', [], 'RAW_CRASH');",
      "if (!r4 || r4.bootKb !== 400 || r4.deferredKb !== 0 || r4.savedPct !== 0 || r4.parallelMs !== 0 || r4.timeSavedMs !== 0 || r4.hasError !== true || r4.errorMessage !== 'RAW_CRASH' || r4.uiStage !== 'error') throw new Error('Case 4 raw string error + all-eager 0% failed');",
      "const reqs5 = [{ id: 'a', latencyMs: 410 }, { id: 'b', latencyMs: 190 }];",
      "const r5 = evaluateResilientRoute([], '/jobs', reqs5, 503);",
      "if (!r5 || r5.bootKb !== 0 || r5.deferredKb !== 0 || r5.savedPct !== 0 || r5.parallelMs !== 410 || r5.timeSavedMs !== 190 || r5.hasError !== true || r5.errorMessage !== '503' || r5.uiStage !== 'error' || chunks1.length !== 4 || reqs1.length !== 3 || reqs5.length !== 2) throw new Error('Case 5 numeric 503 + empty chunks + immutability failed');"
    )
  },
  {
    title: "useReducer & Predictable State: Pure Reducers, Split Context & Block 5 Capstone",
    desc: "Manage multi-step React state cleanly with useReducer and complete Block 5. Replace tangled boolean flags with clear status transitions, write pure immutable reducers with >= reservation guards, compute derived currency totals safely, share state and dispatch via Split Contexts, and build the PinIT Career Store Checkout capstone.",
    syllabus: [
      "Replacing tangled boolean flags with clear status transitions and pure reducer functions.",
      "Mastering useReducer, pure stock reservation actions, and immutable derived currency totals.",
      "Sharing state and stable dispatch via Split Contexts and assembling the immutable Block 5 PinIT Checkout Capstone."
    ],
    eTitle: "Crash-Safe Immutable Checkout Reducer & Derived Total (Days 24–25)",
    eLanguage: 'javascript',
    eDesc: "Write `reduceCheckoutStep(state, action)` combining Day 24 (Error Boundary error normalization & Try Again recovery) and Day 25 (pure immutable reducer transitions, `>=` stock guard, quantity-aware rollback, and derived 2-decimal total) on `state` `{ status, stock, items, discountRate, errorMessage }` where each item is `{ sku, price, qty }`. Handle `'RESERVE_ITEM'` (if `state.status !== 'error' && state.stock >= action.item.qty`, return `{ ...state, status: 'active', stock: state.stock - action.item.qty, items: [...state.items, action.item] }`, else return `state`), `'RESTOCK'` (`{ ...state, stock: state.stock + action.quantity }`), `'FAIL'` (`{ ...state, status: 'error', errorMessage: action.error && action.error.message ? action.error.message : String(action.error) }`), `'RETRY'` (if `state.status === 'error'`, `{ ...state, status: 'idle', errorMessage: '' }`, else return `state`), and `'ROLLBACK'` (sum `i.qty` across `state.items` back into `stock`, set `items: []`, `status: 'rolled-back'`, `errorMessage: ''`). Unknown actions return `state` unchanged. Compute `total = Number((subtotal * (1 - nextState.discountRate)).toFixed(2))` across `nextState.items` (`price * qty`) and return `{ state: nextState, total }`.",
    eStarter: lines(
      "function reduceCheckoutStep(state, action) {",
      "  // Compute immutable nextState for RESERVE_ITEM, RESTOCK, FAIL, RETRY, ROLLBACK, and derive rounded total",
      "  return { state, total: 0 };",
      "}"
    ),
    eHint: "let nextState = state; if (action.type === 'RESERVE_ITEM') { if (state.status !== 'error' && state.stock >= action.item.qty) { nextState = { ...state, status: 'active', stock: state.stock - action.item.qty, items: [...state.items, action.item] }; } } else if (action.type === 'RESTOCK') { nextState = { ...state, stock: state.stock + action.quantity }; } else if (action.type === 'FAIL') { nextState = { ...state, status: 'error', errorMessage: action.error && action.error.message ? action.error.message : String(action.error) }; } else if (action.type === 'RETRY') { if (state.status === 'error') nextState = { ...state, status: 'idle', errorMessage: '' }; } else if (action.type === 'ROLLBACK') { const restored = state.items.reduce((sum, i) => sum + i.qty, 0); nextState = { ...state, stock: state.stock + restored, items: [], status: 'rolled-back', errorMessage: '' }; } const subtotal = nextState.items.reduce((sum, i) => sum + i.price * i.qty, 0); const total = Number((subtotal * (1 - nextState.discountRate)).toFixed(2)); return { state: nextState, total };",
    eTest: lines(
      "if (typeof reduceCheckoutStep !== 'function') throw new Error('reduceCheckoutStep not found');",
      "const s0 = Object.freeze({ status: 'idle', stock: 10, items: Object.freeze([]), discountRate: 0.15, errorMessage: '' });",
      "const itemC = Object.freeze({ sku: 'C', price: 19.99, qty: 3 });",
      "const r1 = reduceCheckoutStep(s0, { type: 'RESERVE_ITEM', item: itemC });",
      "if (!r1 || r1.state === s0 || r1.state.status !== 'active' || r1.state.stock !== 7 || r1.state.items.length !== 1 || r1.state.items[0].sku !== 'C' || r1.total !== 50.97) throw new Error('Case 1 immutable RESERVE_ITEM + 50.97 rounding failed');",
      "const sExact = Object.freeze({ status: 'idle', stock: 3, items: Object.freeze([]), discountRate: 0.2, errorMessage: '' });",
      "const r2 = reduceCheckoutStep(sExact, { type: 'RESERVE_ITEM', item: { sku: 'B', price: 50, qty: 3 } });",
      "if (!r2 || r2.state.stock !== 0 || r2.state.status !== 'active' || r2.state.items.length !== 1 || r2.total !== 120) throw new Error('Case 2 exact boundary stock === qty failed');",
      "const r3 = reduceCheckoutStep(r1.state, { type: 'RESERVE_ITEM', item: { sku: 'X', price: 40, qty: 10 } });",
      "if (!r3 || r3.state !== r1.state || r3.state.stock !== 7 || r3.total !== 50.97) throw new Error('Case 3 over-reserve guard failed');",
      "const r4 = reduceCheckoutStep(r1.state, { type: 'FAIL', error: new Error('PAYMENT_DOWN') });",
      "const r4Blocked = reduceCheckoutStep(r4.state, { type: 'RESERVE_ITEM', item: { sku: 'Z', price: 10, qty: 1 } });",
      "if (!r4 || r4.state.status !== 'error' || r4.state.errorMessage !== 'PAYMENT_DOWN' || r4.total !== 50.97 || r4Blocked.state !== r4.state) throw new Error('Case 4 FAIL Error normalization + error guard failed');",
      "const r5 = reduceCheckoutStep(r4.state, { type: 'RETRY' });",
      "if (!r5 || r5.state.status !== 'idle' || r5.state.errorMessage !== '' || r5.state.stock !== 7 || r5.state.items.length !== 1 || r5.total !== 50.97) throw new Error('Case 5 RETRY recovery failed');",
      "const r6 = reduceCheckoutStep(r5.state, { type: 'ROLLBACK' });",
      "if (!r6 || r6.state.stock !== 10 || r6.state.items.length !== 0 || r6.state.status !== 'rolled-back' || r6.state.errorMessage !== '' || r6.total !== 0) throw new Error('Case 6 qty-aware ROLLBACK failed');",
      "const r7 = reduceCheckoutStep(r6.state, { type: 'FAIL', error: 503 });",
      "const r8 = reduceCheckoutStep(r7.state, { type: 'RESTOCK', quantity: 5 });",
      "const r9 = reduceCheckoutStep(r8.state, { type: 'UNKNOWN' });",
      "if (!r7 || r7.state.errorMessage !== '503' || !r8 || r8.state.stock !== 15 || !r9 || r9.state !== r8.state) throw new Error('Case 7 numeric 503 + RESTOCK + UNKNOWN identity failed');"
    )
  },
  {
    title: "Talking to REST APIs & Smart Caching: HTTP Methods, Query Keys, Optimistic UI & Safe Retries",
    desc: "Connect your React UI to backend REST APIs cleanly in the PinIT Job Tracker. Learn HTTP verbs and status codes, Stale-While-Revalidate caching with deterministic query keys, in-flight request sharing, optimistic updates with safe rollback, and capped exponential backoff retries plus AbortController cleanup.",
    syllabus: [
      "REST API fundamentals: GET, POST, PUT, DELETE, HTTP status codes, and safe vs idempotent requests.",
      "Smart SWR caching & deduplication: building deterministic sorted query keys and sharing in-flight fetches.",
      "Optimistic UI & network resilience: instant feedback with rollback snapshots, capped exponential backoff retries, and AbortController."
    ],
    eTitle: "Optimistic Job Sync Reducer (Days 25–26)",
    eLanguage: 'javascript',
    eDesc: "Write `syncMutationReducer(state, action)` combining Day 25 (pure immutable reducer transitions) with Day 26 (deterministic query keys, optimistic snapshot rollback, and capped exponential backoff retries) on `state` `{ status, items, snapshot, cacheKey, retryDelayMs }`. For `'OPTIMISTIC_UPDATE'` (`{ resource, filters, id, nextStage }`), build `cacheKey` as `resource + '::' + JSON.stringify(sortedFilters)` with `filters` keys sorted alphabetically (or just `resource` when `filters` is missing or empty), capture `snapshot: state.items`, immutably update the item matching `id` with `stage: action.nextStage`, and set `status: 'syncing'`, `retryDelayMs: 0`. For `'SERVER_RESPONSE'` (`{ httpStatus, attempt = 0, baseMs = 100, maxMs = 1000 }`), `200..299` returns `{ ...state, status: 'synced', snapshot: null, retryDelayMs: 0 }`; `429` or `>= 500` rolls back `items` to `state.snapshot || state.items` with `status: 'retrying'` and `retryDelayMs: Math.min(maxMs, baseMs * Math.pow(2, attempt))`; other statuses roll back `items` to `state.snapshot || state.items` with `status: 'rolled-back'` and `retryDelayMs: 0`. Unknown actions return `state` unchanged.",
    eStarter: lines(
      "function syncMutationReducer(state, action) {",
      "  // Handle OPTIMISTIC_UPDATE, SERVER_RESPONSE, and unknown actions immutably",
      "  return null;",
      "}"
    ),
    eHint: "if (action.type === 'OPTIMISTIC_UPDATE') { const f = action.filters; let cacheKey = action.resource; if (f && typeof f === 'object' && Object.keys(f).length > 0) { const sorted = {}; for (const k of Object.keys(f).sort()) sorted[k] = f[k]; cacheKey = action.resource + '::' + JSON.stringify(sorted); } const items = state.items.map((j) => (j.id === action.id ? { ...j, stage: action.nextStage } : j)); return { ...state, status: 'syncing', items, snapshot: state.items, cacheKey, retryDelayMs: 0 }; } if (action.type === 'SERVER_RESPONSE') { const code = action.httpStatus; if (code >= 200 && code <= 299) { return { ...state, status: 'synced', snapshot: null, retryDelayMs: 0 }; } const rolledItems = state.snapshot || state.items; if (code === 429 || code >= 500) { const attempt = action.attempt ?? 0; const baseMs = action.baseMs ?? 100; const maxMs = action.maxMs ?? 1000; return { ...state, items: rolledItems, status: 'retrying', retryDelayMs: Math.min(maxMs, baseMs * Math.pow(2, attempt)) }; } return { ...state, items: rolledItems, status: 'rolled-back', retryDelayMs: 0 }; } return state;",
    eTest: lines(
      "if (typeof syncMutationReducer !== 'function') throw new Error('syncMutationReducer not found');",
      "const jobs0 = Object.freeze([Object.freeze({ id: '1', title: 'React Dev', stage: 'applied' }), Object.freeze({ id: '2', title: 'UI Eng', stage: 'saved' })]);",
      "const s0 = Object.freeze({ status: 'idle', items: jobs0, snapshot: null, cacheKey: '', retryDelayMs: 0 });",
      "const s1 = syncMutationReducer(s0, { type: 'OPTIMISTIC_UPDATE', resource: 'jobs', filters: { status: 'active', page: 1 }, id: '1', nextStage: 'interview' });",
      "if (!s1 || s1 === s0 || s1.status !== 'syncing' || s1.items[0].stage !== 'interview' || s1.items[1].stage !== 'saved' || s0.items[0].stage !== 'applied' || s1.snapshot !== jobs0 || s1.retryDelayMs !== 0) throw new Error('Case 1 optimistic update + immutability failed');",
      "const s1Rev = syncMutationReducer(s0, { type: 'OPTIMISTIC_UPDATE', resource: 'jobs', filters: { page: 1, status: 'active' }, id: '1', nextStage: 'interview' });",
      "if (s1.cacheKey !== 'jobs::{\"page\":1,\"status\":\"active\"}' || s1.cacheKey !== s1Rev.cacheKey) throw new Error('Case 2 deterministic sorted cacheKey failed');",
      "const sSynced = syncMutationReducer(s1, { type: 'SERVER_RESPONSE', httpStatus: 200 });",
      "if (!sSynced || sSynced.status !== 'synced' || sSynced.snapshot !== null || sSynced.retryDelayMs !== 0 || sSynced.items[0].stage !== 'interview') throw new Error('Case 3 HTTP 200 synced confirmation failed');",
      "const s503 = syncMutationReducer(s1, { type: 'SERVER_RESPONSE', httpStatus: 503, attempt: 4, baseMs: 100, maxMs: 1000 });",
      "const s429 = syncMutationReducer(s1, { type: 'SERVER_RESPONSE', httpStatus: 429 });",
      "if (!s503 || s503.status !== 'retrying' || s503.retryDelayMs !== 1000 || s503.items[0].stage !== 'applied' || !s429 || s429.status !== 'retrying' || s429.retryDelayMs !== 100) throw new Error('Case 4 503 capped backoff + 429 default retry failed');",
      "const s401 = syncMutationReducer(s1, { type: 'SERVER_RESPONSE', httpStatus: 401 });",
      "if (!s401 || s401.status !== 'rolled-back' || s401.retryDelayMs !== 0 || s401.items[0].stage !== 'applied') throw new Error('Case 5 HTTP 401 rollback with 0 delay failed');",
      "const sPlain = syncMutationReducer(s0, { type: 'OPTIMISTIC_UPDATE', resource: 'jobs', id: '2', nextStage: 'applied' });",
      "const sEmptyF = syncMutationReducer(s0, { type: 'OPTIMISTIC_UPDATE', resource: 'jobs', filters: {}, id: '2', nextStage: 'applied' });",
      "if (!sPlain || sPlain.cacheKey !== 'jobs' || !sEmptyF || sEmptyF.cacheKey !== 'jobs') throw new Error('Case 6 plain resource without filters failed');",
      "const sUnknown = syncMutationReducer(s1, { type: 'NOOP' });",
      "if (sUnknown !== s1) throw new Error('Case 7 unknown action identity failed');"
    )
  },
  {
    title: "Logging Users In Safely: Tokens, Cookies, CSRF Protection & Protected Routes",
    desc: "Build safe login and session protection in the PinIT Job Tracker. Understand sessions vs JWTs and epoch expiration checks, keep logins smooth with short-lived access and rotated refresh tokens, defend against XSS and CSRF with HttpOnly cookies and Double-Submit CSRF verification, support OAuth 2.0 + PKCE, and guard private pages with ProtectedRoute.",
    syllabus: [
      "Sessions vs JWTs & token expiration: decoding Base64URL payloads safely and enforcing inclusive epoch expiration checks.",
      "XSS & CSRF defenses: HttpOnly Secure SameSite cookies, refresh rotation, and Double-Submit CSRF header verification.",
      "OAuth 2.0 + PKCE for browser apps and <ProtectedRoute> guards backed by server-side auth checks."
    ],
    eTitle: "API Auth, Expiry & CSRF Gatekeeper (Days 26–27)",
    eLanguage: 'javascript',
    eDesc: "Write `authorizeApiMutation(req)` combining REST method semantics & retry discipline (Day 26) with JWT expiry, Double-Submit CSRF, and role checks (Day 27). `req` has `{ method, expEpoch, currentEpoch, csrfCookie, csrfHeader, userRole, requiredRole }`. Check in order: (1) if `!req` or `typeof req.expEpoch !== 'number'` or `typeof req.currentEpoch !== 'number'` or `req.expEpoch <= req.currentEpoch`, return `{ allowed: false, status: 401, reason: 'TOKEN_EXPIRED', nextAction: 'REFRESH_ONCE' }`; (2) if `method` is NOT safe (`'GET'`, `'HEAD'`, `'OPTIONS'`) and `(!req.csrfCookie || !req.csrfHeader || req.csrfCookie !== req.csrfHeader)`, return `{ allowed: false, status: 403, reason: 'CSRF_INVALID', nextAction: 'BLOCK' }`; (3) if `req.requiredRole && req.userRole !== req.requiredRole`, return `{ allowed: false, status: 403, reason: 'ROLE_FORBIDDEN', nextAction: 'BLOCK' }`; (4) otherwise return `{ allowed: true, status: 200, reason: 'AUTHORIZED', nextAction: 'PROCEED' }`.",
    eStarter: lines(
      "function authorizeApiMutation(req) {",
      "  // Return { allowed, status, reason, nextAction }",
      "  return null;",
      "}"
    ),
    eHint: "if (!req || typeof req.expEpoch !== 'number' || typeof req.currentEpoch !== 'number' || req.expEpoch <= req.currentEpoch) return { allowed: false, status: 401, reason: 'TOKEN_EXPIRED', nextAction: 'REFRESH_ONCE' }; const isSafe = ['GET', 'HEAD', 'OPTIONS'].includes(req.method); if (!isSafe && (!req.csrfCookie || !req.csrfHeader || req.csrfCookie !== req.csrfHeader)) return { allowed: false, status: 403, reason: 'CSRF_INVALID', nextAction: 'BLOCK' }; if (req.requiredRole && req.userRole !== req.requiredRole) return { allowed: false, status: 403, reason: 'ROLE_FORBIDDEN', nextAction: 'BLOCK' }; return { allowed: true, status: 200, reason: 'AUTHORIZED', nextAction: 'PROCEED' };",
    eTest: lines(
      "if (typeof authorizeApiMutation !== 'function') throw new Error('authorizeApiMutation not found');",
      "const rGet = authorizeApiMutation({ method: 'GET', expEpoch: 200, currentEpoch: 150, csrfCookie: null, csrfHeader: null, userRole: 'candidate', requiredRole: null });",
      "if (!rGet || Object.keys(rGet).length !== 4 || rGet.allowed !== true || rGet.status !== 200 || rGet.reason !== 'AUTHORIZED' || rGet.nextAction !== 'PROCEED') throw new Error('Case 1 safe GET without CSRF should succeed');",
      "const rExp = authorizeApiMutation({ method: 'POST', expEpoch: 150, currentEpoch: 150, csrfCookie: 'tok-99', csrfHeader: 'tok-99', userRole: 'admin', requiredRole: 'admin' });",
      "if (!rExp || rExp.allowed !== false || rExp.status !== 401 || rExp.reason !== 'TOKEN_EXPIRED' || rExp.nextAction !== 'REFRESH_ONCE') throw new Error('Case 2 exact boundary expEpoch === currentEpoch must return 401 TOKEN_EXPIRED');",
      "const rCsrfEmpty = authorizeApiMutation({ method: 'DELETE', expEpoch: 300, currentEpoch: 150, csrfCookie: '', csrfHeader: '', userRole: 'admin', requiredRole: 'admin' });",
      "const rCsrfMismatch = authorizeApiMutation({ method: 'PUT', expEpoch: 300, currentEpoch: 150, csrfCookie: 'tok-1', csrfHeader: 'tok-2', userRole: 'admin', requiredRole: 'admin' });",
      "if (!rCsrfEmpty || rCsrfEmpty.allowed !== false || rCsrfEmpty.status !== 403 || rCsrfEmpty.reason !== 'CSRF_INVALID' || rCsrfEmpty.nextAction !== 'BLOCK' || !rCsrfMismatch || rCsrfMismatch.reason !== 'CSRF_INVALID') throw new Error('Case 3 empty/mismatched CSRF on DELETE/PUT must fail with CSRF_INVALID');",
      "const rRole = authorizeApiMutation({ method: 'POST', expEpoch: 300, currentEpoch: 150, csrfCookie: 'tok-99', csrfHeader: 'tok-99', userRole: 'candidate', requiredRole: 'admin' });",
      "if (!rRole || rRole.allowed !== false || rRole.status !== 403 || rRole.reason !== 'ROLE_FORBIDDEN' || rRole.nextAction !== 'BLOCK') throw new Error('Case 4 candidate on admin route must return ROLE_FORBIDDEN');",
      "const rOk = authorizeApiMutation({ method: 'POST', expEpoch: 500, currentEpoch: 150, csrfCookie: 'tok-99', csrfHeader: 'tok-99', userRole: 'admin', requiredRole: 'admin' });",
      "if (!rOk || rOk.allowed !== true || rOk.status !== 200 || rOk.reason !== 'AUTHORIZED' || rOk.nextAction !== 'PROCEED') throw new Error('Case 5 valid admin POST with matching CSRF must authorize');",
      "const rNull = authorizeApiMutation(null);",
      "const rBadEpoch = authorizeApiMutation({ method: 'GET', expEpoch: '200', currentEpoch: 150 });",
      "if (!rNull || rNull.status !== 401 || rNull.reason !== 'TOKEN_EXPIRED' || rNull.nextAction !== 'REFRESH_ONCE' || !rBadEpoch || rBadEpoch.reason !== 'TOKEN_EXPIRED') throw new Error('Case 6 null or non-numeric epoch must fail with 401 TOKEN_EXPIRED');"
    )
  },
  {
    title: "How React Renders Pages: CSR, SSR, SSG, ISR, Hydration & Server Components",
    desc: "Understand where React builds HTML across full-stack PinIT routes. Classify routes into SSR, SSG, ISR, or CSR with auth-first precedence, prevent hydration warnings by keeping initial server and client output aligned, cut browser JavaScript with Server Components, stream fast shells with Suspense, and keep Server-to-Client props serializable.",
    syllabus: [
      "CSR, SSG, ISR & SSR rendering strategies: choosing per route with auth-first SSR precedence.",
      "Hydration & mismatch prevention: keeping initial server and client HTML aligned and deferring clocks to useEffect.",
      "Server vs Client Components, Streaming Suspense shells, serializable props, and the {children} slot pattern."
    ],
    eTitle: "Route Access & Rendering Plan Auditor (Days 27–28)",
    eLanguage: 'javascript',
    eDesc: "Write `auditRouteRenderPlan(route)` combining ProtectedRoute access guards (Day 27) with rendering strategy, hydration, and RSC prop checks (Day 28). `route` has `{ path, isStatic, hasDynamicAuth, revalidateSeconds, authStatus, userRole, requiredRole, serverText, clientText, clientProps }`. Compute: `strategy` (`'SSR'` if `hasDynamicAuth`, `'SSG'` if `isStatic`, `'ISR'` if `revalidateSeconds > 0`, else `'CSR'`); `access` (`'PUBLIC'` if `!hasDynamicAuth`, `'WAIT'` if `authStatus === 'loading'`, `'REDIRECT:' + path` if `authStatus !== 'authenticated'`, `'FORBIDDEN'` if `requiredRole && userRole !== requiredRole`, else `'ALLOW'`); `hydrationOk` (`serverText === clientText`); `blockedProps` (alphabetically sorted keys of `clientProps || {}` whose `typeof` is `'function'` or `'symbol'`); and `ready` (`(access === 'PUBLIC' || access === 'ALLOW') && hydrationOk && blockedProps.length === 0`). Return `{ strategy, access, hydrationOk, blockedProps, ready }`.",
    eStarter: lines(
      "function auditRouteRenderPlan(route) {",
      "  // Return { strategy, access, hydrationOk, blockedProps, ready }",
      "  return null;",
      "}"
    ),
    eHint: "const strategy = route.hasDynamicAuth ? 'SSR' : route.isStatic ? 'SSG' : route.revalidateSeconds > 0 ? 'ISR' : 'CSR'; let access = 'PUBLIC'; if (route.hasDynamicAuth) { if (route.authStatus === 'loading') access = 'WAIT'; else if (route.authStatus !== 'authenticated') access = 'REDIRECT:' + route.path; else if (route.requiredRole && route.userRole !== route.requiredRole) access = 'FORBIDDEN'; else access = 'ALLOW'; } const hydrationOk = route.serverText === route.clientText; const props = route.clientProps || {}; const blockedProps = Object.keys(props).filter((k) => typeof props[k] === 'function' || typeof props[k] === 'symbol').sort(); const ready = (access === 'PUBLIC' || access === 'ALLOW') && hydrationOk && blockedProps.length === 0; return { strategy, access, hydrationOk, blockedProps, ready };",
    eTest: lines(
      "if (typeof auditRouteRenderPlan !== 'function') throw new Error('auditRouteRenderPlan not found');",
      "const rDash = auditRouteRenderPlan({ path: '/dashboard', isStatic: false, hasDynamicAuth: true, revalidateSeconds: 0, authStatus: 'authenticated', userRole: 'candidate', requiredRole: 'candidate', serverText: 'PinIT', clientText: 'PinIT', clientProps: { jobId: '42', remote: true } });",
      "if (!rDash || Object.keys(rDash).length !== 5 || rDash.strategy !== 'SSR' || rDash.access !== 'ALLOW' || rDash.hydrationOk !== true || rDash.blockedProps.length !== 0 || rDash.ready !== true) throw new Error('Case 1 valid auth dashboard must return SSR + ALLOW + ready');",
      "const rGuest = auditRouteRenderPlan({ path: '/admin', isStatic: true, hasDynamicAuth: true, revalidateSeconds: 60, authStatus: 'guest', userRole: null, requiredRole: 'admin', serverText: 'Login', clientText: 'Login', clientProps: {} });",
      "if (!rGuest || rGuest.strategy !== 'SSR' || rGuest.access !== 'REDIRECT:/admin' || rGuest.hydrationOk !== true || rGuest.ready !== false) throw new Error('Case 2 guest on auth route must return SSR + REDIRECT:/admin + ready false');",
      "const rIsr = auditRouteRenderPlan({ path: '/jobs', isStatic: false, hasDynamicAuth: false, revalidateSeconds: 60, authStatus: 'guest', userRole: null, requiredRole: null, serverText: '10:00', clientText: '10:01', clientProps: { tag: Symbol('x'), onSave: () => {}, title: 'React Dev' } });",
      "if (!rIsr || rIsr.strategy !== 'ISR' || rIsr.access !== 'PUBLIC' || rIsr.hydrationOk !== false || JSON.stringify(rIsr.blockedProps) !== '[\"onSave\",\"tag\"]' || rIsr.ready !== false) throw new Error('Case 3 ISR hydration mismatch + sorted blockedProps [onSave, tag] failed');",
      "const rSsg = auditRouteRenderPlan({ path: '/about', isStatic: true, hasDynamicAuth: false, revalidateSeconds: 60, authStatus: 'guest', userRole: null, requiredRole: null, serverText: 'About PinIT', clientText: 'About PinIT', clientProps: null });",
      "if (!rSsg || rSsg.strategy !== 'SSG' || rSsg.access !== 'PUBLIC' || rSsg.hydrationOk !== true || rSsg.blockedProps.length !== 0 || rSsg.ready !== true) throw new Error('Case 4 public SSG route must return SSG + PUBLIC + ready');",
      "const rForbidden = auditRouteRenderPlan({ path: '/admin', isStatic: false, hasDynamicAuth: true, revalidateSeconds: 0, authStatus: 'authenticated', userRole: 'candidate', requiredRole: 'admin', serverText: 'Admin', clientText: 'Admin', clientProps: {} });",
      "if (!rForbidden || rForbidden.strategy !== 'SSR' || rForbidden.access !== 'FORBIDDEN' || rForbidden.ready !== false) throw new Error('Case 5 candidate on admin route must return FORBIDDEN + ready false');",
      "const rWait = auditRouteRenderPlan({ path: '/dashboard', isStatic: false, hasDynamicAuth: true, revalidateSeconds: 0, authStatus: 'loading', userRole: null, requiredRole: 'candidate', serverText: 'Loading', clientText: 'Loading', clientProps: {} });",
      "const rCsr = auditRouteRenderPlan({ path: '/scratch', isStatic: false, hasDynamicAuth: false, revalidateSeconds: 0, authStatus: 'guest', userRole: null, requiredRole: null, serverText: 'Pad', clientText: 'Pad', clientProps: {} });",
      "if (!rWait || rWait.access !== 'WAIT' || rWait.ready !== false || !rCsr || rCsr.strategy !== 'CSR' || rCsr.access !== 'PUBLIC' || rCsr.ready !== true) throw new Error('Case 6 loading WAIT and fallback CSR check failed');"
    )
  },
  {
    title: "Saving Data for Real: Relational Tables, Transactions, Clean Batch Queries & Safe API Routes",
    desc: "Connect PinIT's server layer to a real relational database: Primary & Foreign Keys with Indexes, all-or-nothing ACID transactions with rollbacks, batching unique IDs to eliminate N+1 queries, sharing connections via pooling, and guarding API routes with strict payload validation.",
    syllabus: [
      "Organizing PinIT data into linked relational tables (users, companies, jobs) with Primary Keys, Foreign Keys, and Indexes.",
      "Running all-or-nothing database transactions (ACID) that automatically ROLLBACK when any step fails.",
      "Using type-safe ORMs, eliminating slow N+1 query loops with deduplicated batch lookups, and sharing warm connections in a pool.",
      "Guarding Next.js API Route Handlers with strict payload validation, sanitized errors, and serializable relational batch planning."
    ],
    eTitle: "Serializable & Relational Batch Write Planner (Days 28–29)",
    eLanguage: 'javascript',
    eDesc: "Write `prepareJobBatchWrite(payloads, knownCompanyIds)` combining Server-to-Client serializable data checks (Day 28) with Foreign Key guards, payload validation, batch deduplication, and atomic transactions (Day 29). Accept `payloads` (array of job objects) and `knownCompanyIds` (array of valid company IDs). A payload is valid ONLY if: (1) it is a non-null object with NO property values of type `'function'` or `'symbol'`; (2) `title` is a string with `>= 3` trimmed chars; (3) `companyId` is a string present in `knownCompanyIds`; (4) `stage` is one of `'APPLIED'`, `'INTERVIEWING'`, `'OFFER'`, `'REJECTED'`. Push `{ title: p.title.trim(), companyId: p.companyId, stage: p.stage }` to `validJobs`, count failures in `rejectedCount`, compute unique alphabetically sorted `batchedCompanyIds` from `validJobs`, and set `commitReady: validJobs.length > 0 && rejectedCount === 0`. Return `{ validJobs, rejectedCount, batchedCompanyIds, commitReady }`.",
    eStarter: lines(
      "function prepareJobBatchWrite(payloads, knownCompanyIds) {",
      "  // Return { validJobs, rejectedCount, batchedCompanyIds, commitReady }",
      "  return null;",
      "}"
    ),
    eHint: "const known = new Set(knownCompanyIds || []); const stages = ['APPLIED', 'INTERVIEWING', 'OFFER', 'REJECTED']; const validJobs = []; let rejectedCount = 0; for (const p of payloads || []) { const badProp = !p || typeof p !== 'object' || Object.keys(p).some((k) => typeof p[k] === 'function' || typeof p[k] === 'symbol'); const ok = !badProp && typeof p.title === 'string' && p.title.trim().length >= 3 && typeof p.companyId === 'string' && known.has(p.companyId) && stages.includes(p.stage); if (ok) validJobs.push({ title: p.title.trim(), companyId: p.companyId, stage: p.stage }); else rejectedCount += 1; } const batchedCompanyIds = Array.from(new Set(validJobs.map((j) => j.companyId))).sort(); return { validJobs, rejectedCount, batchedCompanyIds, commitReady: validJobs.length > 0 && rejectedCount === 0 };",
    eTest: lines(
      "if (typeof prepareJobBatchWrite !== 'function') throw new Error('prepareJobBatchWrite not found');",
      "const pClean = Object.freeze([{ title: '  React Dev  ', companyId: 'c2', stage: 'APPLIED' }, { title: 'UI Engineer', companyId: 'c1', stage: 'INTERVIEWING' }, { title: 'Backend Dev', companyId: 'c2', stage: 'OFFER' }]);",
      "const r1 = prepareJobBatchWrite(pClean, ['c1', 'c2']);",
      "if (!r1 || Object.keys(r1).length !== 4 || r1.validJobs.length !== 3 || r1.validJobs[0].title !== 'React Dev' || r1.rejectedCount !== 0 || JSON.stringify(r1.batchedCompanyIds) !== '[\"c1\",\"c2\"]' || r1.commitReady !== true || pClean[0].title !== '  React Dev  ') throw new Error('Case 1 clean 3-job batch + sorted c1,c2 + trim failed');",
      "const rFk = prepareJobBatchWrite([{ title: 'Frontend Dev', companyId: 'c1', stage: 'REJECTED' }, { title: 'Ghost Role', companyId: 'c999', stage: 'APPLIED' }], ['c1', 'c2']);",
      "if (!rFk || rFk.validJobs.length !== 1 || rFk.rejectedCount !== 1 || JSON.stringify(rFk.batchedCompanyIds) !== '[\"c1\"]' || rFk.commitReady !== false) throw new Error('Case 2 unknown FK c999 rejection failed');",
      "const rBad = prepareJobBatchWrite([{ title: 'Design Lead', companyId: 'c1', stage: 'APPLIED', onClick: () => {} }, { title: '   ', companyId: 'c1', stage: 'APPLIED' }, { title: 'QA Lead', companyId: 'c1', stage: 'applied' }], ['c1']);",
      "if (!rBad || rBad.validJobs.length !== 0 || rBad.rejectedCount !== 3 || rBad.batchedCompanyIds.length !== 0 || rBad.commitReady !== false) throw new Error('Case 3 non-serializable onClick, blank title, lowercase stage must all fail');",
      "const rSym = prepareJobBatchWrite([{ title: 'Staff Eng', companyId: 'c3', stage: 'OFFER' }, { title: 'Tagged', companyId: 'c3', stage: 'APPLIED', tag: Symbol('x') }, null], ['c3']);",
      "if (!rSym || rSym.validJobs.length !== 1 || rSym.rejectedCount !== 2 || JSON.stringify(rSym.batchedCompanyIds) !== '[\"c3\"]' || rSym.commitReady !== false) throw new Error('Case 4 Symbol tag prop + null entry handling failed');",
      "const frozenEmpty = Object.freeze([]);",
      "const rEmpty = prepareJobBatchWrite(frozenEmpty, ['c1']);",
      "const rNull = prepareJobBatchWrite(null, null);",
      "if (!rEmpty || rEmpty.validJobs.length !== 0 || rEmpty.rejectedCount !== 0 || rEmpty.batchedCompanyIds.length !== 0 || rEmpty.commitReady !== false || !rNull || rNull.commitReady !== false) throw new Error('Case 5 empty batch + null safety failed');"
    )
  },
  {
    title: "Month 1 Capstone: Putting the Full-Stack PinIT Job Tracker Together & Launching Safely",
    desc: "Bring all 30 days of Month 1 together into a polished full-stack PinIT Job Tracker: trace the 4-layer architecture, normalize client job records into lookup dictionaries, run a pre-launch security and Core Web Vitals check, and verify release readiness with a strict deployment gate.",
    syllabus: [
      "Mapping how all 4 Month 1 layers connect end-to-end: React UI, Auth & Caching, Server Rendering & API Routes, and PostgreSQL.",
      "Building normalized client state ({ byId, allIds }) for instant lookups and single-source-of-truth updates.",
      "Running a pre-launch safety check: strict CSP (no unsafe-eval), escaped text, private .env secrets, and record ownership guards.",
      "Tuning Core Web Vitals (LCP <= 2500ms, INP <= 200ms, CLS <= 0.1) using Month 1 SSR, lazy loading, and explicit image sizing.",
      "Automating production release approval across all 5 mandatory checks alongside relational normalization and vitals auditing."
    ],
    eTitle: "Month 1 Full-Stack Launch Readiness Auditor (Days 29–30)",
    eLanguage: 'javascript',
    eDesc: "Write `buildLaunchReleaseReport(input)` combining relational validation & batch deduplication (Day 29) with normalized state, CSP security, Core Web Vitals, and strict deployment gating (Day 30). `input` has `{ jobs, cspHeader, vitals, checks }`. (1) Keep only valid jobs (`id` non-empty trimmed string, `title` trimmed `>= 3`, `companyId` trimmed `>= 2`), normalize them into `{ byId, allIds }` preserving order without mutating `input.jobs`, and compute unique alphabetically sorted `uniqueCompanyIds`. (2) `cspSafe` is `true` iff `cspHeader` is a string containing `\"default-src 'self'\"` and NOT containing `'unsafe-eval'`. (3) `vitalsOk` is `true` iff `vitals` exists with `lcpMs <= 2500`, `inpMs <= 200`, and `cls <= 0.1`. (4) Count strict `=== true` passes across 5 gates: `checks?.typescriptCompiled`, `checks?.unitTestsPassed`, `checks?.databaseMigrationsApplied`, `cspSafe`, and `vitalsOk`; `score = Math.round((passed / 5) * 100)` and `approved = passed === 5 && allIds.length > 0`. Return `{ byId, allIds, uniqueCompanyIds, cspSafe, vitalsOk, score, approved }`.",
    eStarter: lines(
      "function buildLaunchReleaseReport(input) {",
      "  // Return { byId, allIds, uniqueCompanyIds, cspSafe, vitalsOk, score, approved }",
      "  return null;",
      "}"
    ),
    eHint: "const byId = {}; const allIds = []; const coSet = new Set(); for (const j of (input && input.jobs) || []) { if (j && typeof j.id === 'string' && j.id.trim().length > 0 && typeof j.title === 'string' && j.title.trim().length >= 3 && typeof j.companyId === 'string' && j.companyId.trim().length >= 2) { byId[j.id] = j; allIds.push(j.id); coSet.add(j.companyId); } } const uniqueCompanyIds = Array.from(coSet).sort(); const cspSafe = Boolean(input && typeof input.cspHeader === 'string' && input.cspHeader.includes(\"default-src 'self'\") && !input.cspHeader.includes('unsafe-eval')); const v = input && input.vitals; const vitalsOk = Boolean(v && v.lcpMs <= 2500 && v.inpMs <= 200 && v.cls <= 0.1); const c = (input && input.checks) || {}; const passed = [c.typescriptCompiled === true, c.unitTestsPassed === true, c.databaseMigrationsApplied === true, cspSafe, vitalsOk].filter(Boolean).length; const score = Math.round((passed / 5) * 100); return { byId, allIds, uniqueCompanyIds, cspSafe, vitalsOk, score, approved: passed === 5 && allIds.length > 0 };",
    eTest: lines(
      "if (typeof buildLaunchReleaseReport !== 'function') throw new Error('buildLaunchReleaseReport not found');",
      "const frozenJobs = Object.freeze([{ id: 'j1', title: 'React Dev', companyId: 'c2' }, { id: 'j2', title: 'UI Lead', companyId: 'c1' }, { id: 'j3', title: 'QA Eng', companyId: 'c2' }, { id: 'bad', title: 'Hi', companyId: 'c1' }]);",
      "const rClean = buildLaunchReleaseReport({ jobs: frozenJobs, cspHeader: \"default-src 'self'; script-src 'self'\", vitals: { lcpMs: 1400, inpMs: 90, cls: 0.04 }, checks: { typescriptCompiled: true, unitTestsPassed: true, databaseMigrationsApplied: true } });",
      "if (!rClean || Object.keys(rClean).length !== 7 || rClean.allIds.join(',') !== 'j1,j2,j3' || Object.keys(rClean.byId).length !== 3 || JSON.stringify(rClean.uniqueCompanyIds) !== '[\"c1\",\"c2\"]' || rClean.cspSafe !== true || rClean.vitalsOk !== true || rClean.score !== 100 || rClean.approved !== true || frozenJobs.length !== 4) throw new Error('Case 1 clean release should score 100 and approve without mutating jobs');",
      "const rEval = buildLaunchReleaseReport({ jobs: [{ id: 'j9', title: 'Staff Eng', companyId: 'c1' }], cspHeader: \"default-src 'self'; script-src 'self' 'unsafe-eval'\", vitals: { lcpMs: 2500, inpMs: 200, cls: 0.1 }, checks: { typescriptCompiled: 'yes', unitTestsPassed: true, databaseMigrationsApplied: true } });",
      "if (!rEval || rEval.cspSafe !== false || rEval.vitalsOk !== true || rEval.score !== 60 || rEval.approved !== false) throw new Error('Case 2 unsafe-eval + non-boolean yes check should score 60 and fail');",
      "const rSlow = buildLaunchReleaseReport({ jobs: [{ id: 'j4', title: 'Fullstack', companyId: 'c3' }], cspHeader: \"default-src 'self'\", vitals: { lcpMs: 2501, inpMs: 150, cls: 0.05 }, checks: { typescriptCompiled: true, unitTestsPassed: true, databaseMigrationsApplied: false } });",
      "if (!rSlow || rSlow.cspSafe !== true || rSlow.vitalsOk !== false || rSlow.score !== 60 || rSlow.approved !== false) throw new Error('Case 3 slow LCP + missing DB migration should score 60 and fail');",
      "const rMissing = buildLaunchReleaseReport({ jobs: [{ id: '   ', title: 'Valid Title', companyId: 'c1' }, { id: 'j5', title: 'DevOps', companyId: 'x' }, { id: 'j6', title: 'Data Eng', companyId: 'c4' }], cspHeader: 123, vitals: null, checks: { typescriptCompiled: true, unitTestsPassed: true, databaseMigrationsApplied: false } });",
      "if (!rMissing || rMissing.allIds.join(',') !== 'j6' || rMissing.cspSafe !== false || rMissing.vitalsOk !== false || rMissing.score !== 40 || rMissing.approved !== false) throw new Error('Case 4 null vitals, non-string cspHeader, and invalid jobs filtering failed');",
      "const rEmpty = buildLaunchReleaseReport({ jobs: [], cspHeader: \"default-src 'self'\", vitals: { lcpMs: 1200, inpMs: 80, cls: 0.02 }, checks: { typescriptCompiled: true, unitTestsPassed: true, databaseMigrationsApplied: true } });",
      "const rNull = buildLaunchReleaseReport(null);",
      "if (!rEmpty || rEmpty.score !== 100 || rEmpty.approved !== false || rEmpty.allIds.length !== 0 || !rNull || rNull.score !== 0 || rNull.approved !== false) throw new Error('Case 5 empty jobs (100, approved false) + null safety failed');"
    )
  },
  // ── BLOCK 7 (MONTH 2): Advanced React State Machines & Concurrency (Days 31–35) ──
  {
    title: "Inside React's Concurrent Engine: Fiber Trees, Double Buffering & Priority Lanes",
    desc: "Understand how React's Fiber reconciler keeps PinIT's 10,000-row job board responsive: linked Fiber nodes (child, sibling, return), double-buffering (current vs workInProgress), 5ms cooperative slicing, Priority Lanes (urgent, transition, idle), and the interruptible work loop.",
    syllabus: [
      "Comparing synchronous Stack recursion against React's interruptible Fiber reconciler inside a 16.67ms 60 FPS frame budget.",
      "Wiring Fiber node tree links ({ child, sibling, return: parent }) for pausable depth-first walks.",
      "Preventing torn UI with Double Buffering (current vs workInProgress trees) and atomic Commit swaps.",
      "Yielding cooperatively every ~5ms and classifying Priority Lanes (urgent, transition, idle).",
      "Walking a nested Fiber tree across multiple slices cleanly using child, sibling, and return pointers."
    ],
    eTitle: "Normalized Fiber Work Planner",
    eLanguage: 'javascript',
    eDesc: "Bridge Day 30's normalized store (`{ byId, allIds }`) with Day 31's Fiber pointers and priority lanes. Write `planFiberWork(store, updates)` where `updates` is an array of `{ id, laneId }`. Ignore any update whose `id` is absent from `store.byId`. Bucket valid `id`s into `{ urgent, transition, idle }` (lanes 1–2 urgent, 3–5 transition, 6+ idle) in arrival order, and build `links` as an array of `{ id, return: 'Root', child, sibling }` for each valid update where `child` comes from `store.byId[id].child` (or `null`) and `sibling` points to the next valid update's `id` (or `null` for the last).",
    eStarter: lines("function planFiberWork(store, updates) {", "  // Return { urgent, transition, idle, links }", "  return {};", "}"),
    eHint: "const urgent = [], transition = [], idle = [], valid = []; for (const u of updates || []) { if (store && store.byId && Object.prototype.hasOwnProperty.call(store.byId, u.id)) { valid.push(u); if (u.laneId <= 2) urgent.push(u.id); else if (u.laneId <= 5) transition.push(u.id); else idle.push(u.id); } } const links = valid.map((u, idx) => ({ id: u.id, return: 'Root', child: store.byId[u.id].child ?? null, sibling: idx + 1 < valid.length ? valid[idx + 1].id : null })); return { urgent, transition, idle, links };",
    eTest: lines(
      "if (typeof planFiberWork !== 'function') throw new Error('planFiberWork not found');",
      "const store = { byId: { j1: { child: 'Badge1' }, j2: { child: null }, j3: { child: 'Tag3' } }, allIds: ['j1', 'j2', 'j3'] };",
      "const p1 = planFiberWork(store, [{ id: 'j1', laneId: 1 }, { id: 'missing', laneId: 2 }, { id: 'j2', laneId: 4 }, { id: 'j3', laneId: 6 }]);",
      "if (!p1 || p1.urgent.join(',') !== 'j1' || p1.transition.join(',') !== 'j2' || p1.idle.join(',') !== 'j3') throw new Error('Lane grouping mismatch');",
      "if (!Array.isArray(p1.links) || p1.links.length !== 3 || p1.links[0].return !== 'Root' || p1.links[0].child !== 'Badge1' || p1.links[0].sibling !== 'j2' || p1.links[2].sibling !== null) throw new Error('Fiber links mismatch');",
      "const p2 = planFiberWork(store, [{ id: 'j2', laneId: 2 }, { id: 'j1', laneId: 5 }]);",
      "if (p2.urgent.join(',') !== 'j2' || p2.transition.join(',') !== 'j1' || p2.idle.length !== 0 || p2.links[0].child !== null || p2.links[0].sibling !== 'j1') throw new Error('Boundary lanes 2 and 5 mismatch');",
      "const p3 = planFiberWork(store, [{ id: 'ghost', laneId: 1 }]);",
      "if (p3.urgent.length !== 0 || p3.links.length !== 0) throw new Error('Unknown IDs must be ignored');",
      "const p4 = planFiberWork({ byId: {}, allIds: [] }, []);",
      "if (p4.urgent.length !== 0 || p4.transition.length !== 0 || p4.idle.length !== 0 || p4.links.length !== 0) throw new Error('Empty inputs should return empty buckets and links');"
    )
  },
  {
    title: "Keeping Typing Smooth with useTransition: Urgent vs Transition Updates & isPending",
    desc: "Separate urgent typing from interruptible 10,000-row filtering with useTransition and startTransition, classify urgent vs transition updates, render calm isPending feedback badges, and see how stale transitions get discarded.",
    syllabus: [
      "Splitting urgent controlled <input> updates from interruptible transition updates in React.",
      "Scheduling low-priority updates synchronously inside startTransition() with explicit priority descriptors.",
      "Designing calm, non-flickering loading indicators with isPending status badges.",
      "Watching React pause and discard superseded off-screen transitions during rapid typing bursts.",
      "Building a 2-step interruptible transition dispatcher with a stale-commit ticket guard."
    ],
    eTitle: "Transition Lane Batch Dispatcher",
    eLanguage: 'javascript',
    eDesc: "Combine Day 31's lane tiers with Day 32's `useTransition` urgent/transition split and pending feedback. Write `dispatchTransitionBatch(events)` processing `{ laneId, query, commit? }` items sequentially: urgent events (lanes 1–2) update `urgentQuery` immediately; transition events (lanes 3–5) with `commit` truthy finalize `transitionQuery` and clear `isPending`; non-commit transition events stage `transitionQuery`, set `isPending = true`, and increment `discardedCount` whenever replacing an already-pending draft. Ignore idle lanes (6+). Return `{ urgentQuery, transitionQuery, isPending, discardedCount, badge }` where `badge` is `'Updating (<transitionQuery>)...'` while pending else `'Synced'`.",
    eStarter: lines("function dispatchTransitionBatch(events) {", "  // Return { urgentQuery, transitionQuery, isPending, discardedCount, badge }", "  return {};", "}"),
    eHint: "let urgentQuery = '', transitionQuery = '', isPending = false, discardedCount = 0; for (const ev of events || []) { if (ev.laneId <= 2) { urgentQuery = ev.query; } else if (ev.laneId <= 5) { if (ev.commit) { transitionQuery = ev.query; isPending = false; } else { if (isPending) discardedCount++; transitionQuery = ev.query; isPending = true; } } } return { urgentQuery, transitionQuery, isPending, discardedCount, badge: isPending ? 'Updating (' + transitionQuery + ')...' : 'Synced' };",
    eTest: lines(
      "if (typeof dispatchTransitionBatch !== 'function') throw new Error('dispatchTransitionBatch not found');",
      "const b1 = dispatchTransitionBatch([{ laneId: 1, query: 'R' }, { laneId: 4, query: 'R' }, { laneId: 2, query: 'Re' }, { laneId: 4, query: 'Re' }]);",
      "if (!b1 || b1.urgentQuery !== 'Re' || b1.transitionQuery !== 'Re' || b1.isPending !== true || b1.discardedCount !== 1 || b1.badge !== 'Updating (Re)...') throw new Error('Rapid typing burst failed');",
      "const b2 = dispatchTransitionBatch([{ laneId: 1, query: 'React' }, { laneId: 3, query: 'Rea' }, { laneId: 5, query: 'React', commit: true }]);",
      "if (b2.urgentQuery !== 'React' || b2.transitionQuery !== 'React' || b2.isPending !== false || b2.discardedCount !== 0 || b2.badge !== 'Synced') throw new Error('Committed transition should sync cleanly');",
      "const b3 = dispatchTransitionBatch([{ laneId: 4, query: 'A' }, { laneId: 4, query: 'AB' }, { laneId: 4, query: 'ABC' }]);",
      "if (b3.discardedCount !== 2 || b3.transitionQuery !== 'ABC' || b3.badge !== 'Updating (ABC)...') throw new Error('Superseded transitions count mismatch');",
      "const b4 = dispatchTransitionBatch([{ laneId: 7, query: 'IdleOnly' }]);",
      "if (b4.urgentQuery !== '' || b4.transitionQuery !== '' || b4.isPending !== false || b4.badge !== 'Synced') throw new Error('Idle lane (>5) should not mutate urgent or transition state');"
    )
  },
  {
    title: "Smooth Consumer-Side Deferral: useDeferredValue, Stale Dimming, React.memo & Suspense",
    desc: "Defer heavy PinIT list updates at the receiving component with useDeferredValue, detect staleness and compute dimming opacity, prevent wasted urgent renders with React.memo reference bailouts, and keep Suspense UI steady during deferred updates.",
    syllabus: [
      "Choosing useDeferredValue vs useTransition and adaptive deferral vs fixed debouncing.",
      "Detecting stale renders with strict inequality (currentVal !== deferredVal) and calm opacity dimming.",
      "Preventing urgent child re-renders with React.memo shallow checks and reference-preserving filter bailouts.",
      "Preserving existing <Suspense> UI calmly dimmed during post-mount deferred updates.",
      "Tracing an end-to-end two-phase deferred search pipeline with stale draft discard."
    ],
    eTitle: "Deferred Suspense & Bailout Evaluator",
    eLanguage: 'javascript',
    eDesc: "Combine Day 32's pending badge with Day 33's consumer-side deferral, `React.memo` bailout, and `<Suspense>` continuity. Write `evaluateDeferredPanel(items, liveQuery, deferredQuery, prevDeferred, prevResult, hasMounted)`. Before first mount (`!hasMounted`), return `{ mode: 'SHOW_FALLBACK', isStale: false, opacity: 1.0, badge: 'Loading...', rows: prevResult }`. After mount, mark stale when `liveQuery` and `deferredQuery` differ (dimming `opacity` to `0.6`, `mode: 'DIMMED_STALE'`, `badge: 'Updating (<liveQuery>)...'`; otherwise `1.0`, `'SYNCED'`, `'Synced'`), and preserve the exact `prevResult` reference when `prevDeferred` equals `deferredQuery`, otherwise return a fresh filtered array of `items` containing `deferredQuery`.",
    eStarter: lines("function evaluateDeferredPanel(items, liveQuery, deferredQuery, prevDeferred, prevResult, hasMounted) {", "  // Return { mode, isStale, opacity, badge, rows }", "  return {};", "}"),
    eHint: "if (!hasMounted) return { mode: 'SHOW_FALLBACK', isStale: false, opacity: 1.0, badge: 'Loading...', rows: prevResult }; const isStale = liveQuery !== deferredQuery; const rows = prevDeferred === deferredQuery ? prevResult : items.filter(x => x.indexOf(deferredQuery) !== -1); return { mode: isStale ? 'DIMMED_STALE' : 'SYNCED', isStale, opacity: isStale ? 0.6 : 1.0, badge: isStale ? 'Updating (' + liveQuery + ')...' : 'Synced', rows };",
    eTest: lines(
      "if (typeof evaluateDeferredPanel !== 'function') throw new Error('evaluateDeferredPanel not found');",
      "const cache = ['React Dev'];",
      "const r0 = evaluateDeferredPanel(['React Dev', 'Go Lang'], 'Rea', 'Rea', 'Rea', cache, false);",
      "if (!r0 || r0.mode !== 'SHOW_FALLBACK' || r0.opacity !== 1.0 || r0.badge !== 'Loading...' || r0.rows !== cache) throw new Error('Initial mount should show fallback');",
      "const r1 = evaluateDeferredPanel(['React Dev', 'Go Lang'], 'React', 'Rea', 'Rea', cache, true);",
      "if (r1.mode !== 'DIMMED_STALE' || r1.isStale !== true || r1.opacity !== 0.6 || r1.badge !== 'Updating (React)...' || r1.rows !== cache) throw new Error('Stale pass must dim and bailout to prevResult');",
      "const src = ['React Dev', 'UI Dev', 'Go Lang'];",
      "const r2 = evaluateDeferredPanel(src, 'Dev', 'Dev', 'Rea', cache, true);",
      "if (r2.mode !== 'SYNCED' || r2.isStale !== false || r2.opacity !== 1.0 || r2.badge !== 'Synced' || r2.rows.length !== 2 || src.length !== 3) throw new Error('Synced pass must recompute rows cleanly');",
      "const r3 = evaluateDeferredPanel(src, 'Go', 'Go', 'Go', r2.rows, true);",
      "if (r3.isStale !== false || r3.rows !== r2.rows) throw new Error('Matching prevDeferred must bailout even when synced');"
    )
  },
  {
    title: "Predictable React State Machines: Eliminating Impossible States, useReducer & Monotonic Tokens",
    desc: "Eliminate impossible UI states and async race conditions by building Finite State Machines with useReducer, discriminated unions, strict state-first transition guards, AbortController cleanup, and monotonic request tokens.",
    syllabus: [
      "Killing Boolean Explosion with a single explicit status string.",
      "Designing Finite State Machines and building strict state-first (state, event) transition guards.",
      "Writing status-first useReducer logic paired with TypeScript discriminated unions.",
      "Handling async side effects with AbortController and strict monotonic request token guards.",
      "Unifying a 5-state async PinIT Data Grid FSM (idle, loading, success, empty, error)."
    ],
    eTitle: "Guarded Deferred Search FSM",
    eLanguage: 'javascript',
    eDesc: "Unite Day 33's stale dimming opacity with Day 34's status-first FSM and monotonic token guard. Write `reduceSearchMachine(state, event)` for `state` `{ status, token, rows, opacity }` (`'idle' | 'loading' | 'success' | 'empty' | 'error'`). Switch on `state.status` first: from any settled state (`'idle'`, `'success'`, `'empty'`, `'error'`), `'FETCH'` moves to `'loading'`, increments `token`, dims `opacity` to `0.6`, and keeps `rows`. While `'loading'`, `'RESOLVE'` or `'FAIL'` only commits if `event.token` strictly matches `state.token`: `'RESOLVE'` restores `opacity` to `1.0` and enters `'empty'` for zero rows or `'success'` otherwise; `'FAIL'` restores `1.0` and enters `'error'`. Return the exact `state` reference for any illegal or stale event.",
    eStarter: lines("function reduceSearchMachine(state, event) {", "  // Status-first FSM with monotonic token guard", "  return state;", "}"),
    eHint: "switch (state.status) { case 'idle': case 'success': case 'empty': case 'error': if (event.type === 'FETCH') return { status: 'loading', token: state.token + 1, rows: state.rows, opacity: 0.6 }; return state; case 'loading': if (event.token !== state.token) return state; if (event.type === 'RESOLVE') return { status: event.rows.length === 0 ? 'empty' : 'success', token: state.token, rows: event.rows, opacity: 1.0 }; if (event.type === 'FAIL') return { status: 'error', token: state.token, rows: state.rows, opacity: 1.0 }; return state; default: return state; }",
    eTest: lines(
      "if (typeof reduceSearchMachine !== 'function') throw new Error('reduceSearchMachine not found');",
      "const s0 = { status: 'idle', token: 0, rows: ['Cached'], opacity: 1.0 };",
      "if (reduceSearchMachine(s0, { type: 'RESOLVE', token: 0, rows: ['Bad'] }) !== s0) throw new Error('Illegal IDLE+RESOLVE must return exact state reference');",
      "const s1 = reduceSearchMachine(s0, { type: 'FETCH' });",
      "if (s1.status !== 'loading' || s1.token !== 1 || s1.opacity !== 0.6 || s1.rows[0] !== 'Cached') throw new Error('FETCH from idle failed');",
      "if (reduceSearchMachine(s1, { type: 'FETCH' }) !== s1) throw new Error('Duplicate FETCH while loading must be ignored');",
      "if (reduceSearchMachine(s1, { type: 'RESOLVE', token: 0, rows: ['Stale'] }) !== s1) throw new Error('Stale token must be rejected');",
      "if (reduceSearchMachine(s1, { type: 'RESOLVE', token: '1', rows: ['Str'] }) !== s1) throw new Error('Strict === token check required');",
      "const s2 = reduceSearchMachine(s1, { type: 'RESOLVE', token: 1, rows: [] });",
      "if (s2.status !== 'empty' || s2.opacity !== 1.0 || s2.rows.length !== 0) throw new Error('Zero rows should route to empty');",
      "const s3 = reduceSearchMachine(s2, { type: 'FETCH' });",
      "const s4 = reduceSearchMachine(s3, { type: 'RESOLVE', token: 2, rows: ['Stripe'] });",
      "if (s4.status !== 'success' || s4.opacity !== 1.0 || s4.rows[0] !== 'Stripe') throw new Error('Non-empty resolve should route to success');",
      "const s5 = reduceSearchMachine(reduceSearchMachine(s4, { type: 'FETCH' }), { type: 'FAIL', token: 3 });",
      "if (s5.status !== 'error' || s5.opacity !== 1.0) throw new Error('FAIL with active token should route to error');"
    )
  },
  {
    title: "Milestone 6: PinIT 10,000-Row Concurrent Data Grid, Virtual Windowing & 60 FPS Audit",
    desc: "Unite Block 7's Fiber slicing, useTransition, useDeferredValue, and 5-state FSM into PinIT's 10,000-row HyperGrid, compute visible DOM slices with virtual windowing, and verify 60 FPS frame budgets deterministically.",
    syllabus: [
      "Decoupling urgent search typing from queued 10,000-row filtering in PinIT HyperGrid.",
      "Governing idle, filtering, sorting, and error cleanly via a pure status-first FSM with monotonic tokens.",
      "Implementing interruptible chunked filtering with mid-flight activeJobId preemption.",
      "Calculating visible DOM windows with scroll offsets, row height, viewport height, and overscan clamping.",
      "Auditing strict < 16.6ms 60 FPS frame budgets deterministically without flaky wall-clock timers."
    ],
    eTitle: "HyperGrid FSM Viewport & 60 FPS Frame",
    eLanguage: 'javascript',
    eDesc: "Combine Day 34's FSM state with Day 35's virtual windowing and 60 FPS latency audit. Write `buildHyperGridFrame(machineState, scrollTop, rowHeight, viewportHeight, overscan, elapsedMs)` where `machineState` is `{ status, rows }`. Compute floored `startIndex` (clamped at minimum `0`) and `endIndex` with `overscan`, slice inclusive `visibleRows` (`[]` if `status === 'error'`), dim `opacity` to `0.6` while `status === 'filtering'` (else `1.0`), and set `frameStatus` to `'pass'` strictly below `16.6` ms or `'jank'` otherwise.",
    eStarter: lines("function buildHyperGridFrame(machineState, scrollTop, rowHeight, viewportHeight, overscan, elapsedMs) {", "  // Return { status, startIndex, endIndex, visibleRows, opacity, frameStatus }", "  return {};", "}"),
    eHint: "const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan); const endIndex = Math.floor((scrollTop + viewportHeight) / rowHeight) + overscan; const visibleRows = machineState.status === 'error' ? [] : machineState.rows.slice(startIndex, endIndex + 1); const opacity = machineState.status === 'filtering' ? 0.6 : 1.0; const frameStatus = elapsedMs < 16.6 ? 'pass' : 'jank'; return { status: machineState.status, startIndex, endIndex, visibleRows, opacity, frameStatus };",
    eTest: lines(
      "if (typeof buildHyperGridFrame !== 'function') throw new Error('buildHyperGridFrame not found');",
      "const rows = Array.from({ length: 20 }, (_, i) => 'Row-' + i);",
      "const f1 = buildHyperGridFrame({ status: 'idle', rows }, 400, 40, 200, 2, 4.2);",
      "if (!f1 || f1.startIndex !== 8 || f1.endIndex !== 17 || f1.visibleRows.length !== 10 || f1.visibleRows[0] !== 'Row-8' || f1.opacity !== 1.0 || f1.frameStatus !== 'pass') throw new Error('Standard idle slice failed');",
      "const f2 = buildHyperGridFrame({ status: 'filtering', rows }, 40, 40, 200, 3, 16.6);",
      "if (f2.startIndex !== 0 || f2.endIndex !== 9 || f2.opacity !== 0.6 || f2.frameStatus !== 'jank') throw new Error('Filtering overscan clamp and 16.6ms boundary failed');",
      "const f3 = buildHyperGridFrame({ status: 'error', rows }, 0, 40, 100, 1, 16.5);",
      "if (f3.visibleRows.length !== 0 || f3.opacity !== 1.0 || f3.frameStatus !== 'pass') throw new Error('Error state must yield empty visibleRows');",
      "const f4 = buildHyperGridFrame({ status: 'idle', rows }, 415, 40, 200, 0, 22.0);",
      "if (f4.startIndex !== 10 || f4.endIndex !== 15 || f4.visibleRows[0] !== 'Row-10' || f4.frameStatus !== 'jank') throw new Error('Partial scroll floor check failed');"
    )
  },
  // ── BLOCK 8 (MONTH 2): Frame Budget, Lane Scheduling & 10,000-Node Visual Graph Filter (Days 36–40) ──
  {
    title: "The 16.66ms Frame Budget: Cooperative Yielding, MessageChannel & 5ms Time Slicing",
    desc: "Measure 60 FPS frame headroom under a 16.66ms budget, understand why nested setTimeout 4ms clamping and microtasks hurt smooth rendering, yield cleanly via MessageChannel macro-tasks, and enforce 5ms cooperative slices.",
    syllabus: [
      "Auditing 16.66ms 60 FPS frame headroom and floating-point precision cleanly.",
      "Understanding why Promise microtasks starve paint and nested setTimeout (> 5 levels) incurs 4ms clamping.",
      "Scheduling zero-clamp macro-task yields using MessageChannel (port1 & port2).",
      "Enforcing ~5ms cooperative slices across 60Hz and 120Hz screens with elapsed-time slice guards.",
      "Uniting MessageChannel yielding, slice guards, and frame auditing in PinIT's Cooperative Task Scheduler."
    ],
    eTitle: "Viewport Slice + Cooperative 5ms Scheduler (Days 35–36)",
    eLanguage: 'javascript',
    eDesc: "Combine Day 35's virtual viewport slicing with Day 36's cooperative time slicing and 16.66ms frame budget auditing. Write `evaluateCooperativeSlice(rows, viewport, tasks, sliceLimitMs = 5)` without mutating `rows` or `tasks`. Using `viewport` (`{ scrollTop, rowHeight, viewportHeight, overscan }`), compute floored `startIndex` (clamped at `0`) and inclusive `endIndex` including `overscan`, and extract `visibleRows` clamped to `rows.length`. Run one cooperative slice starting at `clockMs = 0`: execute tasks sequentially while `clockMs` remains strictly under `sliceLimitMs`, summing each task's `ms` and recording `task.name` in `completedTasks`. Round `sliceElapsedMs` to 2 decimal places (`+val.toFixed(2)`), compute `remainingCount`, mark `isJank` true if slice time exceeds `16.66` ms, calculate clamped non-negative `headroom` out of `16.66` ms (rounded to 2 decimals), set `shouldYield` true when tasks remain, and classify `status` as `'JANK_OVERRUN'` if janky, `'YIELDED_PAINT'` if yielding cleanly, or `'COMPLETED'` otherwise. Return `{ startIndex, endIndex, visibleRows, completedTasks, remainingCount, sliceElapsedMs, isJank, headroom, shouldYield, status }`.",
    eStarter: lines("function evaluateCooperativeSlice(rows, viewport, tasks, sliceLimitMs = 5) {", "  // Compute virtual slice (startIndex, endIndex, visibleRows) and run one cooperative slice with frame budget audit (COMPLETED, YIELDED_PAINT, or JANK_OVERRUN)", "  return null;", "}"),
    eHint: "const startIndex = Math.max(0, Math.floor(viewport.scrollTop / viewport.rowHeight) - viewport.overscan); const endIndex = Math.floor((viewport.scrollTop + viewport.viewportHeight) / viewport.rowHeight) + viewport.overscan; const visibleRows = rows.slice(startIndex, Math.min(rows.length, endIndex + 1)); const completedTasks = []; let clockMs = 0; let idx = 0; while (idx < tasks.length && clockMs < sliceLimitMs) { clockMs += tasks[idx].ms; completedTasks.push(tasks[idx].name); idx += 1; } const sliceElapsedMs = +clockMs.toFixed(2); const remainingCount = tasks.length - completedTasks.length; const isJank = sliceElapsedMs > 16.66; const headroom = Math.max(0, +(16.66 - sliceElapsedMs).toFixed(2)); const shouldYield = remainingCount > 0; const status = isJank ? 'JANK_OVERRUN' : (shouldYield ? 'YIELDED_PAINT' : 'COMPLETED'); return { startIndex, endIndex, visibleRows, completedTasks, remainingCount, sliceElapsedMs, isJank, headroom, shouldYield, status };",
    eTest: lines(
      "if (typeof evaluateCooperativeSlice !== 'function') throw new Error('evaluateCooperativeSlice not found');",
      "const rows25 = Object.freeze(Array.from({ length: 25 }, (_, i) => 'Row-' + i));",
      "const tYield = Object.freeze([Object.freeze({ name: 'Parse', ms: 2 }), Object.freeze({ name: 'Filter', ms: 4 }), Object.freeze({ name: 'Facets', ms: 3 })]);",
      "const r1 = evaluateCooperativeSlice(rows25, { scrollTop: 415, rowHeight: 40, viewportHeight: 200, overscan: 2 }, tYield);",
      "if (!r1 || r1.startIndex !== 8 || r1.endIndex !== 17 || r1.visibleRows.length !== 10 || r1.visibleRows[0] !== 'Row-8' || r1.visibleRows[9] !== 'Row-17' || r1.completedTasks.join(',') !== 'Parse,Filter' || r1.remainingCount !== 1 || r1.sliceElapsedMs !== 6 || r1.isJank !== false || r1.headroom !== 10.66 || r1.shouldYield !== true || r1.status !== 'YIELDED_PAINT') throw new Error('Case 1 partial scroll + yielded slice failed');",
      "const tExact5 = Object.freeze([Object.freeze({ name: 'Index', ms: 5 }), Object.freeze({ name: 'Sort', ms: 2 })]);",
      "const r2 = evaluateCooperativeSlice(rows25, { scrollTop: 40, rowHeight: 40, viewportHeight: 200, overscan: 3 }, tExact5, 5);",
      "if (!r2 || r2.startIndex !== 0 || r2.endIndex !== 9 || r2.visibleRows.length !== 10 || r2.visibleRows[0] !== 'Row-0' || r2.completedTasks.join(',') !== 'Index' || r2.remainingCount !== 1 || r2.sliceElapsedMs !== 5 || r2.headroom !== 11.66 || r2.shouldYield !== true || r2.status !== 'YIELDED_PAINT') throw new Error('Case 2 near-top clamp + exact 5ms boundary yield failed');",
      "const r3 = evaluateCooperativeSlice(rows25.slice(0, 5), { scrollTop: 0, rowHeight: 40, viewportHeight: 200, overscan: 2 }, Object.freeze([{ name: 'Paint', ms: 3.1 }, { name: 'Commit', ms: 2.0 }]), 8);",
      "if (!r3 || r3.startIndex !== 0 || r3.endIndex !== 7 || r3.visibleRows.length !== 5 || r3.completedTasks.join(',') !== 'Paint,Commit' || r3.remainingCount !== 0 || r3.sliceElapsedMs !== 5.1 || typeof r3.headroom !== 'number' || r3.headroom !== 11.56 || r3.isJank !== false || r3.shouldYield !== false || r3.status !== 'COMPLETED') throw new Error('Case 3 clamped short list + COMPLETED float rounding failed');",
      "const r4 = evaluateCooperativeSlice(rows25, { scrollTop: 250, rowHeight: 50, viewportHeight: 300, overscan: 0 }, Object.freeze([{ name: 'EdgeFrame', ms: 16.66 }]), 5);",
      "if (!r4 || r4.startIndex !== 5 || r4.endIndex !== 11 || r4.visibleRows.length !== 7 || r4.sliceElapsedMs !== 16.66 || r4.isJank !== false || r4.headroom !== 0 || r4.shouldYield !== false || r4.status !== 'COMPLETED') throw new Error('Case 4 exact 16.66ms boundary should be COMPLETED without jank');",
      "const r5 = evaluateCooperativeSlice(rows25, { scrollTop: 250, rowHeight: 50, viewportHeight: 300, overscan: 0 }, Object.freeze([{ name: 'SlowBlock', ms: 16.67 }, { name: 'Tail', ms: 2 }]), 5);",
      "if (!r5 || r5.sliceElapsedMs !== 16.67 || r5.isJank !== true || r5.headroom !== 0 || r5.remainingCount !== 1 || r5.shouldYield !== true || r5.status !== 'JANK_OVERRUN') throw new Error('Case 5 16.67ms overrun should flag JANK_OVERRUN');",
      "const r6 = evaluateCooperativeSlice([], { scrollTop: 0, rowHeight: 40, viewportHeight: 100, overscan: 2 }, [], 5);",
      "if (!r6 || r6.startIndex !== 0 || r6.endIndex !== 4 || r6.visibleRows.length !== 0 || r6.completedTasks.length !== 0 || r6.remainingCount !== 0 || r6.sliceElapsedMs !== 0 || r6.headroom !== 16.66 || r6.shouldYield !== false || r6.status !== 'COMPLETED' || r6 === r1) throw new Error('Case 6 empty rows & empty tasks failed');"
    )
  },
  {
    title: "Lane Priority Architecture: Bitmask Priority Scheduling (Sync, Continuous, Default, Idle Lanes)",
    desc: "Master React's 31-bit Lane priority architecture: check lane membership with hasLane, classify Sync through Idle priority tiers, isolate the highest-priority bit via two's complement (lanes & -lanes), prevent starvation through deadline escalation, and run a complete bitmask lane scheduler.",
    syllabus: [
      "Replacing scalar priorities with O(1) 31-bit integer bitmasks and hasLane membership checks.",
      "Classifying React's Sync, InputContinuous, Default, Transition, Retry, and Idle lane tiers.",
      "Extracting the lowest-valued highest-priority active bit via two's complement (lanes & -lanes).",
      "Preventing priority starvation using expiration deadlines and synchronous escalation.",
      "Uniting lane merging, isolation, escalation, and clearing in PinIT's Bitmask Lane Scheduler."
    ],
    eTitle: "Cooperative Time-Slice & Bitmask Lane Dispatcher (Days 36–37)",
    eLanguage: 'javascript',
    eDesc: "Combine Day 36's cooperative slice auditing with Day 37's bitmask lane dispatcher and starvation escalation without mutating `deadlines`. Write `dispatchNextLane(pendingLanes, deadlines, sliceStartMs, nowMs, sliceLimitMs = 5)`. Compute elapsed time since `sliceStartMs` rounded to at most 2 decimal places as a number (`sliceElapsedMs`), `shouldYield` (`true` when elapsed time reaches or exceeds `sliceLimitMs`), `isJank` (`true` strictly above `16.66` ms), `headroom` (remaining `16.66` ms frame budget rounded to 2 decimal places as a number and floored at `0`), and `hasSync` (`true` when the Sync bit `1` is active in `pendingLanes`). Scan every active bit in `pendingLanes` and include it in an `expiredLanes` bitmask whenever `deadlines` defines a deadline for that bit that `nowMs` has reached or passed. When `pendingLanes` equals `0`, return `chosenLane: 0`, `nextPendingLanes: 0`, `expiredLanes: 0`, `escalated: false`, `hasSync: false`, and `status: 'IDLE'` along with the slice audit metrics. Otherwise set `escalated` to whether `expiredLanes` is non-zero, and select the lowest-valued (highest-priority) active bit from `expiredLanes` when escalated or from `pendingLanes` otherwise. If `shouldYield` is `true`, `escalated` is `false`, and the candidate is not Sync (`1`), defer execution for paint (`chosenLane: 0`, `nextPendingLanes: pendingLanes`, `status: 'YIELDED_FOR_PAINT'`). Otherwise dispatch that candidate as `chosenLane`, clear only its bit to form `nextPendingLanes`, and set `status` to `'DISPATCHED_EXPIRED'` when escalated or `'DISPATCHED'` otherwise. Return `{ chosenLane, nextPendingLanes, expiredLanes, escalated, hasSync, shouldYield, sliceElapsedMs, isJank, headroom, status }`.",
    eStarter: lines(
      "function dispatchNextLane(pendingLanes, deadlines, sliceStartMs, nowMs, sliceLimitMs = 5) {",
      "  // Audit slice budget, detect expired lanes, isolate lowest active bit, defer non-sync non-expired work on yield, and return status (IDLE, YIELDED_FOR_PAINT, DISPATCHED, or DISPATCHED_EXPIRED)",
      "  return null;",
      "}"
    ),
    eHint: "const sliceElapsedMs = +(nowMs - sliceStartMs).toFixed(2); const shouldYield = (nowMs - sliceStartMs) >= sliceLimitMs; const isJank = sliceElapsedMs > 16.66; const headroom = Math.max(0, +(16.66 - sliceElapsedMs).toFixed(2)); const hasSync = (pendingLanes & 1) !== 0; let expiredLanes = 0; let scan = pendingLanes; while (scan !== 0) { const bit = scan & -scan; if (deadlines && deadlines[bit] !== undefined && nowMs >= deadlines[bit]) { expiredLanes = expiredLanes | bit; } scan = scan & ~bit; } if (pendingLanes === 0) { return { chosenLane: 0, nextPendingLanes: 0, expiredLanes: 0, escalated: false, hasSync: false, shouldYield, sliceElapsedMs, isJank, headroom, status: 'IDLE' }; } const escalated = expiredLanes !== 0; const candidate = escalated ? (expiredLanes & -expiredLanes) : (pendingLanes & -pendingLanes); if (shouldYield && !escalated && candidate !== 1) { return { chosenLane: 0, nextPendingLanes: pendingLanes, expiredLanes, escalated: false, hasSync, shouldYield, sliceElapsedMs, isJank, headroom, status: 'YIELDED_FOR_PAINT' }; } return { chosenLane: candidate, nextPendingLanes: pendingLanes & ~candidate, expiredLanes, escalated, hasSync, shouldYield, sliceElapsedMs, isJank, headroom, status: escalated ? 'DISPATCHED_EXPIRED' : 'DISPATCHED' };",
    eTest: lines(
      "if (typeof dispatchNextLane !== 'function') throw new Error('dispatchNextLane not found');",
      "const dl1 = Object.freeze({ 2: 450, 8: 1000 });",
      "const r1 = dispatchNextLane(0b1010, dl1, 100, 103, 5);",
      "if (!r1 || r1.chosenLane !== 2 || r1.nextPendingLanes !== 8 || r1.expiredLanes !== 0 || r1.escalated !== false || r1.hasSync !== false || r1.shouldYield !== false || r1.sliceElapsedMs !== 3 || r1.isJank !== false || r1.headroom !== 13.66 || r1.status !== 'DISPATCHED') throw new Error('Case 1 continuous lane dispatch failed');",
      "const dl2 = Object.freeze({ 2: 1250, 8: 1000 });",
      "const r2 = dispatchNextLane(0b1010, dl2, 1096, 1100);",
      "if (!r2 || r2.chosenLane !== 8 || r2.nextPendingLanes !== 2 || r2.expiredLanes !== 8 || r2.escalated !== true || r2.hasSync !== false || r2.shouldYield !== false || r2.sliceElapsedMs !== 4 || r2.headroom !== 12.66 || r2.status !== 'DISPATCHED_EXPIRED') throw new Error('Case 2 starvation escalation (lane 8 beats lane 2) failed');",
      "const r3 = dispatchNextLane(0b1100, Object.freeze({ 4: 500, 8: 1000 }), 100, 105, 5);",
      "if (!r3 || r3.chosenLane !== 0 || r3.nextPendingLanes !== 0b1100 || r3.expiredLanes !== 0 || r3.escalated !== false || r3.hasSync !== false || r3.shouldYield !== true || r3.sliceElapsedMs !== 5 || r3.isJank !== false || r3.headroom !== 11.66 || r3.status !== 'YIELDED_FOR_PAINT') throw new Error('Case 3 exact 5ms slice yield for non-sync failed');",
      "const r4 = dispatchNextLane(0b1001, Object.freeze({ 1: 500, 8: 1000 }), 100, 106, 5);",
      "if (!r4 || r4.chosenLane !== 1 || r4.nextPendingLanes !== 8 || r4.expiredLanes !== 0 || r4.escalated !== false || r4.hasSync !== true || r4.shouldYield !== true || r4.sliceElapsedMs !== 6 || r4.headroom !== 10.66 || r4.status !== 'DISPATCHED') throw new Error('Case 4 SyncLane must bypass yield when not expired');",
      "const r5 = dispatchNextLane(0b1010, Object.freeze({ 2: 1250, 8: 1000 }), 1080, 1100, 5);",
      "if (!r5 || r5.chosenLane !== 8 || r5.nextPendingLanes !== 2 || r5.expiredLanes !== 8 || r5.escalated !== true || r5.shouldYield !== true || r5.sliceElapsedMs !== 20 || r5.isJank !== true || r5.headroom !== 0 || r5.status !== 'DISPATCHED_EXPIRED') throw new Error('Case 5 expired lane must bypass yield even at 20ms jank');",
      "const r6 = dispatchNextLane(0, dl1, 500, 507, 8);",
      "if (!r6 || r6.chosenLane !== 0 || r6.nextPendingLanes !== 0 || r6.expiredLanes !== 0 || r6.escalated !== false || r6.hasSync !== false || r6.shouldYield !== false || r6.sliceElapsedMs !== 7 || r6.headroom !== 9.66 || r6.status !== 'IDLE' || r6 === r1) throw new Error('Case 6 NoLanes IDLE check failed');"
    )
  },
  {
    title: "Non-Urgent Updates with useTransition: Preventing UI Freezes on Heavy State Computations",
    desc: "Master React's useTransition hook: split urgent SyncLane typing from interruptible TransitionLane rendering, style calm optimistic feedback with getOptimisticStyle, compute saved work via auditPreemption, prevent multi-tab visual tearing with atomic commits, and apply production useTransition guardrails.",
    syllabus: [
      "Splitting urgent SyncLane input state from interruptible TransitionLane work with useTransition.",
      "Delivering calm optimistic feedback via isPending and getOptimisticStyle without blank spinners.",
      "Aborting superseded transitions mid-flight and measuring saved CPU work via auditPreemption.",
      "Preventing multi-tab visual tearing through off-screen Fiber builds and atomic commits.",
      "Enforcing production useTransition guardrails for controlled inputs, async callbacks, and Web Workers."
    ],
    eTitle: "Bitmask Priority & useTransition Coordinator (Days 37–38)",
    eLanguage: 'javascript',
    eDesc: "Combine Day 37's bitmask lane operations (Sync bit `1`, Transition bit `8`, urgent lanes below `8`, background lanes above `8`) with Day 38's preemption audit and optimistic styling without mutating `activeTask` or `event`. Write `coordinateTransitionLane(pendingLanes, activeTask, event)`. Always build a fresh `style` object `{ opacity, cursor, isUpdating }` from `isPending` (`0.6`, `'progress'`, `true` when pending; `1.0`, `'default'`, `false` when idle) and copy `activeTask` whenever preserving it. When `event.type` is `'URGENT_QUERY'` (with `query` and `totalUnits`): activate both Sync (`1`) and Transition (`8`) in `pendingLanes` and isolate the lowest active bit as `highestLane` (`1`); set `shouldAbort` to `true` only when `activeTask` is non-null with a `query` differing from `event.query`, setting `savedUnits` to remaining units (`total` minus `done`) if aborted or `0` otherwise; set `nextTask` to `{ query: event.query, total: event.totalUnits, done: 0 }` when starting fresh or aborting, or a shallow copy of `activeTask` otherwise; clear Sync (`1`) to produce `nextPendingLanes`, set `isPending` from whether bit `8` remains active in `nextPendingLanes`, and set `status` to `'PREEMPTED_PENDING'` if aborted or `'TRANSITION_PENDING'` otherwise. When `event.type` is `'WORK_SLICE'` (with optional `lane` defaulting to `0` and `units` defaulting to `0`): activate `lane` into `pendingLanes`, isolate the lowest active bit as `highestLane`, and set `shouldAbort: false` and `savedUnits: 0`. If `highestLane` is `0`, return `nextPendingLanes: 0`, copied `nextTask` (or `null`), `isPending: false`, and `status: 'IDLE'`. If `highestLane` is below `8`, clear that bit into `nextPendingLanes`, preserve a copy of `activeTask`, derive `isPending` from bit `8`, and set `status: 'URGENT_PREEMPTED_SLICE'`. If `highestLane` equals `8`, advance `done` by `units` capped at `total`; if `activeTask` is `null` or `done` reaches `total`, clear bit `8` into `nextPendingLanes`, set `nextTask: null`, `isPending: false`, and `status: 'COMMITTED'`, otherwise keep bit `8` active in `nextPendingLanes`, update `done` on a fresh copy of `activeTask`, set `isPending: true`, and set `status: 'TRANSITION_PENDING'`. If `highestLane` is above `8`, clear that bit into `nextPendingLanes`, preserve a copy of `activeTask`, derive `isPending` from bit `8`, and set `status: 'IDLE_WORK_DONE'`. Return `{ nextPendingLanes, highestLane, nextTask, shouldAbort, savedUnits, isPending, style, status }`.",
    eStarter: lines(
      "function coordinateTransitionLane(pendingLanes, activeTask, event) {",
      "  // Handle URGENT_QUERY (PREEMPTED_PENDING / TRANSITION_PENDING) and WORK_SLICE (IDLE / URGENT_PREEMPTED_SLICE / COMMITTED / TRANSITION_PENDING / IDLE_WORK_DONE) immutably with optimistic style",
      "  return null;",
      "}"
    ),
    eHint: "const makeStyle = (p) => ({ opacity: p ? 0.6 : 1.0, cursor: p ? 'progress' : 'default', isUpdating: p }); if (event.type === 'URGENT_QUERY') { const merged = pendingLanes | 1 | 8; const highestLane = merged & -merged; const shouldAbort = activeTask !== null && activeTask.query !== event.query; const savedUnits = shouldAbort ? (activeTask.total - activeTask.done) : 0; const nextTask = (!activeTask || shouldAbort) ? { query: event.query, total: event.totalUnits, done: 0 } : { ...activeTask }; const nextPendingLanes = merged & ~1; const isPending = (nextPendingLanes & 8) !== 0; return { nextPendingLanes, highestLane, nextTask, shouldAbort, savedUnits, isPending, style: makeStyle(isPending), status: shouldAbort ? 'PREEMPTED_PENDING' : 'TRANSITION_PENDING' }; } const merged = pendingLanes | (event.lane || 0); const highestLane = merged & -merged; if (highestLane === 0) { return { nextPendingLanes: 0, highestLane: 0, nextTask: activeTask ? { ...activeTask } : null, shouldAbort: false, savedUnits: 0, isPending: false, style: makeStyle(false), status: 'IDLE' }; } if (highestLane < 8) { const nextPendingLanes = merged & ~highestLane; const isPending = (nextPendingLanes & 8) !== 0; return { nextPendingLanes, highestLane, nextTask: activeTask ? { ...activeTask } : null, shouldAbort: false, savedUnits: 0, isPending, style: makeStyle(isPending), status: 'URGENT_PREEMPTED_SLICE' }; } if (highestLane === 8) { const done = activeTask ? Math.min(activeTask.total, activeTask.done + (event.units || 0)) : 0; if (!activeTask || done >= activeTask.total) { const nextPendingLanes = merged & ~8; return { nextPendingLanes, highestLane, nextTask: null, shouldAbort: false, savedUnits: 0, isPending: false, style: makeStyle(false), status: 'COMMITTED' }; } return { nextPendingLanes: merged, highestLane, nextTask: { ...activeTask, done }, shouldAbort: false, savedUnits: 0, isPending: true, style: makeStyle(true), status: 'TRANSITION_PENDING' }; } const nextPendingLanes = merged & ~highestLane; const isPending = (nextPendingLanes & 8) !== 0; return { nextPendingLanes, highestLane, nextTask: activeTask ? { ...activeTask } : null, shouldAbort: false, savedUnits: 0, isPending, style: makeStyle(isPending), status: 'IDLE_WORK_DONE' };",
    eTest: lines(
      "if (typeof coordinateTransitionLane !== 'function') throw new Error('coordinateTransitionLane not found');",
      "const r1 = coordinateTransitionLane(16, null, { type: 'URGENT_QUERY', query: 'R', totalUnits: 100 });",
      "if (!r1 || r1.nextPendingLanes !== 24 || r1.highestLane !== 1 || r1.shouldAbort !== false || r1.savedUnits !== 0 || r1.isPending !== true || r1.style.opacity !== 0.6 || r1.style.cursor !== 'progress' || r1.style.isUpdating !== true || r1.nextTask.query !== 'R' || r1.nextTask.done !== 0 || r1.status !== 'TRANSITION_PENDING') throw new Error('Case 1 initial URGENT_QUERY failed');",
      "const active30 = Object.freeze({ query: 'R', total: 100, done: 30 });",
      "const r2 = coordinateTransitionLane(24, active30, { type: 'URGENT_QUERY', query: 'React', totalUnits: 120 });",
      "if (!r2 || r2.nextPendingLanes !== 24 || r2.highestLane !== 1 || r2.shouldAbort !== true || r2.savedUnits !== 70 || r2.nextTask === active30 || r2.nextTask.query !== 'React' || r2.nextTask.total !== 120 || r2.nextTask.done !== 0 || r2.isPending !== true || r2.style.opacity !== 0.6 || r2.status !== 'PREEMPTED_PENDING') throw new Error('Case 2 preempted URGENT_QUERY failed');",
      "const r3 = coordinateTransitionLane(24, active30, { type: 'URGENT_QUERY', query: 'R', totalUnits: 100 });",
      "if (!r3 || r3.shouldAbort !== false || r3.savedUnits !== 0 || r3.nextTask === active30 || r3.nextTask.done !== 30 || r3.status !== 'TRANSITION_PENDING') throw new Error('Case 3 same-query URGENT_QUERY must preserve done progress immutably');",
      "const r4 = coordinateTransitionLane(24, active30, { type: 'WORK_SLICE', lane: 2, units: 50 });",
      "if (!r4 || r4.highestLane !== 2 || r4.nextPendingLanes !== 24 || r4.nextTask === active30 || r4.nextTask.done !== 30 || r4.isPending !== true || r4.style.opacity !== 0.6 || r4.status !== 'URGENT_PREEMPTED_SLICE') throw new Error('Case 4 ContinuousLane (2) preempting Transition (8) failed');",
      "const r5 = coordinateTransitionLane(24, active30, { type: 'WORK_SLICE', lane: 0, units: 35 });",
      "if (!r5 || r5.highestLane !== 8 || r5.nextPendingLanes !== 24 || r5.nextTask === active30 || r5.nextTask.done !== 65 || r5.isPending !== true || r5.style.cursor !== 'progress' || r5.status !== 'TRANSITION_PENDING') throw new Error('Case 5 partial TransitionLane slice failed');",
      "const r6 = coordinateTransitionLane(24, Object.freeze({ query: 'React', total: 100, done: 65 }), { type: 'WORK_SLICE', lane: 0, units: 35 });",
      "if (!r6 || r6.highestLane !== 8 || r6.nextPendingLanes !== 16 || r6.nextTask !== null || r6.isPending !== false || r6.style.opacity !== 1.0 || r6.style.cursor !== 'default' || r6.style.isUpdating !== false || r6.status !== 'COMMITTED') throw new Error('Case 6 exact COMMITTED transition failed');",
      "const r7 = coordinateTransitionLane(16, null, { type: 'WORK_SLICE', lane: 0, units: 10 });",
      "if (!r7 || r7.highestLane !== 16 || r7.nextPendingLanes !== 0 || r7.isPending !== false || r7.style.opacity !== 1.0 || r7.status !== 'IDLE_WORK_DONE') throw new Error('Case 7 IdleLane drain failed');",
      "const r8 = coordinateTransitionLane(0, null, { type: 'WORK_SLICE', lane: 0, units: 10 });",
      "if (!r8 || r8.highestLane !== 0 || r8.nextPendingLanes !== 0 || r8.isPending !== false || r8.style === r6.style || r8.status !== 'IDLE') throw new Error('Case 8 NoLanes IDLE and fresh style object failed');"
    )
  },
  {
    title: "Responsive Search with useDeferredValue: Debouncing vs Deferred Rendering Benchmarks",
    desc: "Master React's useDeferredValue hook: explore the dual-render lifecycle, benchmark deferred rendering against fixed timer debouncing, signal visual staleness, and combine deferred values with React.memo bailouts.",
    syllabus: [
      "Two-phase rendering: Phase 1 urgent vs Phase 2 deferred.",
      "Visual staleness signaling during background renders.",
      "React.memo shallow prop bailout optimization for child trees."
    ],
    eTitle: "Transition Feedback + Memoized Deferred Pass (Days 38–39)",
    eLanguage: 'javascript',
    eDesc: "Combine Day 38's transition pending styling with Day 39's consumer-side deferred staleness and shallow `React.memo` bailout without mutating `items`. Write `evaluateMemoDeferredPass(items, rawQuery, deferredQuery, prevProps, nextProps, prevResult, isTransitionPending = false)`. Determine `isStale` using JavaScript SameValue (`Object.is`) inequality between `rawQuery` and `deferredQuery` (so identical `NaN` values are synced, while `+0` vs `-0` or `'1'` vs `1` are stale), and set `isUpdating` to `true` when either `isTransitionPending` is truthy or `isStale` is `true`. Set `badge` to `'Updating...'` while updating or `'Synced'` otherwise, and return a fresh `style` object `{ opacity, cursor, isUpdating }` (`0.6` and `'progress'` while updating; `1.0` and `'default'` otherwise). Compute shallow prop `bailout`: `true` if `prevProps` and `nextProps` match under `Object.is`, or if both are non-null objects having the exact same number of own enumerable keys where every own key of `prevProps` is an own property on `nextProps` whose values also match under `Object.is`; otherwise `false`. When `bailout` is `true`, skip filtering and return `recomputed: false`, `results: prevResult` (the exact cached array reference), and `status: 'MEMO_BAILOUT'`. When `bailout` is `false`, filter `items` case-insensitively against stringified `deferredQuery` (treating nullish as empty) into a new `results` array with `recomputed: true`, setting `status` to `'DEFERRED_STALE_RENDER'` when updating or `'SYNCED_COMMIT'` otherwise. Return `{ isStale, isUpdating, badge, style, bailout, recomputed, results, status }`.",
    eStarter: lines(
      "function evaluateMemoDeferredPass(items, rawQuery, deferredQuery, prevProps, nextProps, prevResult, isTransitionPending = false) {",
      "  // Check Object.is staleness + transition pending style, shallow Object.is React.memo bailout, and filter items immutably (MEMO_BAILOUT, DEFERRED_STALE_RENDER, or SYNCED_COMMIT)",
      "  return null;",
      "}"
    ),
    eHint: "const isStale = !Object.is(rawQuery, deferredQuery); const isUpdating = Boolean(isTransitionPending) || isStale; const badge = isUpdating ? 'Updating...' : 'Synced'; const style = { opacity: isUpdating ? 0.6 : 1.0, cursor: isUpdating ? 'progress' : 'default', isUpdating }; let bailout = false; if (Object.is(prevProps, nextProps)) { bailout = true; } else if (prevProps && nextProps && typeof prevProps === 'object' && typeof nextProps === 'object') { const keysA = Object.keys(prevProps); const keysB = Object.keys(nextProps); if (keysA.length === keysB.length) { bailout = keysA.every((k) => Object.prototype.hasOwnProperty.call(nextProps, k) && Object.is(prevProps[k], nextProps[k])); } } if (bailout) { return { isStale, isUpdating, badge, style, bailout: true, recomputed: false, results: prevResult, status: 'MEMO_BAILOUT' }; } const q = String(deferredQuery ?? '').toLowerCase(); const results = items.filter((item) => String(item).toLowerCase().includes(q)); return { isStale, isUpdating, badge, style, bailout: false, recomputed: true, results, status: isUpdating ? 'DEFERRED_STALE_RENDER' : 'SYNCED_COMMIT' };",
    eTest: lines(
      "if (typeof evaluateMemoDeferredPass !== 'function') throw new Error('evaluateMemoDeferredPass not found');",
      "const catalog = Object.freeze(['React UI Engineer', 'Backend Go Lead', 'React Systems Lead', 'Data Engineer']);",
      "const sharedCfg = Object.freeze({ limit: 50 });",
      "const cached1 = ['React UI Engineer', 'Backend Go Lead', 'React Systems Lead', 'Data Engineer'];",
      "const r1 = evaluateMemoDeferredPass(catalog, 'Rea', '', { query: '', cfg: sharedCfg }, { query: '', cfg: sharedCfg }, cached1);",
      "if (!r1 || r1.isStale !== true || r1.isUpdating !== true || r1.badge !== 'Updating...' || r1.style.opacity !== 0.6 || r1.style.cursor !== 'progress' || r1.style.isUpdating !== true || r1.bailout !== true || r1.recomputed !== false || r1.results !== cached1 || r1.status !== 'MEMO_BAILOUT') throw new Error('Case 1 Pass 1 MEMO_BAILOUT failed');",
      "const r2 = evaluateMemoDeferredPass(catalog, 'React', 'Rea', { query: 'Rea', cfg: { limit: 50 } }, { query: 'Rea', cfg: { limit: 50 } }, cached1, false);",
      "if (!r2 || r2.isStale !== true || r2.isUpdating !== true || r2.badge !== 'Updating...' || r2.bailout !== false || r2.recomputed !== true || r2.results === cached1 || r2.results.length !== 2 || r2.results[0] !== 'React UI Engineer' || r2.status !== 'DEFERRED_STALE_RENDER') throw new Error('Case 2 inline config breaking React.memo failed');",
      "const r3 = evaluateMemoDeferredPass(catalog, 'React', 'React', { query: 'Rea', cfg: sharedCfg }, { query: 'React', cfg: sharedCfg }, r2.results);",
      "if (!r3 || r3.isStale !== false || r3.isUpdating !== false || r3.badge !== 'Synced' || r3.style.opacity !== 1.0 || r3.style.cursor !== 'default' || r3.style.isUpdating !== false || r3.bailout !== false || r3.recomputed !== true || r3.results.length !== 2 || r3.results[1] !== 'React Systems Lead' || r3.status !== 'SYNCED_COMMIT') throw new Error('Case 3 Pass 2 SYNCED_COMMIT failed');",
      "const r4 = evaluateMemoDeferredPass(catalog, 'React', 'React', { query: 'Rea', cfg: sharedCfg }, { query: 'React', cfg: sharedCfg }, r3.results, true);",
      "if (!r4 || r4.isStale !== false || r4.isUpdating !== true || r4.badge !== 'Updating...' || r4.style.opacity !== 0.6 || r4.bailout !== false || r4.recomputed !== true || r4.status !== 'DEFERRED_STALE_RENDER') throw new Error('Case 4 isTransitionPending true with synced query failed');",
      "const r5 = evaluateMemoDeferredPass(catalog, NaN, NaN, { v: NaN }, { v: NaN }, r3.results, false);",
      "if (!r5 || r5.isStale !== false || r5.isUpdating !== false || r5.badge !== 'Synced' || r5.bailout !== true || r5.results !== r3.results || r5.status !== 'MEMO_BAILOUT') throw new Error('Case 5 Object.is(NaN, NaN) bailout failed');",
      "const r6 = evaluateMemoDeferredPass(catalog, +0, -0, { v: +0 }, { v: -0 }, r3.results, false);",
      "if (!r6 || r6.isStale !== true || r6.isUpdating !== true || r6.bailout !== false || r6.recomputed !== true || r6.status !== 'DEFERRED_STALE_RENDER') throw new Error('Case 6 Object.is(+0, -0) mismatch failed');",
      "const r7 = evaluateMemoDeferredPass(catalog, '1', 1, { a: undefined }, { b: undefined }, cached1, false);",
      "if (!r7 || r7.isStale !== true || r7.bailout !== false || r7.results.length !== 0 || catalog.length !== 4 || r7.status !== 'DEFERRED_STALE_RENDER') throw new Error('Case 7 own-key mismatch + strict 1 vs \"1\" failed');"
    )
  },
  {
    title: "Milestone 7: Low-Latency 10,000-Node Visual Graph Filter with useTransition & Time Slicing",
    desc: "Architect an enterprise-grade 10,000-node interactive visual graph filtering engine. Synthesize the 16.66ms frame budget, 31-bit Lane priority bitmasks, useTransition interruptibility, useDeferredValue staleness cues, spatial viewport culling, and 60 FPS compliance gating.",
    syllabus: [
      "10,000-node flat uniform graph dataset architecture.",
      "Dual-priority search input and cooperative 5ms slicing.",
      "Bounding-box spatial viewport culling for visible nodes.",
      "Automated 16.66ms frame budget and zero TBT verification."
    ],
    eTitle: "Deferred Graph Viewport Culling & 60 FPS Gate (Days 39–40)",
    eLanguage: 'javascript',
    eDesc: "Combine Day 39's deferred staleness cues with Day 40's 10,000-node spatial viewport culling and 60 FPS compliance verification without mutating `nodes` or `bounds`. Write `auditGraphViewportFrame(nodes, rawQuery, deferredQuery, bounds, maxSliceMs, tbtMs)`. Compare `rawQuery` and `deferredQuery` using strict inequality to set `isStale`, `badge` (`'Updating...'` when stale else `'Synced'`), and `opacity` (`0.6` when stale else `1.0`). Lowercase `deferredQuery` (treating nullish as empty) and produce a fresh `matchedNodes` array containing all nodes if empty, or only nodes whose `category` (treating nullish as empty) contains that substring case-insensitively. Build `visibleNodes` by keeping every matched node whose `x` lies inclusively between `minX` and `maxX` and whose `y` lies inclusively between `minY` and `maxY` on `bounds`. Compute `matchedCount`, `visibleCount`, and `culledCount` (matched minus visible). Mark `isCompliant` as `true` strictly when `maxSliceMs` is at most `16.66` and `tbtMs` equals `0`; set `frameStatus` to `'60 FPS PASS'` when compliant or `'JANK FAIL'` otherwise, and set `state` to `'FRAME_JANK'` when non-compliant, `'STALE_VIEWPORT_OK'` when compliant and stale, or `'SYNCED_60_FPS'` when compliant and synced. Return `{ isStale, badge, opacity, matchedCount, visibleCount, culledCount, visibleNodes, isCompliant, frameStatus, state }`.",
    eStarter: lines(
      "function auditGraphViewportFrame(nodes, rawQuery, deferredQuery, bounds, maxSliceMs, tbtMs) {",
      "  // Check deferred staleness, filter by deferredQuery category, cull inclusive bounds, and audit 60 FPS compliance (60 FPS PASS / JANK FAIL; state: FRAME_JANK, STALE_VIEWPORT_OK, or SYNCED_60_FPS)",
      "  return null;",
      "}"
    ),
    eHint: "const isStale = rawQuery !== deferredQuery; const badge = isStale ? 'Updating...' : 'Synced'; const opacity = isStale ? 0.6 : 1.0; const q = String(deferredQuery ?? '').toLowerCase(); const matchedNodes = q === '' ? [...nodes] : nodes.filter((n) => String(n.category ?? '').toLowerCase().includes(q)); const visibleNodes = matchedNodes.filter((n) => n.x >= bounds.minX && n.x <= bounds.maxX && n.y >= bounds.minY && n.y <= bounds.maxY); const matchedCount = matchedNodes.length; const visibleCount = visibleNodes.length; const culledCount = matchedCount - visibleCount; const isCompliant = maxSliceMs <= 16.66 && tbtMs === 0; const frameStatus = isCompliant ? '60 FPS PASS' : 'JANK FAIL'; const state = !isCompliant ? 'FRAME_JANK' : (isStale ? 'STALE_VIEWPORT_OK' : 'SYNCED_60_FPS'); return { isStale, badge, opacity, matchedCount, visibleCount, culledCount, visibleNodes, isCompliant, frameStatus, state };",
    eTest: lines(
      "if (typeof auditGraphViewportFrame !== 'function') throw new Error('auditGraphViewportFrame not found');",
      "const cats = ['Frontend', 'Backend', 'Systems', 'Data', 'AI'];",
      "const graph10k = Array.from({ length: 10000 }, (_, i) => ({ id: i, category: cats[i % 5], x: (i * 197) % 2000, y: (i * 353) % 2000 }));",
      "const r1 = auditGraphViewportFrame(graph10k, 'AI', 'ai', { minX: 0, minY: 0, maxX: 800, maxY: 600 }, 4.0, 0);",
      "if (!r1 || r1.isStale !== true || r1.badge !== 'Updating...' || r1.opacity !== 0.6 || r1.matchedCount !== 2000 || r1.visibleCount !== 235 || r1.culledCount !== 1765 || r1.visibleNodes.length !== 235 || r1.isCompliant !== true || r1.frameStatus !== '60 FPS PASS' || r1.state !== 'STALE_VIEWPORT_OK') throw new Error('Case 1 10k AI Cam1 stale pass failed');",
      "const r2 = auditGraphViewportFrame(graph10k, 'AI', 'AI', { minX: 600, minY: 600, maxX: 1400, maxY: 1200 }, 16.66, 0);",
      "if (!r2 || r2.isStale !== false || r2.badge !== 'Synced' || r2.opacity !== 1.0 || r2.matchedCount !== 2000 || r2.visibleCount !== 240 || r2.culledCount !== 1760 || r2.isCompliant !== true || r2.frameStatus !== '60 FPS PASS' || r2.state !== 'SYNCED_60_FPS') throw new Error('Case 2 10k AI Cam2 exact 16.66ms synced pass failed');",
      "const mini = Object.freeze([Object.freeze({ id: 'c0', category: 'Data', x: 0, y: 0 }), Object.freeze({ id: 'c1', category: 'Data', x: 800, y: 600 }), Object.freeze({ id: 'c2', category: 'Data', x: -1, y: 300 }), Object.freeze({ id: 'c3', category: 'Data', x: 550, y: 700 })]);",
      "const r3 = auditGraphViewportFrame(mini, 'Data', 'Data', { minX: 0, minY: 0, maxX: 800, maxY: 600 }, 16.67, 0);",
      "if (!r3 || r3.matchedCount !== 4 || r3.visibleCount !== 2 || r3.culledCount !== 2 || r3.visibleNodes[0].id !== 'c0' || r3.visibleNodes[1].id !== 'c1' || r3.isCompliant !== false || r3.frameStatus !== 'JANK FAIL' || r3.state !== 'FRAME_JANK') throw new Error('Case 3 inclusive corners + 16.67ms FRAME_JANK failed');",
      "const r4 = auditGraphViewportFrame(mini, 'Data', 'Info', { minX: 600, minY: 600, maxX: 1400, maxY: 1200 }, 10.0, 2.5);",
      "if (!r4 || r4.isStale !== true || r4.matchedCount !== 0 || r4.visibleCount !== 0 || r4.culledCount !== 0 || r4.isCompliant !== false || r4.frameStatus !== 'JANK FAIL' || r4.state !== 'FRAME_JANK') throw new Error('Case 4 same-length mismatch + non-zero TBT jank failed');",
      "const r5 = auditGraphViewportFrame(mini, '', '', { minX: 500, minY: 500, maxX: 900, maxY: 800 }, 5.0, 0);",
      "if (!r5 || r5.isStale !== false || r5.matchedCount !== 4 || r5.visibleCount !== 2 || r5.culledCount !== 2 || r5.visibleNodes === mini || mini.length !== 4 || r5.state !== 'SYNCED_60_FPS') throw new Error('Case 5 empty query all-nodes + panned minX/minY cull failed');"
    )
  },
  {
    title: "React Server Components (RSC): The Server-Client Boundary, Zero-Bundle-Size Dependencies & RSC Wire Format",
    desc: "Master the architecture of React Server Components: understand the server-client boundary, how the \"use client\" directive marks module boundaries, offloading massive dependencies for zero-bundle client weight, line-by-line RSC wire stream format decoding, and complete runtime simulation.",
    syllabus: [
      "The Server-Client dichotomy and zero client bundle size.",
      "The 'use client' boundary and JSON serialization rules.",
      "Offloading heavy AST dependencies to server Node.js.",
      "Line-by-line RSC wire stream decoding and client VDOM."
    ],
    eTitle: "Viewport-Culled RSC Prop Auditor",
    eLanguage: "javascript",
    eDesc: "Write `filterSerializableViewportNodes(nodes, minX, minY, maxX, maxY)` combining Day 40 viewport culling and Day 41 RSC prop serialization safety. For each node (`{ id, x, y, propValue }`), if `x` is outside `[minX, maxX]` or `y` is outside `[minY, maxY]` (inclusive bounds), increment `culledOutsideCount`; otherwise check if `propValue` is a serializable RSC primitive (`string`, `number`, `boolean`, `null`, or `undefined`). Push safe visible node IDs into `visibleSafeIds`, or increment `droppedUnsafeCount` when non-serializable. Return `{ visibleSafeIds, droppedUnsafeCount, culledOutsideCount }`.",
    eStarter: lines(
      "function filterSerializableViewportNodes(nodes, minX, minY, maxX, maxY) {",
      "  // Cull outside viewport and filter non-serializable RSC props",
      "  return { visibleSafeIds: [], droppedUnsafeCount: 0, culledOutsideCount: 0 };",
      "}"
    ),
    eHint: "const visibleSafeIds = []; let droppedUnsafeCount = 0; let culledOutsideCount = 0; for (const n of nodes) { const inView = n.x >= minX && n.x <= maxX && n.y >= minY && n.y <= maxY; if (!inView) { culledOutsideCount++; continue; } const t = typeof n.propValue; const safe = t === 'string' || t === 'number' || t === 'boolean' || n.propValue === null || n.propValue === undefined; if (safe) visibleSafeIds.push(n.id); else droppedUnsafeCount++; } return { visibleSafeIds, droppedUnsafeCount, culledOutsideCount };",
    eTest: lines(
      "if (typeof filterSerializableViewportNodes !== 'function') throw new Error('filterSerializableViewportNodes not found');",
      "const nodes1 = [",
      "  { id: 'n1', x: 0, y: 0, propValue: 'ok' },",
      "  { id: 'n2', x: 800, y: 600, propValue: 0 },",
      "  { id: 'n3', x: 100, y: 200, propValue: false },",
      "  { id: 'n4', x: 200, y: 200, propValue: null },",
      "  { id: 'n5', x: 300, y: 300, propValue: () => {} },",
      "  { id: 'n6', x: 900, y: 100, propValue: 'out' }",
      "];",
      "const r1 = filterSerializableViewportNodes(nodes1, 0, 0, 800, 600);",
      "if (JSON.stringify(r1.visibleSafeIds) !== JSON.stringify(['n1', 'n2', 'n3', 'n4']) || r1.droppedUnsafeCount !== 1 || r1.culledOutsideCount !== 1 || nodes1.length !== 6) throw new Error('Mixed viewport + RSC filter failed');",
      "const r2 = filterSerializableViewportNodes([{ id: 's1', x: 50, y: 50, propValue: Symbol('x') }, { id: 'm1', x: 60, y: 60, propValue: new Map() }, { id: 'o1', x: 70, y: 70, propValue: { a: 1 } }], 0, 0, 100, 100);",
      "if (r2.visibleSafeIds.length !== 0 || r2.droppedUnsafeCount !== 3 || r2.culledOutsideCount !== 0) throw new Error('Symbol, Map, and plain object rejection failed');",
      "const r3 = filterSerializableViewportNodes([{ id: 'u1', x: -1, y: 10, propValue: undefined }, { id: 'u2', x: 10, y: -1, propValue: 'yOut' }, { id: 'u3', x: 10, y: 51, propValue: 'yMax' }, { id: 'u4', x: 10, y: 10, propValue: undefined }], 0, 0, 50, 50);",
      "if (JSON.stringify(r3.visibleSafeIds) !== JSON.stringify(['u4']) || r3.culledOutsideCount !== 3 || r3.droppedUnsafeCount !== 0) throw new Error('Undefined + minX/minY/maxY bounds failed');",
      "const r4 = filterSerializableViewportNodes([{ id: 'p1', x: 600, y: 600, propValue: '' }, { id: 'p2', x: 599, y: 700, propValue: 'left' }, { id: 'p3', x: 1400, y: 1201, propValue: 'bottom' }], 600, 600, 1400, 1200);",
      "if (JSON.stringify(r4.visibleSafeIds) !== JSON.stringify(['p1']) || r4.culledOutsideCount !== 2 || r4.droppedUnsafeCount !== 0) throw new Error('Panned viewport + empty string failed');",
      "const r5 = filterSerializableViewportNodes([], 0, 0, 100, 100);",
      "if (r5.visibleSafeIds.length !== 0 || r5.droppedUnsafeCount !== 0 || r5.culledOutsideCount !== 0) throw new Error('Empty nodes check failed');"
    )
  },
  {
    title: "Streaming SSR with Suspense: HTML Streaming, Early Flushes & Out-of-Order Chunk Insertion",
    desc: "Master asynchronous streaming server-side rendering with Suspense: eliminate TTFB bottlenecks, flush document heads early, orchestrate out-of-order chunk streaming via template replacements ($RC), manage mid-stream error recovery, and implement a full streaming SSR pipeline.",
    syllabus: [
      "TTFB waterfall elimination and early head flushes.",
      "Chunked transfer encoding and HTTP/2 stream multiplexing.",
      "Out-of-order Suspense replacement scripts ($RC).",
      "Streaming error boundary fallbacks and header commitment."
    ],
    eTitle: "RSC-Safe Streaming Suspense Shell Builder",
    eLanguage: "javascript",
    eDesc: "Write `buildStreamingRscShell(sections, fallbackText)` combining Day 41 RSC prop safety and Day 42 Streaming SSR Suspense slots. Each section is `{ id, propValue }`. Only when `propValue` is a serializable RSC primitive (`string`, `number`, `boolean`, `null`, or `undefined`) append `<!--$?--><template id=\"B:${s.id}\"></template><div class=\"fallback\">${fallbackText}</div><!--/$-->` to `html` and increment `safeSlotCount`; otherwise push `s.id` to `blockedUnsafeIds`. Return `{ html, safeSlotCount, blockedUnsafeIds }`.",
    eStarter: lines(
      "function buildStreamingRscShell(sections, fallbackText) {",
      "  // Build Suspense HTML slots only for RSC-safe sections",
      "  return { html: '', safeSlotCount: 0, blockedUnsafeIds: [] };",
      "}"
    ),
    eHint: "let html = ''; let safeSlotCount = 0; const blockedUnsafeIds = []; for (const s of sections) { const t = typeof s.propValue; const safe = t === 'string' || t === 'number' || t === 'boolean' || s.propValue === null || s.propValue === undefined; if (safe) { html += '<!--$?--><template id=\"B:' + s.id + '\"></template><div class=\"fallback\">' + fallbackText + '</div><!--/$-->'; safeSlotCount++; } else { blockedUnsafeIds.push(s.id); } } return { html, safeSlotCount, blockedUnsafeIds };",
    eTest: lines(
      "if (typeof buildStreamingRscShell !== 'function') throw new Error('buildStreamingRscShell not found');",
      "const sec1 = [{ id: 0, propValue: 'ok' }, { id: 'bad', propValue: () => {} }, { id: 'sal', propValue: 0 }];",
      "const r1 = buildStreamingRscShell(sec1, 'Loading...');",
      "const exp1 = '<!--$?--><template id=\"B:0\"></template><div class=\"fallback\">Loading...</div><!--/$--><!--$?--><template id=\"B:sal\"></template><div class=\"fallback\">Loading...</div><!--/$-->';",
      "if (r1.html !== exp1 || r1.safeSlotCount !== 2 || JSON.stringify(r1.blockedUnsafeIds) !== JSON.stringify(['bad']) || sec1.length !== 3) throw new Error('Mixed safe and unsafe sections failed');",
      "const r2 = buildStreamingRscShell([{ id: 1, propValue: false }, { id: 2, propValue: null }, { id: 3, propValue: undefined }, { id: 4, propValue: '' }], '');",
      "const exp2 = '<!--$?--><template id=\"B:1\"></template><div class=\"fallback\"></div><!--/$--><!--$?--><template id=\"B:2\"></template><div class=\"fallback\"></div><!--/$--><!--$?--><template id=\"B:3\"></template><div class=\"fallback\"></div><!--/$--><!--$?--><template id=\"B:4\"></template><div class=\"fallback\"></div><!--/$-->';",
      "if (r2.html !== exp2 || r2.safeSlotCount !== 4 || r2.blockedUnsafeIds.length !== 0) throw new Error('Falsy/undefined primitives + empty fallback failed');",
      "const r3 = buildStreamingRscShell([{ id: 'x', propValue: new Map() }, { id: 'y', propValue: Symbol('s') }], 'Wait');",
      "if (r3.html !== '' || r3.safeSlotCount !== 0 || JSON.stringify(r3.blockedUnsafeIds) !== JSON.stringify(['x', 'y'])) throw new Error('Non-primitive rejection failed');",
      "const r4 = buildStreamingRscShell([{ id: 'reviews', propValue: 4.9 }], 'Fetching reviews...');",
      "if (r4.html !== '<!--$?--><template id=\"B:reviews\"></template><div class=\"fallback\">Fetching reviews...</div><!--/$-->' || r4.safeSlotCount !== 1) throw new Error('String slot ID failed');",
      "const r5 = buildStreamingRscShell([], 'Loading');",
      "if (r5.html !== '' || r5.safeSlotCount !== 0 || r5.blockedUnsafeIds.length !== 0) throw new Error('Empty sections check failed');"
    )
  },
  {
    title: "Selective Hydration & Progressive Interactivity: Prioritizing Interactive Islands on User Click",
    desc: "Master selective hydration and progressive interactivity: eliminate the hydration uncanny valley, segment trees via React 18 hydrateRoot and Suspense, intercept clicks on unhydrated islands for priority promotion and interaction replay, and schedule hydration via 31-bit lanes.",
    syllabus: [
      "Hydration uncanny valley and main-thread freezing.",
      "hydrateRoot and Suspense subtree segmentation.",
      "Capture-phase event interception and interaction replay.",
      "Viewport-driven lane scheduling with IntersectionObserver."
    ],
    eTitle: "Streaming Island Hydration & TBT Planner",
    eLanguage: "javascript",
    eDesc: "Write `planStreamingHydration(slots, clickedId)` combining Day 42 out-of-order Suspense streaming scripts and Day 43 Selective Hydration. Each slot is `{ id, durationMs, priority }`. Build `readySlots` as fresh immutable clones sorted by priority (`'URGENT_SYNC_LANE'` before `'DEFAULT'` before `'IDLE'`, preserving relative order on ties), promoting any slot with `id === clickedId` to `priority: 'URGENT_SYNC_LANE'` so it hydrates first without mutating the input array or objects. Sum `totalTbtMs` using the Web Vitals Long Task rule (`durationMs > 50 ? durationMs - 50 : 0` per slot). Build `rcScripts` containing `'<script>$RC(\"B:' + s.id + '\",\"S:' + s.id + '\")</script>'` for each slot in the sorted `readySlots` order. Return `{ readySlots, rcScripts, totalTbtMs }`.",
    eStarter: lines(
      "function planStreamingHydration(slots, clickedId) {",
      "  // Promote clicked island immutably, order hydration lanes, compute TBT, and emit $RC scripts",
      "  return { readySlots: [], rcScripts: [], totalTbtMs: 0 };",
      "}"
    ),
    eHint: "const RANK = { URGENT_SYNC_LANE: 1, DEFAULT: 2, IDLE: 3 }; const readySlots = slots.map((s) => ({ ...s, priority: s.id === clickedId ? 'URGENT_SYNC_LANE' : s.priority })).sort((a, b) => (RANK[a.priority] || 9) - (RANK[b.priority] || 9)); const rcScripts = readySlots.map((s) => '<script>$RC(\"B:' + s.id + '\",\"S:' + s.id + '\")</script>'); const totalTbtMs = readySlots.reduce((sum, s) => sum + (s.durationMs > 50 ? s.durationMs - 50 : 0), 0); return { readySlots, rcScripts, totalTbtMs };",
    eTest: lines(
      "if (typeof planStreamingHydration !== 'function') throw new Error('planStreamingHydration not found');",
      "const footer = { id: 'footer', durationMs: 18, priority: 'IDLE' };",
      "const reviews = { id: 'reviews', durationMs: 32, priority: 'DEFAULT' };",
      "const apply = { id: 'apply', durationMs: 14, priority: 'IDLE' };",
      "const raw1 = [footer, reviews, apply];",
      "const r1 = planStreamingHydration(raw1, 'apply');",
      "if (r1.readySlots[0].id !== 'apply' || r1.readySlots[0].priority !== 'URGENT_SYNC_LANE' || r1.readySlots[1].id !== 'reviews' || r1.readySlots[2].id !== 'footer') throw new Error('Clicked urgent promotion order failed');",
      "if (r1.readySlots[2] === footer || apply.priority !== 'IDLE') throw new Error('Immutable clone requirement failed');",
      "if (r1.totalTbtMs !== 0 || JSON.stringify(r1.rcScripts) !== JSON.stringify(['<script>$RC(\"B:apply\",\"S:apply\")</script>', '<script>$RC(\"B:reviews\",\"S:reviews\")</script>', '<script>$RC(\"B:footer\",\"S:footer\")</script>'])) throw new Error('Zero TBT or $RC scripts mismatch');",
      "const r2 = planStreamingHydration([{ id: 's1', durationMs: 50, priority: 'DEFAULT' }, { id: 's2', durationMs: 51, priority: 'DEFAULT' }, { id: 's3', durationMs: 120, priority: 'IDLE' }, { id: 's4', durationMs: -10, priority: 'IDLE' }], null);",
      "if (r2.totalTbtMs !== 71 || JSON.stringify(r2.readySlots.map((s) => s.id)) !== JSON.stringify(['s1', 's2', 's3', 's4'])) throw new Error('50ms/51ms TBT threshold or tie order failed');",
      "const r3 = planStreamingHydration([{ id: 'card', durationMs: 75, priority: 'IDLE' }], 'card');",
      "if (r3.readySlots.length !== 1 || r3.readySlots[0].priority !== 'URGENT_SYNC_LANE' || r3.totalTbtMs !== 25 || r3.rcScripts[0] !== '<script>$RC(\"B:card\",\"S:card\")</script>') throw new Error('Single island click + 25ms TBT failed');",
      "const r4 = planStreamingHydration([], 'missing');",
      "if (r4.readySlots.length !== 0 || r4.rcScripts.length !== 0 || r4.totalTbtMs !== 0) throw new Error('Empty slots check failed');"
    )
  },
  {
    title: "Server Actions & Mutative Transitions: Form Actions, useActionState, Optimistic Updates & Revalidation",
    desc: "Master declarative mutations with React Server Actions: eliminate REST boilerplate, implement progressive enhancement for zero-JS form fallbacks, orchestrate state with useActionState and useFormStatus, project instant UI changes with useOptimistic, and handle cache revalidations.",
    syllabus: [
      "Declarative 'use server' actions vs imperative REST.",
      "Progressive enhancement and native HTML form POSTs.",
      "useActionState reactive lifecycle and useFormStatus.",
      "useOptimistic UI projection and automatic rollbacks."
    ],
    eTitle: "Urgent Island Optimistic Action Processor",
    eLanguage: "javascript",
    eDesc: "Write `processOptimisticIslandAction(island, currentCount, delta, serverSuccess, serverCount)` combining Day 43 Selective Hydration promotion and Day 44 optimistic delta + rollback. Immutably clone `island` (for example starting at priority `'IDLE'` or `'DEFAULT'`) with `priority: 'URGENT_SYNC_LANE'` as `promotedIsland`. Compute `optimisticCount = Math.max(0, currentCount + delta)`. Resolve `finalCount` via strict ternary `serverSuccess ? optimisticCount : serverCount` (so falsy `0` survives when `serverSuccess` is `true`). Return `{ promotedIsland, optimisticCount, finalCount, rolledBack: !serverSuccess }`.",
    eStarter: lines(
      "function processOptimisticIslandAction(island, currentCount, delta, serverSuccess, serverCount) {",
      "  // Promote island immutably, project floored delta, and resolve rollback",
      "  return { promotedIsland: island, optimisticCount: 0, finalCount: 0, rolledBack: false };",
      "}"
    ),
    eHint: "const promotedIsland = { ...island, priority: 'URGENT_SYNC_LANE' }; const optimisticCount = Math.max(0, currentCount + delta); const finalCount = serverSuccess ? optimisticCount : serverCount; return { promotedIsland, optimisticCount, finalCount, rolledBack: !serverSuccess };",
    eTest: lines(
      "if (typeof processOptimisticIslandAction !== 'function') throw new Error('processOptimisticIslandAction not found');",
      "const isl = { id: 'cart', priority: 'IDLE', hydrated: false };",
      "const r1 = processOptimisticIslandAction(isl, 1, -1, true, 1);",
      "if (r1.promotedIsland === isl || isl.priority !== 'IDLE' || r1.promotedIsland.priority !== 'URGENT_SYNC_LANE' || r1.promotedIsland.hydrated !== false) throw new Error('Immutable promotion failed');",
      "if (r1.optimisticCount !== 0 || r1.finalCount !== 0 || r1.rolledBack !== false) throw new Error('Falsy 0 optimistic commit failed');",
      "const r2 = processOptimisticIslandAction(isl, 2, -5, false, 2);",
      "if (r2.optimisticCount !== 0 || r2.finalCount !== 2 || r2.rolledBack !== true) throw new Error('Underflow floor + rollback failed');",
      "const r3 = processOptimisticIslandAction(isl, 10, -3, true, 10);",
      "if (r3.optimisticCount !== 7 || r3.finalCount !== 7 || r3.rolledBack !== false) throw new Error('Partial decrement (10,-3) failed');",
      "const r4 = processOptimisticIslandAction(isl, 5, 2, false, 4);",
      "if (r4.optimisticCount !== 7 || r4.finalCount !== 4 || r4.rolledBack !== true) throw new Error('Server authoritative rollback failed');",
      "const r5 = processOptimisticIslandAction({ id: 'save', priority: 'DEFAULT' }, 0, 1, false, 0);",
      "if (r5.promotedIsland.priority !== 'URGENT_SYNC_LANE' || r5.optimisticCount !== 1 || r5.finalCount !== 0 || r5.rolledBack !== true) throw new Error('Zero authoritative rollback failed');"
    )
  },
  {
    title: "Milestone 8: Production Hybrid RSC E-Commerce Catalog with Streaming SSR, Selective Hydration & Server Actions",
    desc: "Architect an enterprise-grade production hybrid e-commerce catalog: synthesize React Server Components for zero-bundle specs, stream HTML shells with Suspense placeholders, hydrate interactive cart islands selectively with event replay, and process checkout mutations via Server Actions with optimistic rollbacks.",
    syllabus: [
      "Hybrid RSC enterprise topology and client island boundaries.",
      "Server component catalog engine and zero-bundle specs.",
      "Streaming out-of-order reviews and selective cart hydration.",
      "Server Action checkout mutations with optimistic rollbacks."
    ],
    eTitle: "Milestone 8 Hybrid Checkout & Compliance Gate",
    eLanguage: "javascript",
    eDesc: "Write `auditHybridCheckoutReadiness(topology, checkout, metrics)` uniting Day 44 optimistic checkout rollback with Day 45 hybrid topology and Milestone 8 compliance. Check `validTopology = topology.serverRoots >= 2 && topology.clientIslands >= 2 && topology.streamingBoundaries >= 1`. Compute `optimisticCart = Math.max(0, checkout.currentCart + checkout.delta)` and `finalCart = checkout.serverOk ? optimisticCart : checkout.serverCart`. Check `isCompliant = validTopology && metrics.tbtMs === 0 && metrics.ttfbMs <= 50 && metrics.leakedKb === 0`, setting `grade` to `'GRADE A+ PRODUCTION READY'` or `'NON-COMPLIANT'`. Return `{ validTopology, optimisticCart, finalCart, isCompliant, grade }`.",
    eStarter: lines(
      "function auditHybridCheckoutReadiness(topology, checkout, metrics) {",
      "  // Audit hybrid topology, optimistic checkout rollback, and Milestone 8 metrics",
      "  return { validTopology: false, optimisticCart: 0, finalCart: 0, isCompliant: false, grade: 'NON-COMPLIANT' };",
      "}"
    ),
    eHint: "const validTopology = topology.serverRoots >= 2 && topology.clientIslands >= 2 && topology.streamingBoundaries >= 1; const optimisticCart = Math.max(0, checkout.currentCart + checkout.delta); const finalCart = checkout.serverOk ? optimisticCart : checkout.serverCart; const isCompliant = validTopology && metrics.tbtMs === 0 && metrics.ttfbMs <= 50 && metrics.leakedKb === 0; return { validTopology, optimisticCart, finalCart, isCompliant, grade: isCompliant ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT' };",
    eTest: lines(
      "if (typeof auditHybridCheckoutReadiness !== 'function') throw new Error('auditHybridCheckoutReadiness not found');",
      "const r1 = auditHybridCheckoutReadiness({ serverRoots: 2, clientIslands: 2, streamingBoundaries: 1 }, { currentCart: 1, delta: -1, serverOk: true, serverCart: 1 }, { tbtMs: 0, ttfbMs: 50, leakedKb: 0 });",
      "if (!r1.validTopology || r1.optimisticCart !== 0 || r1.finalCart !== 0 || !r1.isCompliant || r1.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Exact minimum compliant + falsy 0 check failed');",
      "const r2 = auditHybridCheckoutReadiness({ serverRoots: 1, clientIslands: 2, streamingBoundaries: 1 }, { currentCart: 2, delta: 1, serverOk: false, serverCart: 2 }, { tbtMs: 0, ttfbMs: 30, leakedKb: 0 });",
      "if (r2.validTopology !== false || r2.optimisticCart !== 3 || r2.finalCart !== 2 || r2.isCompliant !== false || r2.grade !== 'NON-COMPLIANT') throw new Error('Bad serverRoots + rollback check failed');",
      "const r3 = auditHybridCheckoutReadiness({ serverRoots: 3, clientIslands: 3, streamingBoundaries: 2 }, { currentCart: 1, delta: -5, serverOk: true, serverCart: 1 }, { tbtMs: 0, ttfbMs: 51, leakedKb: 0 });",
      "if (r3.optimisticCart !== 0 || r3.isCompliant !== false || r3.grade !== 'NON-COMPLIANT') throw new Error('51ms TTFB must fail compliance');",
      "const r4 = auditHybridCheckoutReadiness({ serverRoots: 2, clientIslands: 2, streamingBoundaries: 1 }, { currentCart: 0, delta: 2, serverOk: true, serverCart: 0 }, { tbtMs: 1, ttfbMs: 20, leakedKb: 0 });",
      "if (r4.isCompliant !== false || r4.finalCart !== 2 || r4.grade !== 'NON-COMPLIANT') throw new Error('1ms TBT must fail compliance');",
      "const r5 = auditHybridCheckoutReadiness({ serverRoots: 2, clientIslands: 2, streamingBoundaries: 1 }, { currentCart: 4, delta: -1, serverOk: true, serverCart: 4 }, { tbtMs: 0, ttfbMs: 38, leakedKb: 12 });",
      "if (r5.validTopology !== true || r5.optimisticCart !== 3 || r5.finalCart !== 3 || r5.isCompliant !== false || r5.grade !== 'NON-COMPLIANT') throw new Error('12KB bundle leak must fail compliance');",
      "const r6 = auditHybridCheckoutReadiness({ serverRoots: 2, clientIslands: 1, streamingBoundaries: 0 }, { currentCart: 1, delta: 1, serverOk: false, serverCart: 0 }, { tbtMs: 0, ttfbMs: 10, leakedKb: 0 });",
      "if (r6.validTopology !== false || r6.finalCart !== 0 || r6.isCompliant !== false) throw new Error('Insufficient islands/boundaries must fail topology');"
    )
  },
  {
    title: "Concurrent External Stores with useSyncExternalStore: Eliminating State Tearing in Third-Party State Libraries",
    desc: "Master concurrent state synchronization in React 18: eliminate state tearing with useSyncExternalStore, configure resilient subscribe and getSnapshot hooks, enforce referential stability with memoized selectors, and recover cleanly in SyncLane.",
    syllabus: [
      "State tearing mechanics under concurrent time-slicing.",
      "useSyncExternalStore subscribe and getSnapshot contracts.",
      "Memoized selectors and referential stability.",
      "Pre-commit validation and SyncLane recovery."
    ],
    eTitle: "Concurrent Store Frame & Compliance Reconciler",
    eLanguage: "javascript",
    eDesc: "Write `reconcileStoreRenderFrame(startSnap, commitSnap, prevSlice, nextSlice, tbtMs, ttfbMs, leakedKb)` uniting Day 45 compliance grading and Day 46 tear detection + slice memoization. Set `torn = startSnap !== commitSnap`, keep `stableSlice = prevSlice && prevSlice.val === nextSlice.val ? prevSlice : nextSlice`, and grade compliance (`tbtMs === 0 && ttfbMs <= 50 && leakedKb === 0`) as `'GRADE A+ PRODUCTION READY'` or `'NON-COMPLIANT'`. Return `{ torn, stableSlice, grade }`.",
    eStarter: lines(
      "function reconcileStoreRenderFrame(startSnap, commitSnap, prevSlice, nextSlice, tbtMs, ttfbMs, leakedKb) {",
      "  // Detect snapshot tearing, stabilize slice ref, and compute compliance grade",
      "  return { torn: false, stableSlice: nextSlice, grade: 'NON-COMPLIANT' };",
      "}"
    ),
    eHint: "const torn = startSnap !== commitSnap; const stableSlice = prevSlice && prevSlice.val === nextSlice.val ? prevSlice : nextSlice; const ok = tbtMs === 0 && ttfbMs <= 50 && leakedKb === 0; return { torn, stableSlice, grade: ok ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT' };",
    eTest: lines(
      "if (typeof reconcileStoreRenderFrame !== 'function') throw new Error('reconcileStoreRenderFrame not found');",
      "const p1 = { val: 0 }; const n1 = { val: 0 };",
      "const r1 = reconcileStoreRenderFrame('150', '150', p1, n1, 0, 50, 0);",
      "if (r1.torn !== false || r1.stableSlice !== p1 || r1.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Stable falsy 0 ref + compliant check failed');",
      "const r2 = reconcileStoreRenderFrame(0, '0', null, { val: 42 }, 0, 38, 0);",
      "if (r2.torn !== true || r2.stableSlice.val !== 42 || r2.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Strict !== tear check + null prevSlice failed');",
      "const p3 = { val: 10 }; const n3 = { val: 20 };",
      "const r3 = reconcileStoreRenderFrame(100, 100, p3, n3, 1, 40, 0);",
      "if (r3.torn !== false || r3.stableSlice !== n3 || r3.grade !== 'NON-COMPLIANT') throw new Error('Changed slice + TBT fail check failed');",
      "const r4 = reconcileStoreRenderFrame('a', 'b', p1, n1, 0, 51, 0);",
      "if (r4.torn !== true || r4.stableSlice !== p1 || r4.grade !== 'NON-COMPLIANT') throw new Error('Torn + 51ms TTFB fail check failed');",
      "const snapRef = { price: 150 }; const p5 = { val: '' }; const n5 = { val: '' };",
      "const r5 = reconcileStoreRenderFrame(snapRef, snapRef, p5, n5, 0, 30, 8);",
      "if (r5.torn !== false || r5.stableSlice !== p5 || r5.grade !== 'NON-COMPLIANT') throw new Error('Bundle leak + falsy empty slice check failed');"
    )
  },
  {
    title: "Finite State Automata & Hierarchical Statecharts in React: Actor Model & Transition Invariants",
    desc: "Abolish impossible UI states with mathematical statecharts: enforce strict guarded transitions with canTransition, emit immutable entry/exit actions, compose hierarchical compound states with event bubbling, Shallow History, and parallel regions, and orchestrate immutable FIFO Actor mailboxes with enqueueActorMessage.",
    syllabus: [
      "Guarded Finite State Automata and strict transition invariants.",
      "Pure entry/exit actions and immutable extended context.",
      "Hierarchical compound states, bubbling, History (H) & parallel regions.",
      "Actor Model FIFO mailboxes, useSyncExternalStore & supervision."
    ],
    eTitle: "Tear-Aware Guarded Actor Transition",
    eLanguage: "javascript",
    eDesc: "Write `stepGuardedStoreActor(snapshot, event, guardPassed, externalCommitVal)` combining Day 46 tear detection and Day 47 guarded statechart transitions + immutable mailbox enqueueing. Set `torn = snapshot.val !== externalCommitVal`. Append `{ ...event, timestamp: 1700000000000 }` immutably to `mailbox` (cloning `snapshot.mailbox`). Allow transition to `'CHARGING'` ONLY when `snapshot.state === 'IDLE'`, `event.type === 'SUBMIT'`, and `guardPassed === true` (strict boolean); otherwise (e.g. `'CANCEL'` or a non-`'IDLE'` state) keep `snapshot.state` and set `blocked = true`. Return `{ nextState, torn, mailbox, blocked }`.",
    eStarter: lines(
      "function stepGuardedStoreActor(snapshot, event, guardPassed, externalCommitVal) {",
      "  // Check tear, enqueue message immutably, and run strict IDLE->SUBMIT guard",
      "  return { nextState: snapshot.state, torn: false, mailbox: [], blocked: true };",
      "}"
    ),
    eHint: "const torn = snapshot.val !== externalCommitVal; const mailbox = [...snapshot.mailbox, { ...event, timestamp: 1700000000000 }]; const allowed = snapshot.state === 'IDLE' && event.type === 'SUBMIT' && guardPassed === true; return { nextState: allowed ? 'CHARGING' : snapshot.state, torn, mailbox, blocked: !allowed };",
    eTest: lines(
      "if (typeof stepGuardedStoreActor !== 'function') throw new Error('stepGuardedStoreActor not found');",
      "const snap1 = { state: 'IDLE', val: 150, mailbox: [{ type: 'init' }] };",
      "const ev1 = { type: 'SUBMIT', timestamp: 999, qty: 0 };",
      "const r1 = stepGuardedStoreActor(snap1, ev1, true, 150);",
      "if (r1.nextState !== 'CHARGING' || r1.torn !== false || r1.blocked !== false) throw new Error('Valid IDLE+SUBMIT+true failed');",
      "if (r1.mailbox === snap1.mailbox || r1.mailbox[1] === ev1 || r1.mailbox.length !== 2 || r1.mailbox[1].timestamp !== 1700000000000 || r1.mailbox[1].qty !== 0 || snap1.mailbox.length !== 1 || ev1.timestamp !== 999) throw new Error('Immutable mailbox or timestamp override failed');",
      "const r2 = stepGuardedStoreActor(snap1, { type: 'SUBMIT' }, 1, 155);",
      "if (r2.nextState !== 'IDLE' || r2.torn !== true || r2.blocked !== true) throw new Error('Strict boolean guardPassed + tear failed');",
      "const r3 = stepGuardedStoreActor({ state: 'CHARGING', val: 100, mailbox: [] }, { type: 'SUBMIT' }, true, 100);",
      "if (r3.nextState !== 'CHARGING' || r3.torn !== false || r3.blocked !== true) throw new Error('Duplicate SUBMIT in CHARGING must block');",
      "const r4 = stepGuardedStoreActor(snap1, { type: 'CANCEL' }, true, 150);",
      "if (r4.nextState !== 'IDLE' || r4.torn !== false || r4.blocked !== true) throw new Error('Non-SUBMIT event must block');",
      "const r5 = stepGuardedStoreActor({ state: 'IDLE', val: 0, mailbox: [] }, { type: 'SUBMIT' }, false, '0');",
      "if (r5.nextState !== 'IDLE' || r5.torn !== true || r5.blocked !== true || r5.mailbox.length !== 1) throw new Error('Boolean false guard + strict 0 !== \"0\" tear failed');"
    )
  },
  {
    title: "Micro-Frontends with Module Federation: Shared React Runtimes, Version Isolation & Remote Island Mounting",
    desc: "Scale enterprise frontend architectures with Module Federation: measure real bundle-splitting savings, configure Webpack 5 / Rspack / MF 2.0 runtime containers (init/get), negotiate shared React singletons with resolveSharedSingleton, enforce strict timeout fault isolation with shouldAbortRemoteLoad, and coordinate remotes over an active event bus.",
    syllabus: [
      "Monolith bottlenecks vs Micro-Frontend payload splitting.",
      "Webpack 5, Rspack & MF 2.0 runtime containers (init/get).",
      "Shared React singleton negotiation, strictVersion & eager bootstrap.",
      "Timeout fault isolation and active cross-remote event buses."
    ],
    eTitle: "Federated Remote & Statechart Gate",
    eLanguage: "javascript",
    eDesc: "Write `orchestrateRemoteTransition(remote, currentState, event, guardPassed)` combining Day 47 `canTransition` (`currentState === 'IDLE'`, not another state like `'CHARGING'`, `event === 'SUBMIT'`, and `guardPassed === true`) and Day 48 Module Federation (`resolveSharedSingleton` selecting `v1 >= v2 ? v1 : v2`, and `shouldAbortRemoteLoad` checking `latencyMs > maxTimeoutMs`). Return `{ status, sharedReact, transitioned }`: if aborted by latency set `status: 'ABORTED_TIMEOUT'` (`transitioned: false`); else if transition fails set `status: 'BLOCKED_TRANSITION'` (`transitioned: false`); otherwise `status: 'MOUNTED_ACTIVE'` (`transitioned: true`).",
    eStarter: lines(
      "function orchestrateRemoteTransition(remote, currentState, event, guardPassed) {",
      "  // Negotiate singleton, check timeout guard, and evaluate IDLE->SUBMIT transition",
      "  return { status: 'BLOCKED_TRANSITION', sharedReact: '', transitioned: false };",
      "}"
    ),
    eHint: "const sharedReact = remote.hostReact >= remote.remoteReact ? remote.hostReact : remote.remoteReact; if (remote.latencyMs > remote.maxTimeoutMs) return { status: 'ABORTED_TIMEOUT', sharedReact, transitioned: false }; const ok = currentState === 'IDLE' && event === 'SUBMIT' && guardPassed === true; return { status: ok ? 'MOUNTED_ACTIVE' : 'BLOCKED_TRANSITION', sharedReact, transitioned: ok };",
    eTest: lines(
      "if (typeof orchestrateRemoteTransition !== 'function') throw new Error('orchestrateRemoteTransition not found');",
      "const r1 = orchestrateRemoteTransition({ hostReact: '18.3.1', remoteReact: '18.2.0', latencyMs: 3000, maxTimeoutMs: 3000 }, 'IDLE', 'SUBMIT', true);",
      "if (r1.status !== 'MOUNTED_ACTIVE' || r1.sharedReact !== '18.3.1' || r1.transitioned !== true) throw new Error('Exact timeout boundary + valid transition failed');",
      "const r2 = orchestrateRemoteTransition({ hostReact: '18.1.0', remoteReact: '18.3.0', latencyMs: 3001, maxTimeoutMs: 3000 }, 'IDLE', 'SUBMIT', true);",
      "if (r2.status !== 'ABORTED_TIMEOUT' || r2.sharedReact !== '18.3.0' || r2.transitioned !== false) throw new Error('Aborted timeout check failed');",
      "const r3 = orchestrateRemoteTransition({ hostReact: '19.0.0', remoteReact: '18.9.9', latencyMs: 120, maxTimeoutMs: 500 }, 'IDLE', 'SUBMIT', 'true');",
      "if (r3.status !== 'BLOCKED_TRANSITION' || r3.sharedReact !== '19.0.0' || r3.transitioned !== false) throw new Error('Non-boolean guardPassed must block');",
      "const r4 = orchestrateRemoteTransition({ hostReact: '18.2.0', remoteReact: '18.2.0', latencyMs: 50, maxTimeoutMs: 500 }, 'CHARGING', 'SUBMIT', true);",
      "if (r4.status !== 'BLOCKED_TRANSITION' || r4.sharedReact !== '18.2.0' || r4.transitioned !== false) throw new Error('Invalid state must block');",
      "const r5 = orchestrateRemoteTransition({ hostReact: '17.0.2', remoteReact: '18.0.0', latencyMs: 0, maxTimeoutMs: 0 }, 'IDLE', 'cancel', false);",
      "if (r5.status !== 'BLOCKED_TRANSITION' || r5.sharedReact !== '18.0.0' || r5.transitioned !== false) throw new Error('Zero timeout + false guard + non-SUBMIT must block');"
    )
  },
  {
    title: "Custom React Reconcilers: Building a Headless HostConfig with react-reconciler",
    desc: "Unshackle React from the browser DOM: decouple React Core from react-reconciler and platform HostConfigs, implement React 18/19 prop diffing with computePropDiff, allocate shallow-cloned virtual tree nodes with createVirtualNode, and drive minimal double-buffered ANSI terminal repaints.",
    syllabus: [
      "React architecture decoupling: Core, Reconciler & Renderer.",
      "Mutation-mode vs Persistence-mode HostConfig lifecycles.",
      "In-memory Virtual Node Graph and deterministic layout engine.",
      "Double-buffered ANSI terminal patching and headless testing."
    ],
    eTitle: "Federated Headless Virtual Node Diff",
    eLanguage: "javascript",
    eDesc: "Write `reconcileFederatedNode(remoteInfo, prevNode, nextProps)` uniting Day 48 singleton/timeout guards and Day 49 `createVirtualNode` + `computePropDiff`. Negotiate `sharedReact = remoteInfo.v1 >= remoteInfo.v2 ? remoteInfo.v1 : remoteInfo.v2`. Set `remoteStatus = remoteInfo.latencyMs > remoteInfo.maxTimeoutMs ? 'FALLBACK_UI' : 'MOUNTED'`. Compute `diff = prevNode.props.text !== nextProps.text ? { text: nextProps.text } : null` (strict inequality preserving falsy `''` and `0`), and build an immutable `updatedNode = { type: prevNode.type, props: diff ? { ...prevNode.props, ...diff } : { ...prevNode.props }, children: [] }`. Return `{ remoteStatus, sharedReact, diff, updatedNode }`.",
    eStarter: lines(
      "function reconcileFederatedNode(remoteInfo, prevNode, nextProps) {",
      "  // Guard remote latency, diff .text strictly, and clone Virtual Node immutably",
      "  return { remoteStatus: 'FALLBACK_UI', sharedReact: '', diff: null, updatedNode: null };",
      "}"
    ),
    eHint: "const sharedReact = remoteInfo.v1 >= remoteInfo.v2 ? remoteInfo.v1 : remoteInfo.v2; const remoteStatus = remoteInfo.latencyMs > remoteInfo.maxTimeoutMs ? 'FALLBACK_UI' : 'MOUNTED'; const diff = prevNode.props.text !== nextProps.text ? { text: nextProps.text } : null; const updatedNode = { type: prevNode.type, props: diff ? { ...prevNode.props, ...diff } : { ...prevNode.props }, children: [] }; return { remoteStatus, sharedReact, diff, updatedNode };",
    eTest: lines(
      "if (typeof reconcileFederatedNode !== 'function') throw new Error('reconcileFederatedNode not found');",
      "const prev1 = { type: 'row', props: { text: 'Online', color: 'cyan' }, children: [] };",
      "const r1 = reconcileFederatedNode({ v1: '18.3.1', v2: '18.2.0', latencyMs: 500, maxTimeoutMs: 500 }, prev1, { text: '' });",
      "if (r1.remoteStatus !== 'MOUNTED' || r1.sharedReact !== '18.3.1' || !r1.diff || r1.diff.text !== '') throw new Error('Mounted falsy empty string diff failed');",
      "if (r1.updatedNode.props.text !== '' || r1.updatedNode.props.color !== 'cyan' || prev1.props.text !== 'Online' || r1.updatedNode.props === prev1.props || r1.updatedNode.children === prev1.children) throw new Error('Immutable clone failed');",
      "const r2 = reconcileFederatedNode({ v1: '18.1.0', v2: '18.2.0', latencyMs: 501, maxTimeoutMs: 500 }, prev1, { text: 'Online' });",
      "if (r2.remoteStatus !== 'FALLBACK_UI' || r2.sharedReact !== '18.2.0' || r2.diff !== null || r2.updatedNode.props === prev1.props) throw new Error('Timeout fallback + null diff failed');",
      "const r3 = reconcileFederatedNode({ v1: '18.3.0', v2: '18.3.0', latencyMs: 100, maxTimeoutMs: 500 }, { type: 'row', props: { text: '0' }, children: [] }, { text: 0 });",
      "if (!r3.diff || r3.diff.text !== 0 || r3.updatedNode.props.text !== 0) throw new Error('Strict !== \"0\" vs 0 failed');",
      "const r4 = reconcileFederatedNode({ v1: '19.0.0', v2: '18.9.9', latencyMs: 100, maxTimeoutMs: 500 }, prev1, { text: 'Online', color: 'red' });",
      "if (r4.diff !== null || r4.updatedNode.props.color !== 'cyan' || r4.updatedNode.props === prev1.props) throw new Error('Unchanged text must return null diff and clone props');",
      "const r5 = reconcileFederatedNode({ v1: '18.2.0', v2: '18.3.9', latencyMs: 120, maxTimeoutMs: 500 }, { type: 'badge', props: { text: 0 }, children: [{ type: 'span' }] }, { text: 42 });",
      "if (r5.remoteStatus !== 'MOUNTED' || r5.sharedReact !== '18.3.9' || r5.diff?.text !== 42 || !Array.isArray(r5.updatedNode.children) || r5.updatedNode.children.length !== 0) throw new Error('Numeric diff + fresh children failed');"
    )
  },
  {
    title: "Milestone 9: Micro-Frontend Real-Time Trading Desk with useSyncExternalStore & Federated Modules",
    desc: "Architect an enterprise-grade Micro-Frontend Real-Time Financial Trading Desk synthesizing all four Block 10 pillars: tear-free useSyncExternalStore market feeds, guarded immutable Statechart Actors, 3-remote Module Federation with an active event bus, and headless HostConfig diff rendering.",
    syllabus: [
      "Trading desk topology and micro-frontend boundaries.",
      "Tear-free 10-tick market feed with useSyncExternalStore.",
      "Guarded order execution statechart Actor & 5% price collar.",
      "3-remote federation, headless HostConfig telemetry & Grade A+ audit."
    ],
    eTitle: "Milestone 9 Trading Desk & Reconciler Audit",
    eLanguage: "javascript",
    eDesc: "Write `certifyTradingDeskPipeline(desk, prevRowProps, nextRowProps, metrics)` uniting Day 49 headless prop diffing and Day 50 Trading Desk topology + Milestone 9 compliance. Compute `validTopology = desk.remotesCount >= 3 && desk.instrumentsCount >= 5 && desk.hasSharedSingleton === true`. Compute `propDiff = prevRowProps.text !== nextRowProps.text ? { text: nextRowProps.text } : null` and `commitRequired = propDiff !== null`. Compute `isCompliant = validTopology && metrics.tornFrames === 0 && metrics.renderLatencyMs <= 5 && metrics.duplicateOrdersBlocked === true`, returning `grade` `'GRADE A+ PRODUCTION READY'` or `'NON-COMPLIANT'`. Return `{ validTopology, isCompliant, grade, propDiff, commitRequired }`.",
    eStarter: lines(
      "function certifyTradingDeskPipeline(desk, prevRowProps, nextRowProps, metrics) {",
      "  // Audit desk topology, compute headless row diff, and certify Milestone 9 SLA",
      "  return { validTopology: false, isCompliant: false, grade: 'NON-COMPLIANT', propDiff: null, commitRequired: false };",
      "}"
    ),
    eHint: "const validTopology = desk.remotesCount >= 3 && desk.instrumentsCount >= 5 && desk.hasSharedSingleton === true; const propDiff = prevRowProps.text !== nextRowProps.text ? { text: nextRowProps.text } : null; const commitRequired = propDiff !== null; const isCompliant = validTopology && metrics.tornFrames === 0 && metrics.renderLatencyMs <= 5 && metrics.duplicateOrdersBlocked === true; return { validTopology, isCompliant, grade: isCompliant ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT', propDiff, commitRequired };",
    eTest: lines(
      "if (typeof certifyTradingDeskPipeline !== 'function') throw new Error('certifyTradingDeskPipeline not found');",
      "const r1 = certifyTradingDeskPipeline({ remotesCount: 3, instrumentsCount: 5, hasSharedSingleton: true }, { text: 'VaR: 0' }, { text: 'VaR: 302' }, { tornFrames: 0, renderLatencyMs: 5, duplicateOrdersBlocked: true });",
      "if (!r1.validTopology || !r1.isCompliant || r1.grade !== 'GRADE A+ PRODUCTION READY' || !r1.commitRequired || r1.propDiff?.text !== 'VaR: 302') throw new Error('Minimum valid SLA + propDiff failed');",
      "const r2 = certifyTradingDeskPipeline({ remotesCount: 3, instrumentsCount: 5, hasSharedSingleton: 1 }, { text: 'Ok' }, { text: 'Ok' }, { tornFrames: 0, renderLatencyMs: 2, duplicateOrdersBlocked: true });",
      "if (r2.validTopology !== false || r2.isCompliant !== false || r2.grade !== 'NON-COMPLIANT' || r2.propDiff !== null || r2.commitRequired !== false) throw new Error('Non-bool singleton + null diff failed');",
      "const r3 = certifyTradingDeskPipeline({ remotesCount: 4, instrumentsCount: 10, hasSharedSingleton: true }, { text: 'Live' }, { text: '' }, { tornFrames: 1, renderLatencyMs: 3, duplicateOrdersBlocked: true });",
      "if (r3.validTopology !== true || r3.isCompliant !== false || r3.grade !== 'NON-COMPLIANT' || r3.propDiff?.text !== '' || r3.commitRequired !== true) throw new Error('Torn frame + falsy empty diff failed');",
      "const r4 = certifyTradingDeskPipeline({ remotesCount: 3, instrumentsCount: 5, hasSharedSingleton: true }, { text: 'A' }, { text: 'A' }, { tornFrames: 0, renderLatencyMs: 5.1, duplicateOrdersBlocked: true });",
      "if (r4.isCompliant !== false || r4.grade !== 'NON-COMPLIANT') throw new Error('5.1ms latency boundary must fail');",
      "const r5 = certifyTradingDeskPipeline({ remotesCount: 2, instrumentsCount: 4, hasSharedSingleton: true }, { text: '0' }, { text: 0 }, { tornFrames: 0, renderLatencyMs: 1, duplicateOrdersBlocked: false });",
      "if (r5.validTopology !== false || r5.isCompliant !== false || r5.grade !== 'NON-COMPLIANT' || r5.propDiff?.text !== 0 || r5.commitRequired !== true) throw new Error('Insufficient topology + unblocked duplicates + strict 0 diff failed');",
      "const r6 = certifyTradingDeskPipeline({ remotesCount: 3, instrumentsCount: 5, hasSharedSingleton: true }, { text: 'Hold' }, { text: 'Hold' }, { tornFrames: 0, renderLatencyMs: 4, duplicateOrdersBlocked: 1 });",
      "if (r6.validTopology !== true || r6.isCompliant !== false || r6.grade !== 'NON-COMPLIANT') throw new Error('Strict boolean duplicateOrdersBlocked === true failed');"
    )
  }

,
// ── WEEK 11 (Days 51–55): Next.js App Router, Edge Runtime, PPR & SDUI ───────
  {
    title: "Next.js App Router Internals: Nested Layouts, Route Groups, Parallel Routes & Intercepting Routes",
    desc: "Master Next.js App Router internals: preserve nested layout state via Lowest Common Ancestor (LCA) diffing, strip strict parenthesized Route Groups without mutating inputs, stream independent Parallel Route (@slot) panes with mandatory default.tsx fallbacks, and build dual-mode @modal Intercepting Routes cleanly.",
    syllabus: [
      "Nested layout trees, Lowest Common Ancestor (LCA) & template.tsx.",
      "Route Groups ((group)), multi-root layouts & segment classification.",
      "Parallel Routes (@slots), independent boundaries & mandatory default.tsx.",
      "Intercepting Routes (@modal/(.)photo/[id]) for dual-mode navigation."
    ],
    eTitle: "Desk Module Route Resolver (Days 50–51: Singleton Validation & Route Group Normalization)",
    eLanguage: "javascript",
    eDesc: "Write `resolveDeskModuleRoute(segments, activeRemotes, hasSharedSingleton)` combining Day 50 (federated singleton validation) and Day 51 (App Router Route Group stripping): (1) without mutating `segments`, detect `isRouteGroup = segments.some(s => s.startsWith('(') && s.endsWith(')'))` and build `publicSegments = segments.filter(s => !(s.startsWith('(') && s.endsWith(')')))` (preserving interceptors like `'(.)photo'`); (2) compute `path = '/' + publicSegments.join('/')`; (3) return `{ path, publicSegments, isRouteGroup, status: (activeRemotes >= 3 && hasSharedSingleton === true) ? 'MOUNTED' : 'BLOCKED_SINGLETON' }`.",
    eStarter: lines(
      "function resolveDeskModuleRoute(segments, activeRemotes, hasSharedSingleton) {",
      "  // 1) Strip only full (...) Route Groups without mutating segments; 2) build path & publicSegments; 3) gate MOUNTED vs BLOCKED_SINGLETON on activeRemotes >= 3 && hasSharedSingleton === true",
      "  return {};",
      "}"
    ),
    eHint: "const isGroup = s => s.startsWith('(') && s.endsWith(')'); const isRouteGroup = segments.some(isGroup); const publicSegments = segments.filter(s => !isGroup(s)); const ok = activeRemotes >= 3 && hasSharedSingleton === true; return { path: '/' + publicSegments.join('/'), publicSegments, isRouteGroup, status: ok ? 'MOUNTED' : 'BLOCKED_SINGLETON' };",
    eTest: lines(
      "if (typeof resolveDeskModuleRoute !== 'function') throw new Error('resolveDeskModuleRoute not found');",
      "const segs1 = ['(dashboard)', 'desk', 'orders'];",
      "const r1 = resolveDeskModuleRoute(segs1, 3, true);",
      "if (r1.path !== '/desk/orders' || r1.isRouteGroup !== true || r1.status !== 'MOUNTED' || r1.publicSegments.join('/') !== 'desk/orders' || Object.keys(r1).length !== 4) throw new Error('Valid grouped desk route failed');",
      "if (segs1.length !== 3 || r1.publicSegments === segs1) throw new Error('Must not mutate or alias input segments');",
      "const r2 = resolveDeskModuleRoute(['feed', '(.)photo', '12'], 4, true);",
      "if (r2.path !== '/feed/(.)photo/12' || r2.isRouteGroup !== false || r2.status !== 'MOUNTED') throw new Error('Interceptor segment must not be stripped');",
      "const r3 = resolveDeskModuleRoute(['(marketing)', '(promo)'], 2, true);",
      "if (r3.path !== '/' || r3.isRouteGroup !== true || r3.publicSegments.length !== 0 || r3.status !== 'BLOCKED_SINGLETON') throw new Error('All-group root + low remotes check failed');",
      "const r4 = resolveDeskModuleRoute([], 3, 1);",
      "if (r4.path !== '/' || r4.isRouteGroup !== false || r4.status !== 'BLOCKED_SINGLETON' || r4 === r1) throw new Error('Empty path + strict boolean singleton check failed');",
      "const r5 = resolveDeskModuleRoute(['shop', '(seasonal)', 'deals'], 3, false);",
      "if (r5.path !== '/shop/deals' || r5.isRouteGroup !== true || r5.publicSegments.join('/') !== 'shop/deals' || r5.status !== 'BLOCKED_SINGLETON') throw new Error('Mid-path group + false singleton failed');"
    )
  },
  {
    title: "Edge Runtime & Middleware Pipelines: Geo-Distributed Routing, Edge Caching, JWT Verification & Rate Limiting",
    desc: "Architect low-latency global Edge Middleware pipelines using V8 isolates and Edge Caching: wire async Next.js 15 auth-before-rewrite pipelines with GeoIP headers, verify signed JWTs with Web Crypto identity formatting, and enforce inclusive edge rate limits cleanly.",
    syllabus: [
      "Edge Runtime V8 isolates, Edge Caching & regional latency modeling.",
      "Async Next.js 15 middleware: auth-before-rewrite & cloned header forwarding.",
      "Signed JWT verification (HS256 vs Ed25519/ES256) & edge header injection.",
      "Atomic edge rate limiting (Upstash Redis / Durable Objects) & Fail-Open/Closed resilience."
    ],
    eTitle: "Edge Route Security Gate (Days 51–52: Route Group Normalization, Geo-Fence, Rate Limit & Headers)",
    eLanguage: "javascript",
    eDesc: "Write `evaluateEdgeRouteGate(segments, userId, role, geoRegion, requestCount, maxAllowed)` combining Day 51 (stripping strict `(group)` segments without mutating `segments` to compute `publicPath = '/' + clean.join('/')`) and Day 52 (Edge perimeter): (1) if `geoRegion === 'XX-BLOCKED'`, return `{ allowed: false, status: 403, outcome: 'GEO_RESTRICTED', publicPath, remaining: 0, headers: null }`; (2) compute `remaining = Math.max(0, maxAllowed - requestCount)` and if `requestCount > maxAllowed`, return `{ allowed: false, status: 429, outcome: 'RATE_LIMITED', publicPath, remaining: 0, headers: null }`; (3) otherwise return `{ allowed: true, status: 200, outcome: 'ALLOWED', publicPath, remaining, headers: { 'x-edge-user': userId, 'x-edge-role': role, 'x-edge-geo': geoRegion, 'x-edge-verified': 'true' } }`.",
    eStarter: lines(
      "function evaluateEdgeRouteGate(segments, userId, role, geoRegion, requestCount, maxAllowed) {",
      "  // 1) Strip (...) Route Groups -> publicPath; 2) 'XX-BLOCKED' -> 403 GEO_RESTRICTED; 3) requestCount > maxAllowed -> 429 RATE_LIMITED; 4) else 200 ALLOWED with x-edge-* headers",
      "  return {};",
      "}"
    ),
    eHint: "const clean = segments.filter(s => !(s.startsWith('(') && s.endsWith(')'))); const publicPath = '/' + clean.join('/'); if (geoRegion === 'XX-BLOCKED') return { allowed: false, status: 403, outcome: 'GEO_RESTRICTED', publicPath, remaining: 0, headers: null }; const remaining = Math.max(0, maxAllowed - requestCount); if (requestCount > maxAllowed) return { allowed: false, status: 429, outcome: 'RATE_LIMITED', publicPath, remaining: 0, headers: null }; return { allowed: true, status: 200, outcome: 'ALLOWED', publicPath, remaining, headers: { 'x-edge-user': userId, 'x-edge-role': role, 'x-edge-geo': geoRegion, 'x-edge-verified': 'true' } };",
    eTest: lines(
      "if (typeof evaluateEdgeRouteGate !== 'function') throw new Error('evaluateEdgeRouteGate not found');",
      "const segs = ['(portal)', 'jobs', '42'];",
      "const g1 = evaluateEdgeRouteGate(segs, 'u_101', 'Trader', 'us-east', 5, 5);",
      "if (g1.allowed !== true || g1.status !== 200 || g1.outcome !== 'ALLOWED' || g1.publicPath !== '/jobs/42' || g1.remaining !== 0 || g1.headers['x-edge-verified'] !== 'true' || g1.headers['x-edge-user'] !== 'u_101' || g1.headers['x-edge-role'] !== 'Trader' || segs.length !== 3) throw new Error('Inclusive boundary allowed gate failed');",
      "const g2 = evaluateEdgeRouteGate(['feed', '(.)photo', '9'], 'u_102', 'Member', 'eu-west', 6, 5);",
      "if (g2.allowed !== false || g2.status !== 429 || g2.outcome !== 'RATE_LIMITED' || g2.publicPath !== '/feed/(.)photo/9' || g2.remaining !== 0 || g2.headers !== null) throw new Error('Rate limit rejection failed');",
      "const g3 = evaluateEdgeRouteGate(['(admin)', 'users'], 'u_202', 'Admin', 'XX-BLOCKED', 1, 10);",
      "if (g3.allowed !== false || g3.status !== 403 || g3.outcome !== 'GEO_RESTRICTED' || g3.publicPath !== '/users' || g3.headers !== null) throw new Error('Geo fence must reject XX-BLOCKED first');",
      "const g4 = evaluateEdgeRouteGate([], 'u_303', 'Guest', 'ap-east', 0, 3);",
      "if (g4.allowed !== true || g4.status !== 200 || g4.publicPath !== '/' || g4.remaining !== 3 || g4.headers['x-edge-geo'] !== 'ap-east' || g4 === g1) throw new Error('Root zero-request check failed');"
    )
  },
  {
    title: "Streaming Hybrid Rendering & Partial Prerendering (PPR): Static Shells, Dynamic Holes & React Cache",
    desc: "Combine instant static shells with dynamic server streaming: prerender static HTML layouts at build time, stream Suspense holes with zero layout shift, deduplicate per-request fetches with React.cache(), and invalidate cached entries by tag.",
    syllabus: [
      "Partial Prerendering (PPR) architecture: static shells + dynamic Suspense holes.",
      "Skeleton bounding-box contracts and $RC swaps for zero Cumulative Layout Shift (CLS = 0.000).",
      "Request-scoped memoization and isolation via React.cache().",
      "Granular tag-based cache invalidation via revalidateTag() and performance budgeting."
    ],
    eTitle: "Edge-PPR Stream & Tag Gate (Days 52–53: Edge Rate Limits, PPR Budgets & Exact Tag Purging)",
    eLanguage: "javascript",
    eDesc: "Write `evaluateEdgePprGate(requestCount, maxAllowed, staticShellTtfbMs, totalStreamMs, cacheEntries, targetTag)` combining Day 52 (inclusive rate limit `allowed = requestCount <= maxAllowed`, `remaining = Math.max(0, maxAllowed - requestCount)`) and Day 53 (PPR SLA `isOptimal = staticShellTtfbMs <= 35 && totalStreamMs <= 100`, `ttfbGrade = staticShellTtfbMs <= 35 ? 'A+' : 'NEEDS_WORK'`, plus exact tag matching `purgedIds = cacheEntries.filter(e => Array.isArray(e.tags) && e.tags.includes(targetTag)).map(e => e.id)` preserving falsy IDs like `0` and `''`). Return `{ allowed, remaining, isOptimal, ttfbGrade, purgedIds, verdict: !allowed ? 'RATE_LIMITED' : (isOptimal ? 'PPR_OPTIMAL' : 'PPR_DEGRADED') }`.",
    eStarter: lines(
      "function evaluateEdgePprGate(requestCount, maxAllowed, staticShellTtfbMs, totalStreamMs, cacheEntries, targetTag) {",
      "  // 1) Compute allowed & clamped remaining; 2) compute isOptimal & ttfbGrade ('A+' vs 'NEEDS_WORK'); 3) filter purgedIds with Array.isArray; 4) verdict: 'RATE_LIMITED', 'PPR_OPTIMAL', or 'PPR_DEGRADED'",
      "  return {};",
      "}"
    ),
    eHint: "const allowed = requestCount <= maxAllowed; const remaining = Math.max(0, maxAllowed - requestCount); const isOptimal = staticShellTtfbMs <= 35 && totalStreamMs <= 100; const ttfbGrade = staticShellTtfbMs <= 35 ? 'A+' : 'NEEDS_WORK'; const purgedIds = cacheEntries.filter(e => Array.isArray(e.tags) && e.tags.includes(targetTag)).map(e => e.id); const verdict = !allowed ? 'RATE_LIMITED' : (isOptimal ? 'PPR_OPTIMAL' : 'PPR_DEGRADED'); return { allowed, remaining, isOptimal, ttfbGrade, purgedIds, verdict };",
    eTest: lines(
      "if (typeof evaluateEdgePprGate !== 'function') throw new Error('evaluateEdgePprGate not found');",
      "const entries = [{ id: 0, tags: ['jobs'] }, { id: '', tags: ['jobs'] }, { id: 'j2', tags: ['jobs-archive'] }, { id: 'j3' }];",
      "const r1 = evaluateEdgePprGate(5, 5, 35, 100, entries, 'jobs');",
      "if (r1.allowed !== true || r1.remaining !== 0 || r1.isOptimal !== true || r1.ttfbGrade !== 'A+' || r1.verdict !== 'PPR_OPTIMAL' || r1.purgedIds.length !== 2 || r1.purgedIds[0] !== 0 || r1.purgedIds[1] !== '') throw new Error('Inclusive boundary + falsy IDs failed');",
      "const r2 = evaluateEdgePprGate(2, 5, 20, 150, entries, 'jobs-archive');",
      "if (r2.allowed !== true || r2.remaining !== 3 || r2.isOptimal !== false || r2.ttfbGrade !== 'A+' || r2.verdict !== 'PPR_DEGRADED' || r2.purgedIds[0] !== 'j2') throw new Error('Fast shell slow stream check failed');",
      "const r3 = evaluateEdgePprGate(8, 5, 18, 45, entries, 'missing');",
      "if (r3.allowed !== false || r3.remaining !== 0 || r3.verdict !== 'RATE_LIMITED' || r3.purgedIds.length !== 0) throw new Error('Rate limited verdict failed');",
      "const r4 = evaluateEdgePprGate(0, 10, 40, 80, [], 'jobs');",
      "if (r4.allowed !== true || r4.remaining !== 10 || r4.isOptimal !== false || r4.ttfbGrade !== 'NEEDS_WORK' || r4.verdict !== 'PPR_DEGRADED' || entries.length !== 4) throw new Error('Slow shell grade failed');",
      "const r5 = evaluateEdgePprGate(1, 5, 36, 120, entries, 'jobs');",
      "if (r5.allowed !== true || r5.remaining !== 4 || r5.isOptimal !== false || r5.ttfbGrade !== 'NEEDS_WORK' || r5.verdict !== 'PPR_DEGRADED' || r5.purgedIds.length !== 2) throw new Error('Slow shell + slow stream check failed');"
    )
  },
  {
    title: "Server-Driven UI (SDUI) & Dynamic Component Engines: JSON Wire Schemas, Component Registries & Polymorphic Rendering",
    desc: "Decouple visual presentation and feature releases from native client deployments: transmit declarative JSON wire schemas, resolve components through polymorphic registries with resilient fallbacks, and execute safe client expressions without eval().",
    syllabus: [
      "Declarative JSON wire protocols and polymorphic component registries with fallback boundaries.",
      "Declarative action contracts, URL scheme sanitization, and centralized client event buses.",
      "Zero-eval safe expression evaluation sandboxes and prototype-pollution guards.",
      "Bidirectional versioned schema migrations and progressive streaming with Good CLS (< 0.1)."
    ],
    eTitle: "SDUI Dynamic Slot Auditor (Days 53–54: Exact Tag Matching, Recursive Node Count & Zero-Eval Visibility)",
    eLanguage: "javascript",
    eDesc: "Write `auditSduiDynamicSlot(node, viewer, targetTag)` combining Day 53 (exact `Array.isArray(n.tags) && n.tags.includes(targetTag)` matching) and Day 54 (recursive SDUI tree traversal + allowlisted visibility predicates): recursively walk `node` (safely ignoring `null` or non-object nodes/children without using `eval`/`Function`): (1) `totalNodes` counts every valid node in the tree regardless of visibility; (2) `taggedCount` counts valid nodes whose `tags` array includes `targetTag` exactly; (3) `visibleNodes` counts valid nodes whose `visibleIf` (if present, `{ field, op, value }` supporting `'==='`, `'!=='`, numeric `'>'`, `'<'` — for example `{ field: 'tier', op: '===', value: 'VIP' }` against `'VIP'` vs `'FREE'`; unknown ops return `false`) passes against `viewer[n.visibleIf.field]` AND whose ancestors are visible; (4) return `{ totalNodes, visibleNodes, taggedCount, status: visibleNodes > 0 ? 'STREAM_READY' : 'EMPTY_SLOT' }`.",
    eStarter: lines(
      "function auditSduiDynamicSlot(node, viewer, targetTag) {",
      "  // 1) Guard null/non-object nodes; 2) count totalNodes & exact taggedCount; 3) prune subtrees via allowlisted visibleIf (===, !==, >, <) for visibleNodes; 4) return status 'STREAM_READY' or 'EMPTY_SLOT'",
      "  return {};",
      "}"
    ),
    eHint: "const check = (a, op, b) => { switch (op) { case '===': return a === b; case '!==': return a !== b; case '>': return Number(a) > Number(b); case '<': return Number(a) < Number(b); default: return false; } }; let totalNodes = 0, visibleNodes = 0, taggedCount = 0; function walk(n, parentVis) { if (!n || typeof n !== 'object') return; totalNodes += 1; if (Array.isArray(n.tags) && n.tags.includes(targetTag)) taggedCount += 1; const selfVis = parentVis && (!n.visibleIf || check(viewer[n.visibleIf.field], n.visibleIf.op, n.visibleIf.value)); if (selfVis) visibleNodes += 1; if (Array.isArray(n.children)) for (const c of n.children) walk(c, selfVis); } walk(node, true); return { totalNodes, visibleNodes, taggedCount, status: visibleNodes > 0 ? 'STREAM_READY' : 'EMPTY_SLOT' };",
    eTest: lines(
      "if (typeof auditSduiDynamicSlot !== 'function') throw new Error('auditSduiDynamicSlot not found');",
      "if (/\\beval\\b|\\bFunction\\b/.test(auditSduiDynamicSlot.toString())) throw new Error('eval/Function forbidden');",
      "const tree = { type: 'Page', tags: ['hero'], children: [null, { type: 'Vip', tags: ['hero-v2'], visibleIf: { field: 'tier', op: '===', value: 'VIP' }, children: [{ type: 'Badge', tags: ['hero'] }] }, { type: 'Score', visibleIf: { field: 'score', op: '>', value: 9 }, tags: ['hero'] }] };",
      "const rFree = auditSduiDynamicSlot(tree, { tier: 'FREE', score: '10' }, 'hero');",
      "if (rFree.totalNodes !== 4 || rFree.visibleNodes !== 2 || rFree.taggedCount !== 3 || rFree.status !== 'STREAM_READY') throw new Error('FREE viewer subtree pruning + numeric > + exact tag failed');",
      "const rVip = auditSduiDynamicSlot(tree, { tier: 'VIP', score: '8' }, 'hero-v2');",
      "if (rVip.totalNodes !== 4 || rVip.visibleNodes !== 3 || rVip.taggedCount !== 1 || rVip.status !== 'STREAM_READY') throw new Error('VIP viewer check failed');",
      "const rUnsafe = auditSduiDynamicSlot({ type: 'Box', visibleIf: { field: 'a', op: '&& true', value: 1 } }, { a: 1 }, 'x');",
      "if (rUnsafe.totalNodes !== 1 || rUnsafe.visibleNodes !== 0 || rUnsafe.status !== 'EMPTY_SLOT') throw new Error('Unsafe operator must prune and return EMPTY_SLOT');",
      "const rNull = auditSduiDynamicSlot(null, {}, 'hero');",
      "if (rNull.totalNodes !== 0 || rNull.visibleNodes !== 0 || rNull.taggedCount !== 0 || rNull.status !== 'EMPTY_SLOT') throw new Error('Null root must return zero counts');",
      "const tree2 = { type: 'Root', tags: ['nav'], children: [{ type: 'A', visibleIf: { field: 'role', op: '!==', value: 'Guest' }, tags: ['nav'], children: [{ type: 'B', visibleIf: { field: 'age', op: '<', value: 10 }, tags: ['nav'] }] }] };",
      "const rOps = auditSduiDynamicSlot(tree2, { role: 'User', age: '9' }, 'nav');",
      "if (rOps.totalNodes !== 3 || rOps.visibleNodes !== 3 || rOps.taggedCount !== 3 || rOps.status !== 'STREAM_READY') throw new Error('!== and numeric < check failed');"
    )
  },
  {
    title: "Milestone 10: Enterprise Edge-Native Streaming Portal with Partial Prerendering (PPR), Edge Middleware & Server-Driven UI",
    desc: "The architectural capstone of Month 2 Block 11: assemble, optimize, and certify PinIT's enterprise streaming portal synthesizing Next.js App Router nested layouts, sliding-window Edge Middleware, Partial Prerendering with React.cache() and tag revalidation, and secure Server-Driven UI into a Grade A+ certified platform.",
    syllabus: [
      "App Router nested layouts, (portal) route groups, and subsystem health verification.",
      "Sliding-window Edge Middleware rate limits, expiry-checked JWT auth, and `x-edge-*` headers.",
      "Sorted Partial Prerendering streaming over HTTP/2+ DATA frames, React.cache(), and zero CLS.",
      "Secure Map-registry SDUI, zero-eval predicates, URL allowlists, and inclusive SLA certification."
    ],
    eTitle: "Milestone 10 Portal Gate (Days 54–55: Zero-Eval Predicate, Subsystem Readiness & SLA Certification)",
    eLanguage: "javascript",
    eDesc: "Write `certifyEdgePortalGate(subsystems, ttfbMs, authLatencyMs, cls, viewerRule)` combining Day 54 (allowlisted visibility check on `viewerRule = { valA, op, valB }` supporting `'==='`, `'!=='`, numeric `'>'`, `'<'` — e.g., `{ valA: 'VIP', op: '===', valB: 'VIP' }`; unknown ops return `false`) and Day 55 (Milestone 10 portal health & SLA): (1) compute `activeSubsystems = [subsystems.edge, subsystems.ppr, subsystems.sdui, subsystems.cache].filter(Boolean).length` and `ready = Boolean(subsystems.edge && subsystems.ppr && subsystems.sdui && subsystems.cache)`; (2) compute `slaOk = ttfbMs <= 35 && authLatencyMs <= 5 && cls <= 0.01`; (3) `certified = ready && rulePassed && slaOk`; (4) return `{ ready, activeSubsystems, rulePassed, certified, grade: certified ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT' }`.",
    eStarter: lines(
      "function certifyEdgePortalGate(subsystems, ttfbMs, authLatencyMs, cls, viewerRule) {",
      "  // 1) Evaluate allowlisted viewerRule -> rulePassed; 2) count activeSubsystems & ready; 3) check inclusive SLA (<=35, <=5, <=0.01); 4) return GRADE A+ PRODUCTION READY or NON-COMPLIANT",
      "  return {};",
      "}"
    ),
    eHint: "const evalRule = (r) => { if (!r) return false; switch (r.op) { case '===': return r.valA === r.valB; case '!==': return r.valA !== r.valB; case '>': return Number(r.valA) > Number(r.valB); case '<': return Number(r.valA) < Number(r.valB); default: return false; } }; const flags = [subsystems.edge, subsystems.ppr, subsystems.sdui, subsystems.cache]; const activeSubsystems = flags.filter(Boolean).length; const ready = Boolean(subsystems.edge && subsystems.ppr && subsystems.sdui && subsystems.cache); const rulePassed = evalRule(viewerRule); const slaOk = ttfbMs <= 35 && authLatencyMs <= 5 && cls <= 0.01; const certified = ready && rulePassed && slaOk; return { ready, activeSubsystems, rulePassed, certified, grade: certified ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT' };",
    eTest: lines(
      "if (typeof certifyEdgePortalGate !== 'function') throw new Error('certifyEdgePortalGate not found');",
      "const allOn = { edge: true, ppr: true, sdui: true, cache: true };",
      "const c1 = certifyEdgePortalGate(allOn, 35, 5, 0.01, { valA: '10', op: '>', valB: '9' });",
      "if (c1.ready !== true || c1.activeSubsystems !== 4 || c1.rulePassed !== true || c1.certified !== true || c1.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Inclusive boundary + numeric > certification failed');",
      "const c2 = certifyEdgePortalGate({ edge: true, ppr: false, sdui: true, cache: true }, 18, 2, 0, { valA: 'VIP', op: '===', valB: 'VIP' });",
      "if (c2.ready !== false || c2.activeSubsystems !== 3 || c2.rulePassed !== true || c2.certified !== false || c2.grade !== 'NON-COMPLIANT') throw new Error('Degraded subsystem check failed');",
      "const c3 = certifyEdgePortalGate(allOn, 18, 2, 0, { valA: 0, op: '===', valB: false });",
      "if (c3.ready !== true || c3.rulePassed !== false || c3.certified !== false || c3.grade !== 'NON-COMPLIANT') throw new Error('Strict === coercion guard failed');",
      "const c4 = certifyEdgePortalGate(allOn, 35.1, 2, 0, { valA: 'a', op: '!==', valB: 'b' });",
      "if (c4.certified !== false || c4.grade !== 'NON-COMPLIANT' || c4 === c1) throw new Error('ttfbMs SLA breach check failed');",
      "const c5 = certifyEdgePortalGate(allOn, 20, 5.1, 0, { valA: '9', op: '<', valB: '10' });",
      "if (c5.rulePassed !== true || c5.certified !== false || c5.grade !== 'NON-COMPLIANT') throw new Error('Auth latency SLA breach + numeric < check failed');"
    )
  }
,
// ── WEEK 12 (Days 56–60): Industrial Architecture Case Studies, RFC & Capstone ───────
  {
    title: "Industrial Architecture Case Study 1: High-Frequency Trading Desk & Financial Telemetry",
    desc: "Architect high-throughput institutional trading desk frontends in React: ingest WebSocket feeds via Web Workers within 60 FPS budgets, index fixed-capacity circular ring buffers with useSyncExternalStore, validate order book spreads with UX fat-finger guards, isolate federated widgets honestly, and dissect Knight Capital (2012) and SEC Rule 15c3-5.",
    syllabus: [
      "WebSocket/WebTransport ingestion via Web Workers, COOP/COEP SharedArrayBuffer, and 60 FPS budgets.",
      "Mutable Float64Array circular ring buffers, getRingBufferIndex(), and cached useSyncExternalStore snapshots.",
      "IEEE-754-safe calculateOrderBookSpread(), locked/crossed quote detection, and UX vs server risk gates.",
      "Error Boundaries vs cross-origin iframe/Worker isolation and Knight Capital (2012) / SEC Rule 15c3-5 forensics."
    ],
    eTitle: "Trading Desk Tick Gate (Days 55–56: Frame SLA Budget, Ring Buffer Slot & Spread Guard)",
    eLanguage: "javascript",
    eDesc: "Write `evaluateDeskTick(cursor, capacity, bestBid, bestAsk, frameWorkMs)` combining Day 55/56 SLA frame budgeting (`withinBudget = frameWorkMs <= 8.0`) and Day 56 trading desk telemetry: (1) compute `slot = cursor % capacity`; (2) compute `spread = Number((bestAsk - bestBid).toFixed(4))` and `isCrossed = bestBid >= bestAsk`; (3) set `status` to `'BLOCKED_CROSSED_BOOK'` if `isCrossed`, else `'TICK_COMMITTED'` if `withinBudget`, else `'THROTTLE_REQUIRED'`; (4) return `{ slot, spread, isCrossed, withinBudget, status }`.",
    eStarter: lines(
      "function evaluateDeskTick(cursor, capacity, bestBid, bestAsk, frameWorkMs) {",
      "  // 1) Ring buffer slot = cursor % capacity; 2) 4-decimal spread & isCrossed = bestBid >= bestAsk; 3) status: BLOCKED_CROSSED_BOOK, TICK_COMMITTED, or THROTTLE_REQUIRED",
      "  return {};",
      "}"
    ),
    eHint: "const slot = cursor % capacity; const spread = Number((bestAsk - bestBid).toFixed(4)); const isCrossed = bestBid >= bestAsk; const withinBudget = frameWorkMs <= 8.0; const status = isCrossed ? 'BLOCKED_CROSSED_BOOK' : (withinBudget ? 'TICK_COMMITTED' : 'THROTTLE_REQUIRED'); return { slot, spread, isCrossed, withinBudget, status };",
    eTest: lines(
      "if (typeof evaluateDeskTick !== 'function') throw new Error('evaluateDeskTick not found');",
      "const t1 = evaluateDeskTick(5003, 100, 100.1, 100.2, 8.0);",
      "if (t1.slot !== 3 || t1.spread !== 0.1 || t1.isCrossed !== false || t1.withinBudget !== true || t1.status !== 'TICK_COMMITTED') throw new Error('Normal float spread + inclusive frame budget failed');",
      "const t2 = evaluateDeskTick(1025, 1024, 100.5, 100.5, 4.2);",
      "if (t2.slot !== 1 || t2.spread !== 0 || t2.isCrossed !== true || t2.status !== 'BLOCKED_CROSSED_BOOK') throw new Error('Locked quote must report BLOCKED_CROSSED_BOOK');",
      "const t3 = evaluateDeskTick(7, 10, 10.0001, 10.0003, 9.5);",
      "if (t3.slot !== 7 || t3.spread !== 0.0002 || t3.isCrossed !== false || t3.withinBudget !== false || t3.status !== 'THROTTLE_REQUIRED') throw new Error('Frame overload must report THROTTLE_REQUIRED');",
      "const t4 = evaluateDeskTick(0, 8, 101.0, 100.8, 10.0);",
      "if (t4.slot !== 0 || t4.spread !== -0.2 || t4.isCrossed !== true || t4.status !== 'BLOCKED_CROSSED_BOOK' || t4 === t1) throw new Error('Crossed book priority over throttle failed');",
      "const t5 = evaluateDeskTick(13, 5, 100.5, 100.55, 4.8);",
      "if (t5.slot !== 3 || t5.spread !== 0.05 || t5.isCrossed !== false || t5.withinBudget !== true || t5.status !== 'TICK_COMMITTED') throw new Error('Non-power-of-two ring wrap failed');"
    )
  },
  {
    title: "Industrial Architecture Case Study 2: Global E-Commerce Streaming Architecture & PPR",
    desc: "Build resilient flash-sale e-commerce platforms: shield origin databases with token-bucket admission and RFC 5861 stale-if-error caching, stream Next.js PPR shells with strict zero CLS, purge SKUs via O(1) inverted tag indexes, compute penny-exact integer-cents previews, and dissect the 2018 Amazon Prime Day auto-scaling outage.",
    syllabus: [
      "Edge shielding (stale-while-revalidate + stale-if-error) and token-bucket admission gates.",
      "Single-response Next.js PPR streaming and IEEE-754-safe layout shift auditing.",
      "O(1) inverted-index tag meshes with realistic global CDN propagation (~150-300ms+).",
      "Integer-cents UX previews, server-authoritative checkout, and 2018 Prime Day launch forensics."
    ],
    eTitle: "Flash-Sale Launch Gate (Days 56–57: Token Bucket Shedding, IEEE-754 CLS & Pre-Warm Check)",
    eLanguage: "javascript",
    eDesc: "Write `auditFlashSaleGate(currentTokens, cost, shiftEntries, prewarmedPct)` combining Day 56 (IEEE-754 decimal rounding discipline) and Day 57 (Token Bucket admission + zero-CLS auditing + pre-warmed capacity): (1) `allowed = currentTokens >= cost`, `newBalance = allowed ? currentTokens - cost : currentTokens`; (2) `totalCls = Number(shiftEntries.reduce((acc, s) => acc + s, 0).toFixed(4))`, `passesCls = totalCls === 0`; (3) `capacityReady = prewarmedPct >= 100`; (4) `status` is `'GRADE A+ RETAIL READY'` if `allowed && passesCls && capacityReady`, else `'RATE_SHED'` if `!allowed`, else `'BLOCKED_LAUNCH_RISK'`; (5) return `{ allowed, newBalance, totalCls, passesCls, status }`.",
    eStarter: lines(
      "function auditFlashSaleGate(currentTokens, cost, shiftEntries, prewarmedPct) {",
      "  // 1) Token bucket allowed & newBalance; 2) 4-decimal totalCls & passesCls === 0; 3) status: GRADE A+ RETAIL READY, RATE_SHED, or BLOCKED_LAUNCH_RISK",
      "  return {};",
      "}"
    ),
    eHint: "const allowed = currentTokens >= cost; const newBalance = allowed ? currentTokens - cost : currentTokens; const totalCls = Number(shiftEntries.reduce((acc, s) => acc + s, 0).toFixed(4)); const passesCls = totalCls === 0; const status = (allowed && passesCls && prewarmedPct >= 100) ? 'GRADE A+ RETAIL READY' : (!allowed ? 'RATE_SHED' : 'BLOCKED_LAUNCH_RISK'); return { allowed, newBalance, totalCls, passesCls, status };",
    eTest: lines(
      "if (typeof auditFlashSaleGate !== 'function') throw new Error('auditFlashSaleGate not found');",
      "const f1 = auditFlashSaleGate(5, 5, [0, 0, 0], 100);",
      "if (f1.allowed !== true || f1.newBalance !== 0 || f1.totalCls !== 0 || f1.passesCls !== true || f1.status !== 'GRADE A+ RETAIL READY') throw new Error('Inclusive launch gate failed');",
      "const f2 = auditFlashSaleGate(1, 2, [0, 0], 100);",
      "if (f2.allowed !== false || f2.newBalance !== 1 || f2.status !== 'RATE_SHED') throw new Error('Token bucket shedding failed');",
      "const f3 = auditFlashSaleGate(10, 2, [0.1, 0.2], 100);",
      "if (f3.allowed !== true || f3.newBalance !== 8 || f3.totalCls !== 0.3 || f3.passesCls !== false || f3.status !== 'BLOCKED_LAUNCH_RISK') throw new Error('Float CLS breach check failed');",
      "const f4 = auditFlashSaleGate(10, 0, [], 80);",
      "if (f4.allowed !== true || f4.newBalance !== 10 || f4.totalCls !== 0 || f4.passesCls !== true || f4.status !== 'BLOCKED_LAUNCH_RISK' || f4 === f1) throw new Error('Under-warmed capacity must block launch');",
      "const f5 = auditFlashSaleGate(10, 3, [0.01234, 0.01234], 120);",
      "if (f5.allowed !== true || f5.newBalance !== 7 || f5.totalCls !== 0.0247 || f5.passesCls !== false || f5.status !== 'BLOCKED_LAUNCH_RISK') throw new Error('4-decimal CLS rounding failed');"
    )
  },
  {
    title: "Industrial Architecture Case Study 3: Enterprise Collaborative Workspace & Server-Driven UI",
    desc: "Design multi-tenant collaborative workspaces: normalize block documents into O(1) RecordMaps with findChildBlocks(), render zero-XSS polymorphic registries, track causality via per-replica Vector Clocks, detect arbitrary cycles via isAcyclicDependency() in memoized AST formulas, and run lazy v1->v3 schema migrations.",
    syllabus: [
      "Normalized O(1) RecordMap block architectures, DOM virtualization, and findChildBlocks().",
      "Zero-XSS Map block registries, allowlisted tags, React.lazy splitting, and fallback telemetry.",
      "Per-replica Vector Clocks (BEFORE/AFTER/CONCURRENT) and honest CRDT / UndoManager mechanics.",
      "Multi-node isAcyclicDependency() DAG cycle detection, memoized AST formulas, and lazy v1->v3 migrations."
    ],
    eTitle: "Workspace Graph Resolver (Days 57–58: Safe Child Block Lookup & Multi-Node DAG Cycle Guard)",
    eLanguage: "javascript",
    eDesc: "Write `resolveSafeWorkspaceGraph(recordMap, parentId, dependencies)` combining Day 57/58 safe O(1) indexed lookup hygiene and Day 58 RecordMap + DAG cycle detection: (1) resolve `parent = recordMap && Object.hasOwn(recordMap, parentId) ? recordMap[parentId] : null`; if `parent && Array.isArray(parent.content)`, collect existing child objects via `Object.hasOwn(recordMap, id)` + `.filter(Boolean)` and extract `childIds = kids.map(k => k.id)` without mutating `recordMap`; (2) walk `dependencies` (`{ node: nextNode | null }`) from every key with a per-path `Set` to compute `acyclic` (`false` on self-loops, 2-cycles, N-cycles, or lassos; `true` otherwise); (3) return `{ childCount: childIds.length, childIds, acyclic, status: acyclic ? (childIds.length > 0 ? 'WORKSPACE_READY' : 'EMPTY_BLOCK') : 'BLOCKED_CYCLE' }`.",
    eStarter: lines(
      "function resolveSafeWorkspaceGraph(recordMap, parentId, dependencies) {",
      "  // 1) Resolve ordered childIds via Object.hasOwn + Array.isArray + filter(Boolean); 2) check dependencies for self/2/N-node cycles -> acyclic; 3) status: WORKSPACE_READY, EMPTY_BLOCK, or BLOCKED_CYCLE",
      "  return {};",
      "}"
    ),
    eHint: "const parent = recordMap && Object.hasOwn(recordMap, parentId) ? recordMap[parentId] : null; const kids = (parent && Array.isArray(parent.content)) ? parent.content.map(id => (Object.hasOwn(recordMap, id) ? recordMap[id] : null)).filter(Boolean) : []; const childIds = kids.map(k => k.id); let acyclic = true; for (const start of Object.keys(dependencies || {})) { const seen = new Set([start]); let curr = dependencies[start]; while (curr != null && Object.hasOwn(dependencies, curr)) { if (seen.has(curr)) { acyclic = false; break; } seen.add(curr); curr = dependencies[curr]; } if (!acyclic || (curr != null && seen.has(curr))) { acyclic = false; break; } } return { childCount: childIds.length, childIds, acyclic, status: acyclic ? (childIds.length > 0 ? 'WORKSPACE_READY' : 'EMPTY_BLOCK') : 'BLOCKED_CYCLE' };",
    eTest: lines(
      "if (typeof resolveSafeWorkspaceGraph !== 'function') throw new Error('resolveSafeWorkspaceGraph not found');",
      "const map = { p1: { id: 'p1', content: ['c1', 'ghost', 'c2'] }, c1: { id: 'c1' }, c2: { id: 'c2' }, leaf: { id: 'leaf' } };",
      "const w1 = resolveSafeWorkspaceGraph(map, 'p1', { A: 'B', B: 'C', C: null });",
      "if (w1.childCount !== 2 || w1.childIds.join(',') !== 'c1,c2' || w1.acyclic !== true || w1.status !== 'WORKSPACE_READY') throw new Error('Valid workspace graph failed');",
      "const w2 = resolveSafeWorkspaceGraph(map, 'p1', { A: 'B', B: 'C', C: 'A' });",
      "if (w2.childCount !== 2 || w2.acyclic !== false || w2.status !== 'BLOCKED_CYCLE') throw new Error('3-node cycle detection failed');",
      "const w3 = resolveSafeWorkspaceGraph(map, 'leaf', { X: 'A', A: 'B', B: 'A' });",
      "if (w3.childCount !== 0 || w3.acyclic !== false || w3.status !== 'BLOCKED_CYCLE') throw new Error('Leaf + lasso cycle check failed');",
      "const w4 = resolveSafeWorkspaceGraph(map, 'missing', {});",
      "if (w4.childCount !== 0 || w4.childIds.length !== 0 || w4.acyclic !== true || w4.status !== 'EMPTY_BLOCK' || map.p1.content.length !== 3) throw new Error('Missing parent empty block check failed');",
      "const w5 = resolveSafeWorkspaceGraph(map, 'p1', { A: 'A' });",
      "if (w5.childCount !== 2 || w5.acyclic !== false || w5.status !== 'BLOCKED_CYCLE') throw new Error('Self-loop cycle check failed');"
    )
  },
  {
    title: "Principal Full-Stack React Architect RFC & System Design Defense",
    desc: "Operate as a Principal Full-Stack React Architect: author RFC-0104 with Architecture Review Board trade-offs, design a 50.0ms server-side processing latency budget alongside real network RTT, engineer a complete CLOSED/OPEN/HALF-OPEN edge circuit breaker, align Team Topologies with Zod runtime schemas, and build honest net-margin FinOps ROI models.",
    syllabus: [
      "Enterprise RFC authoring, Architecture Review Board trade-offs, and deep pillar specs.",
      "Server-side 50.0ms processing latency budgets via auditLatencyBudget() and W3C traceparent.",
      "Full 3-state Edge Circuit Breaker (CLOSED, OPEN, HALF-OPEN) and evaluateCircuitState().",
      "Team Topologies, 100% merge gates with Zod runtime schemas, and net-margin FinOps ROI."
    ],
    eTitle: "ARB Defense Gate (Days 58–59: DAG Acyclicity, Server Latency Budget & Circuit Breaker)",
    eLanguage: "javascript",
    eDesc: "Write `evaluateArbDefenseGate(stageDurations, maxBudgetMs, currentFailures, threshold, dependencies)` combining Day 58 (multi-node DAG acyclicity check on `dependencies`) and Day 59 (ARB processing latency budget + edge circuit breaker): (1) compute `totalDuration = Number(stageDurations.reduce((a, b) => a + b, 0).toFixed(2))` and `withinBudget = totalDuration <= maxBudgetMs`; (2) compute `circuitState = currentFailures >= threshold ? 'OPEN' : 'CLOSED'` and `canRoutePrimary = circuitState === 'CLOSED'`; (3) compute `acyclic` across `dependencies` (rejecting self-loops, 2-cycles, and N-node cycles); (4) return `{ totalDuration, withinBudget, circuitState, canRoutePrimary, acyclic, approved: withinBudget && canRoutePrimary && acyclic }`.",
    eStarter: lines(
      "function evaluateArbDefenseGate(stageDurations, maxBudgetMs, currentFailures, threshold, dependencies) {",
      "  // 1) Sum & round stageDurations to 2 decimals <= maxBudgetMs; 2) circuitState 'OPEN' vs 'CLOSED'; 3) check dependencies acyclicity; 4) approved = withinBudget && canRoutePrimary && acyclic",
      "  return {};",
      "}"
    ),
    eHint: "const totalDuration = Number(stageDurations.reduce((a, b) => a + b, 0).toFixed(2)); const withinBudget = totalDuration <= maxBudgetMs; const open = currentFailures >= threshold; const circuitState = open ? 'OPEN' : 'CLOSED'; const canRoutePrimary = !open; let acyclic = true; for (const start of Object.keys(dependencies || {})) { const seen = new Set([start]); let curr = dependencies[start]; while (curr != null && Object.hasOwn(dependencies, curr)) { if (seen.has(curr)) { acyclic = false; break; } seen.add(curr); curr = dependencies[curr]; } if (!acyclic || (curr != null && seen.has(curr))) { acyclic = false; break; } } return { totalDuration, withinBudget, circuitState, canRoutePrimary, acyclic, approved: withinBudget && canRoutePrimary && acyclic };",
    eTest: lines(
      "if (typeof evaluateArbDefenseGate !== 'function') throw new Error('evaluateArbDefenseGate not found');",
      "const a1 = evaluateArbDefenseGate([0.1, 0.2], 0.3, 2, 3, { a: 'b', b: null });",
      "if (a1.totalDuration !== 0.3 || a1.withinBudget !== true || a1.circuitState !== 'CLOSED' || a1.canRoutePrimary !== true || a1.acyclic !== true || a1.approved !== true) throw new Error('Float sum + closed circuit + acyclic approval failed');",
      "const a2 = evaluateArbDefenseGate([10, 5], 12, 1, 3, {});",
      "if (a2.totalDuration !== 15 || a2.withinBudget !== false || a2.approved !== false) throw new Error('Budget overrun must reject approval');",
      "const a3 = evaluateArbDefenseGate([4, 6], 20, 3, 3, {});",
      "if (a3.circuitState !== 'OPEN' || a3.canRoutePrimary !== false || a3.approved !== false) throw new Error('Inclusive circuit threshold OPEN must reject approval');",
      "const a4 = evaluateArbDefenseGate([], 10, 0, 2, { A: 'B', B: 'C', C: 'A' });",
      "if (a4.totalDuration !== 0 || a4.withinBudget !== true || a4.acyclic !== false || a4.approved !== false || a4 === a1) throw new Error('Cyclic DAG must reject approval');",
      "const a5 = evaluateArbDefenseGate([25, 25], 50, 1, 2, { X: 'X' });",
      "if (a5.totalDuration !== 50 || a5.withinBudget !== true || a5.circuitState !== 'CLOSED' || a5.acyclic !== false || a5.approved !== false) throw new Error('Exact budget + self-loop rejection failed');"
    )
  },
  {
    title: "Grand Master Capstone & Production Deployment Gate: HyperGrid Enterprise Autonomous Trading & Edge Streaming Portal",
    desc: "The crowning 60-day capstone of Full-Stack React Web Development: synthesize Month 1 React core patterns with Month 2 Concurrent React, RSC/PPR streaming, Edge security, and collaborative state into HyperGrid. Execute traffic-ratio blue/green canary migrations with 99.99% success gating, enforce 10-vector SLA checks with scoreSlaVectors(), pass chaos failover drills with idempotency keys, and earn certification via certifyCourseCompletion().",
    syllabus: [
      "Full 60-day Month 1 + Month 2 HyperGrid topology synthesis with real health validation.",
      "Zero-downtime blue/green traffic migration with 99.99% canary success threshold gating.",
      "10-Vector Production SLA Audit via scoreSlaVectors(): edge TTFB <= 25ms, 0.000 CLS, 60 FPS scheduling.",
      "Chaos failover with circuit breakers + idempotency keys and certifyCourseCompletion() accreditation."
    ],
    eTitle: "HyperGrid Capstone Certifier (Days 59–60: Latency Budget, 10-Vector SLA & 60-Day Graduation)",
    eLanguage: "javascript",
    eDesc: "Write `certifyHyperGridCapstone(resultsArray, stageDurations, maxBudgetMs, daysCompleted, milestonesDone)` combining Day 59 (server latency budget with `.toFixed(2)` rounding) and Day 60 (10-Vector SLA Scorecard + strict 60-Day Graduation Gate): (1) compute `totalDuration = Number(stageDurations.reduce((a, b) => a + b, 0).toFixed(2))` and `withinBudget = totalDuration <= maxBudgetMs`; (2) if `!resultsArray || resultsArray.length === 0`, set `score = 0` and `slaCertified = false`, else `score = Number(((resultsArray.filter(Boolean).length / resultsArray.length) * 100).toFixed(2))` and `slaCertified = resultsArray.every(Boolean)`; (3) `complete = slaCertified && withinBudget && daysCompleted === 60 && milestonesDone === 10`; (4) return `{ score, slaCertified, totalDuration, withinBudget, complete, title: complete ? 'DISTINGUISHED_FULL_STACK_REACT_ARCHITECT' : 'IN_PROGRESS' }`.",
    eStarter: lines(
      "function certifyHyperGridCapstone(resultsArray, stageDurations, maxBudgetMs, daysCompleted, milestonesDone) {",
      "  // 1) Round totalDuration (.toFixed(2)) <= maxBudgetMs; 2) empty-guarded score & slaCertified; 3) strict === 60 && === 10 + SLA + budget -> DISTINGUISHED_FULL_STACK_REACT_ARCHITECT or IN_PROGRESS",
      "  return {};",
      "}"
    ),
    eHint: "const totalDuration = Number(stageDurations.reduce((a, b) => a + b, 0).toFixed(2)); const withinBudget = totalDuration <= maxBudgetMs; const empty = !resultsArray || resultsArray.length === 0; const count = empty ? 0 : resultsArray.filter(Boolean).length; const score = empty ? 0 : Number(((count / resultsArray.length) * 100).toFixed(2)); const slaCertified = !empty && count === resultsArray.length; const complete = slaCertified && withinBudget && daysCompleted === 60 && milestonesDone === 10; return { score, slaCertified, totalDuration, withinBudget, complete, title: complete ? 'DISTINGUISHED_FULL_STACK_REACT_ARCHITECT' : 'IN_PROGRESS' };",
    eTest: lines(
      "if (typeof certifyHyperGridCapstone !== 'function') throw new Error('certifyHyperGridCapstone not found');",
      "const g1 = certifyHyperGridCapstone([true, true, true, true], [4.2, 1.8, 12.5, 22.0], 50, 60, 10);",
      "if (g1.score !== 100 || g1.slaCertified !== true || g1.totalDuration !== 40.5 || g1.withinBudget !== true || g1.complete !== true || g1.title !== 'DISTINGUISHED_FULL_STACK_REACT_ARCHITECT') throw new Error('Full graduate certification failed');",
      "const g2 = certifyHyperGridCapstone([true, false, true, true], [10, 10], 20, 60, 10);",
      "if (g2.score !== 75 || g2.slaCertified !== false || g2.withinBudget !== true || g2.complete !== false || g2.title !== 'IN_PROGRESS') throw new Error('Partial SLA must stay IN_PROGRESS');",
      "const g3 = certifyHyperGridCapstone([], [0.1, 0.2], 0.3, 60, 10);",
      "if (g3.score !== 0 || g3.slaCertified !== false || g3.totalDuration !== 0.3 || g3.withinBudget !== true || g3.complete !== false || g3.title !== 'IN_PROGRESS') throw new Error('Empty vector array must stay IN_PROGRESS');",
      "const g4 = certifyHyperGridCapstone([true, true], [30, 25], 50, 60, 10);",
      "if (g4.withinBudget !== false || g4.complete !== false || g4.title !== 'IN_PROGRESS') throw new Error('Budget breach must block graduation');",
      "const g5 = certifyHyperGridCapstone([true, true], [5, 5], 20, '60', 9);",
      "if (g5.complete !== false || g5.title !== 'IN_PROGRESS' || g5 === g1) throw new Error('Strict === 60 and === 10 required');"
    )
  }
];


export const REACT_30_DAYS_QUESTS = REACT_30_DAYS_CONFIGS.flatMap((cfg, i) =>
  buildEnrichedDayQuests('react-basics', i + 1, cfg)
);
