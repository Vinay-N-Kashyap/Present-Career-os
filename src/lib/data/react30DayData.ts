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
    desc: "Trace what happens when you open a website in plain steps: looking up an address with DNS, sending an HTTP request and receiving a response, turning HTML and CSS into pixels on screen, and understanding why modern apps use JavaScript and React.",
    syllabus: [
      "From web address to server: how URLs, IP addresses, and DNS connect your browser to the right computer.",
      "Browser conversations and page drawing: HTTP requests, status codes, HTML/DOM, CSS/CSSOM, Layout, Paint, and Compositing.",
      "Making pages interactive: JavaScript strings, console.log, simple functions, and why React describes UI cleanly."
    ],
    eTitle: "Build a Website URL (How a Website Works)",
    eDesc: "Write a function `buildSiteUrl(domain)` that returns `'https://'` followed by the domain name. Example: `buildSiteUrl('pinit.in')` returns `'https://pinit.in'`.",
    eStarter: lines(
      "function buildSiteUrl(domain) {",
      "  // Join 'https://' and domain using +",
      "  return '';",
      "}"
    ),
    eHint: "return 'https://' + domain;",
    eTest: lines(
      "if (typeof buildSiteUrl !== 'function') throw new Error('buildSiteUrl not found');",
      "if (buildSiteUrl('pinit.in') !== 'https://pinit.in') throw new Error('Expected https://pinit.in');",
      "if (buildSiteUrl('example.com') !== 'https://example.com') throw new Error('Expected https://example.com');",
      "if (buildSiteUrl('jobs.dev') !== 'https://jobs.dev') throw new Error('Expected https://jobs.dev');"
    ),
    aTitle: "Build an HTML Heading (How a Website Works)",
    aDesc: "Write a function `makeHeading(text)` that wraps `text` inside `'<h1>'` and `'</h1>'` tags. Example: `makeHeading('Job Tracker')` returns `'<h1>Job Tracker</h1>'`.",
    aStarter: lines(
      "function makeHeading(text) {",
      "  // Join '<h1>', text, and '</h1>' using +",
      "  return '';",
      "}"
    ),
    aHint: "return '<h1>' + text + '</h1>';",
    aTest: lines(
      "if (typeof makeHeading !== 'function') throw new Error('makeHeading not found');",
      "if (makeHeading('Job Tracker') !== '<h1>Job Tracker</h1>') throw new Error('Expected <h1>Job Tracker</h1>');",
      "if (makeHeading('Open Roles') !== '<h1>Open Roles</h1>') throw new Error('Expected <h1>Open Roles</h1>');",
      "if (makeHeading('Saved Jobs') !== '<h1>Saved Jobs</h1>') throw new Error('Expected <h1>Saved Jobs</h1>');"
    )
  },
  {
    title: "Variables and Data Types: Storing Job Tracker Data Safely",
    desc: "Store data cleanly in JavaScript using const and let, identify core types (strings, numbers, booleans, undefined, null) with typeof, build text and comparisons (+, >=, ===), and avoid real-world bugs like == coercion, decimal rounding errors, and accidental shared edits.",
    syllabus: [
      "Variables and core data types: choosing const vs let, naming cleanly, and checking string, number, boolean, undefined, and null.",
      "Building job text and rules: joining text safely, performing math, and using >= and === to return true/false answers.",
      "Everyday JavaScript traps: why == surprises beginners, how 0.1 + 0.2 breaks totals, and sticky-note copies vs shared folders."
    ],
    eTitle: "Describe a Job Card (Variables and Data Types)",
    eDesc: "Write a function `describeJob(title, salary)` that joins `title`, `' pays '`, and `salary` into one string. Example: `describeJob('Frontend Developer', 400000)` returns `'Frontend Developer pays 400000'`.",
    eStarter: lines(
      "function describeJob(title, salary) {",
      "  // Join title, ' pays ', and salary using +",
      "  return '';",
      "}"
    ),
    eHint: "return title + ' pays ' + salary;",
    eTest: lines(
      "if (typeof describeJob !== 'function') throw new Error('describeJob not found');",
      "if (describeJob('Frontend Developer', 400000) !== 'Frontend Developer pays 400000') throw new Error('Wrong text 1');",
      "if (describeJob('Backend Engineer', 600000) !== 'Backend Engineer pays 600000') throw new Error('Wrong text 2');",
      "if (describeJob('DevOps Specialist', 800000) !== 'DevOps Specialist pays 800000') throw new Error('Wrong text 3');"
    ),
    aTitle: "Check a Target Salary (Variables and Data Types)",
    aDesc: "Write a function `isGoodSalary(salary)` that returns `true` when `salary` is `500000` or more, and `false` otherwise.",
    aStarter: lines(
      "function isGoodSalary(salary) {",
      "  // Compare salary with 500000 using >=",
      "  return false;",
      "}"
    ),
    aHint: "return salary >= 500000;",
    aTest: lines(
      "if (typeof isGoodSalary !== 'function') throw new Error('isGoodSalary not found');",
      "if (isGoodSalary(500000) !== true) throw new Error('500000 should be true');",
      "if (isGoodSalary(499999) !== false) throw new Error('499999 should be false');",
      "if (isGoodSalary(900000) !== true) throw new Error('900000 should be true');",
      "if (isGoodSalary(300000) !== false) throw new Error('300000 should be false');"
    )
  },
  {
    title: "Functions and Making Decisions: Reusable Logic, if / else, and Arrow Functions",
    desc: "Write clean reusable functions and decision rules in JavaScript: function inputs and return values, if / else / else if branching, combining conditions with && and ||, arrow functions (=>), and bug-free Job Tracker helpers.",
    syllabus: [
      "Functions as reusable recipes: parameters, arguments, return vs console.log, and local scope.",
      "Making decisions cleanly: if, else, else if boundaries, &&, ||, !, and the ternary operator (? :).",
      "Modern arrow functions (=>), default values, and pure helper functions for your Job Tracker."
    ],
    eTitle: "Pass or Fail (Functions and Making Decisions)",
    eDesc: "Write `getResult(score)` that returns `'Pass'` when `score` is 40 or more, otherwise `'Fail'`.",
    eStarter: lines("function getResult(score) {", "  // Use if / else", "}"),
    eHint: "if (score >= 40) { return 'Pass'; } else { return 'Fail'; }",
    eTest: lines(
      "if (typeof getResult !== 'function') throw new Error('getResult not found');",
      "if (getResult(40) !== 'Pass') throw new Error('40 should Pass');",
      "if (getResult(75) !== 'Pass') throw new Error('75 should Pass');",
      "if (getResult(39) !== 'Fail') throw new Error('39 should Fail');"
    ),
    aTitle: "Full Name Arrow Function (Functions and Making Decisions)",
    aDesc: "Write an arrow function `fullName` that takes `first` and `last` and returns them joined with one space. Example: `fullName('Asha', 'Rao')` returns `'Asha Rao'`.",
    aStarter: lines("const fullName = (first, last) => {", "  // Return first + ' ' + last", "};"),
    aHint: "return first + ' ' + last;",
    aTest: lines(
      "if (typeof fullName !== 'function') throw new Error('fullName not found');",
      "if (fullName('Asha', 'Rao') !== 'Asha Rao') throw new Error('Expected Asha Rao but got ' + fullName('Asha', 'Rao'));",
      "if (fullName('Ravi', 'Kumar') !== 'Ravi Kumar') throw new Error('Expected Ravi Kumar but got ' + fullName('Ravi', 'Kumar'));",
      "if (fullName('Meera', 'Nair') !== 'Meera Nair') throw new Error('Expected Meera Nair but got ' + fullName('Meera', 'Nair'));"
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
    eTitle: "Make a Job (Arrays and Objects)",
    eDesc: "Write `makeJob(title, company)` that returns an object `{ title, company, status: 'applied' }`.",
    eStarter: lines("function makeJob(title, company) {", "  return {", "    // add title, company and status here", "  };", "}"),
    eHint: "return { title: title, company: company, status: 'applied' };",
    eTest: lines(
      "if (typeof makeJob !== 'function') throw new Error('makeJob not found');",
      "const j1 = makeJob('Developer', 'TCS');",
      "if (j1.title !== 'Developer' || j1.company !== 'TCS' || j1.status !== 'applied') throw new Error('makeJob 1 failed');",
      "const j2 = makeJob('Designer', 'Infosys');",
      "if (j2.title !== 'Designer' || j2.company !== 'Infosys' || j2.status !== 'applied') throw new Error('makeJob 2 failed');",
      "const j3 = makeJob('Analyst', 'Wipro');",
      "if (j3.title !== 'Analyst' || j3.company !== 'Wipro' || j3.status !== 'applied') throw new Error('makeJob 3 failed');"
    ),
    aTitle: "First and Last (Arrays and Objects)",
    aDesc: "Write `firstAndLast(list)` that returns a new array with the first and the last item of `list`.",
    aStarter: lines("function firstAndLast(list) {", "  // list[0] is the first item. What is the last?", "}"),
    aHint: "return [list[0], list[list.length - 1]];",
    aTest: lines(
      "if (typeof firstAndLast !== 'function') throw new Error('firstAndLast not found');",
      "const r1 = firstAndLast(['a', 'b', 'c', 'd']);",
      "if (!Array.isArray(r1) || r1[0] !== 'a' || r1[1] !== 'd' || r1.length !== 2) throw new Error('Expected [a, d]');",
      "const r2 = firstAndLast([10, 20, 30]);",
      "if (!Array.isArray(r2) || r2[0] !== 10 || r2[1] !== 30 || r2.length !== 2) throw new Error('Expected [10, 30]');",
      "const r3 = firstAndLast(['x', 'y']);",
      "if (!Array.isArray(r3) || r3[0] !== 'x' || r3[1] !== 'y' || r3.length !== 2) throw new Error('Expected [x, y]');"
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
    eTitle: "Job Titles Only (Loops and Array Helpers)",
    eDesc: "Write `getTitles(jobs)` that returns a new array containing only the `title` of each job, using `.map()`.",
    eStarter: lines("function getTitles(jobs) {", "  // Return jobs.map(job => ...)", "  return [];", "}"),
    eHint: "return jobs.map(job => job.title);",
    eTest: lines(
      "if (typeof getTitles !== 'function') throw new Error('getTitles not found');",
      "const t1 = getTitles([{ title: 'Dev' }, { title: 'Tester' }]);",
      "if (!Array.isArray(t1) || t1.length !== 2 || t1[0] !== 'Dev' || t1[1] !== 'Tester') throw new Error('Expected [Dev, Tester]');",
      "const t2 = getTitles([{ title: 'Lead' }, { title: 'Manager' }, { title: 'Director' }]);",
      "if (!Array.isArray(t2) || t2.length !== 3 || t2[0] !== 'Lead' || t2[1] !== 'Manager' || t2[2] !== 'Director') throw new Error('Expected 3 titles');",
      "const t3 = getTitles([{ title: 'Intern' }]);",
      "if (!Array.isArray(t3) || t3.length !== 1 || t3[0] !== 'Intern') throw new Error('Expected [Intern]');",
      "const tEmpty = getTitles([]);",
      "if (!Array.isArray(tEmpty) || tEmpty.length !== 0) throw new Error('Expected [] for empty jobs');"
    ),
    aTitle: "Only Interviews (Loops and Array Helpers)",
    aDesc: "Write `onlyInterviews(jobs)` that returns a new array containing only the jobs whose `status` is `'interview'`, using `.filter()`.",
    aStarter: lines("function onlyInterviews(jobs) {", "  // Return jobs.filter(job => ...)", "  return [];", "}"),
    aHint: "return jobs.filter(job => job.status === 'interview');",
    aTest: lines(
      "if (typeof onlyInterviews !== 'function') throw new Error('onlyInterviews not found');",
      "const r1 = onlyInterviews([{ id: 1, status: 'applied' }, { id: 2, status: 'interview' }, { id: 3, status: 'interview' }]);",
      "if (!Array.isArray(r1) || r1.length !== 2 || r1[0].id !== 2 || r1[1].id !== 3) throw new Error('Expected two interview jobs');",
      "const r2 = onlyInterviews([{ id: 4, status: 'rejected' }, { id: 5, status: 'applied' }]);",
      "if (!Array.isArray(r2) || r2.length !== 0) throw new Error('Expected zero interview jobs');",
      "const r3 = onlyInterviews([{ id: 6, status: 'interview' }]);",
      "if (!Array.isArray(r3) || r3.length !== 1 || r3[0].id !== 6) throw new Error('Expected single interview job');",
      "const rEmpty = onlyInterviews([]);",
      "if (!Array.isArray(rEmpty) || rEmpty.length !== 0) throw new Error('Expected [] for empty jobs');"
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
    eTitle: "Update a Job's Status (Modern JavaScript Shortcuts)",
    eDesc: "Write `updateStatus(job, status)` that returns a NEW object with the same details and the new `status`, without changing the original `job`.",
    eStarter: lines("function updateStatus(job, status) {", "  // Copy job with { ...job, ... } and set status", "  return {};", "}"),
    eHint: "return { ...job, status: status };",
    eTest: lines(
      "if (typeof updateStatus !== 'function') throw new Error('updateStatus not found');",
      "const job1 = { title: 'Dev', company: 'TCS', status: 'applied' };",
      "const u1 = updateStatus(job1, 'offer');",
      "if (u1.status !== 'offer' || u1.title !== 'Dev' || u1.company !== 'TCS' || u1 === job1) throw new Error('updateStatus 1 failed');",
      "if (job1.status !== 'applied') throw new Error('job1 was mutated');",
      "const job2 = { title: 'QA', company: 'Infosys', salary: 500000, status: 'interview' };",
      "const u2 = updateStatus(job2, 'rejected');",
      "if (u2.status !== 'rejected' || u2.title !== 'QA' || u2.company !== 'Infosys' || u2.salary !== 500000 || u2 === job2 || job2.status !== 'interview') throw new Error('updateStatus 2 failed');",
      "const job3 = { title: 'Lead', company: 'Zoho', remote: true, status: 'applied' };",
      "const u3 = updateStatus(job3, 'interview');",
      "if (u3.status !== 'interview' || u3.title !== 'Lead' || u3.company !== 'Zoho' || u3.remote !== true || u3 === job3 || job3.status !== 'applied') throw new Error('updateStatus 3 failed');"
    ),
    aTitle: "Job Card Text (Modern JavaScript Shortcuts)",
    aDesc: "Write `jobCard(job)` that unpacks `title` and `company` with destructuring and uses a template string to return `'Developer at Infosys'`.",
    aStarter: lines("function jobCard(job) {", "  // Unpack { title, company } from job and return template text", "  return '';", "}"),
    aHint: "const { title, company } = job; return `${title} at ${company}`;",
    aTest: lines(
      "if (typeof jobCard !== 'function') throw new Error('jobCard not found');",
      "if (jobCard({ title: 'Developer', company: 'Infosys' }) !== 'Developer at Infosys') throw new Error('jobCard 1 failed');",
      "if (jobCard({ title: 'Designer', company: 'Figma' }) !== 'Designer at Figma') throw new Error('jobCard 2 failed');",
      "if (jobCard({ title: 'Product Manager', company: 'Google' }) !== 'Product Manager at Google') throw new Error('jobCard 3 failed');"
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
    eTitle: "Count Jobs by Status (Modules & Job Actions)",
    eDesc: "Write `countByStatus(jobs)` that returns an object counting each status. Example: two applied and one offer gives `{ applied: 2, offer: 1 }`.",
    eStarter: lines("function countByStatus(jobs) {", "  // Count how many jobs exist for each job.status", "  return {};", "}"),
    eHint: "const counts = {}; for (const job of jobs) { counts[job.status] = (counts[job.status] || 0) + 1; } return counts;",
    eTest: lines(
      "if (typeof countByStatus !== 'function') throw new Error('countByStatus not found');",
      "const c1 = countByStatus([{ status: 'applied' }, { status: 'offer' }, { status: 'applied' }]);",
      "if (c1.applied !== 2 || c1.offer !== 1 || Object.keys(c1).length !== 2) throw new Error('countByStatus 1 failed');",
      "const c2 = countByStatus([{ status: 'rejected' }, { status: 'rejected' }]);",
      "if (c2.rejected !== 2 || Object.keys(c2).length !== 1) throw new Error('countByStatus 2 failed');",
      "const c3 = countByStatus([{ status: 'interview' }, { status: 'applied' }, { status: 'offer' }, { status: 'applied' }]);",
      "if (c3.interview !== 1 || c3.applied !== 2 || c3.offer !== 1 || Object.keys(c3).length !== 3) throw new Error('countByStatus 3 failed');",
      "const cEmpty = countByStatus([]);",
      "if (typeof cEmpty !== 'object' || cEmpty === null || Array.isArray(cEmpty) || Object.keys(cEmpty).length !== 0) throw new Error('countByStatus empty failed');"
    ),
    aTitle: "Add a Job (Modules & Job Actions)",
    aDesc: "Write `addJob(jobs, job)` that returns a NEW array with the job added at the end. Do not change the original array.",
    aStarter: lines("function addJob(jobs, job) {", "  // Return a brand-new array with job appended at the end", "  return [];", "}"),
    aHint: "return [...jobs, job];",
    aTest: lines(
      "if (typeof addJob !== 'function') throw new Error('addJob not found');",
      "const list1 = [{ id: 1, title: 'Dev' }];",
      "const r1 = addJob(list1, { id: 2, title: 'QA' });",
      "if (!Array.isArray(r1) || r1 === list1 || r1.length !== 2 || r1[0].id !== 1 || r1[1].id !== 2 || list1.length !== 1) throw new Error('addJob 1 failed');",
      "const list2 = [];",
      "const r2 = addJob(list2, { id: 10, title: 'PM' });",
      "if (!Array.isArray(r2) || r2 === list2 || r2.length !== 1 || r2[0].id !== 10 || list2.length !== 0) throw new Error('addJob 2 failed');",
      "const list3 = [{ id: 5 }, { id: 6 }];",
      "const r3 = addJob(list3, { id: 7 });",
      "if (!Array.isArray(r3) || r3 === list3 || r3.length !== 3 || r3[0].id !== 5 || r3[1].id !== 6 || r3[2].id !== 7 || list3.length !== 2) throw new Error('addJob 3 failed');"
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
    eTitle: "Greeting Component (Components & JSX)",
    eDesc: "Components return screen content. Write a TSX component `Greeting({ name }: { name: string })` that returns an `<h1>` element: `<h1>Hello, {name}</h1>`.",
    eLanguage: "tsx",
    eStarter: lines("function Greeting({ name }: { name: string }) {", "  // Return an h1 with 'Hello, ' and name", "  return null;", "}"),
    eHint: "return <h1>Hello, {name}</h1>;",
    eTest: lines(
      "if (typeof Greeting !== 'function') throw new Error('Greeting not found');",
      "const h1 = render(Greeting, { name: 'Asha' });",
      "if (h1 !== '<h1>Hello, Asha</h1>') throw new Error('Expected <h1>Hello, Asha</h1> but got ' + h1);",
      "const h2 = render(Greeting, { name: 'Ravi' });",
      "if (h2 !== '<h1>Hello, Ravi</h1>') throw new Error('Expected <h1>Hello, Ravi</h1> but got ' + h2);",
      "const h3 = render(Greeting, { name: 'Priya' });",
      "if (h3 !== '<h1>Hello, Priya</h1>') throw new Error('Expected <h1>Hello, Priya</h1> but got ' + h3);"
    ),
    aTitle: "Job Item Component (Components & JSX)",
    aDesc: "Write a TSX component `JobItem({ title, company }: { title: string; company: string })` that returns an `<li>` element: `<li>{title} - {company}</li>`.",
    aLanguage: "tsx",
    aStarter: lines("function JobItem({ title, company }: { title: string; company: string }) {", "  // Return an li with title and company", "  return null;", "}"),
    aHint: "return <li>{title} - {company}</li>;",
    aTest: lines(
      "if (typeof JobItem !== 'function') throw new Error('JobItem not found');",
      "const h1 = render(JobItem, { title: 'Dev', company: 'TCS' });",
      "if (h1 !== '<li>Dev - TCS</li>') throw new Error('Expected <li>Dev - TCS</li> but got ' + h1);",
      "const h2 = render(JobItem, { title: 'Designer', company: 'Wipro' });",
      "if (h2 !== '<li>Designer - Wipro</li>') throw new Error('Expected <li>Designer - Wipro</li> but got ' + h2);",
      "const h3 = render(JobItem, { title: 'PM', company: 'Google' });",
      "if (h3 !== '<li>PM - Google</li>') throw new Error('Expected <li>PM - Google</li> but got ' + h3);"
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
    eTitle: "Button With a Default Colour",
    eDesc: "Write a TSX component `Button({ label, color = 'blue' }: { label: string; color?: string })` that returns `<button className={color}>{label}</button>`. If no colour is given, default to `'blue'`.",
    eLanguage: "tsx",
    eStarter: lines("function Button({ label, color }: { label: string; color?: string }) {", "  // Default color to 'blue' when missing and return <button className={color}>{label}</button>", "  return null;", "}"),
    eHint: "const btnColor = color === undefined ? 'blue' : color;\n  return <button className={btnColor}>{label}</button>;",
    eTest: lines(
      "if (typeof Button !== 'function') throw new Error('Button not found');",
      "const h1 = render(Button, { label: 'Save' });",
      "if (h1 !== '<button class=\"blue\">Save</button>') throw new Error('Default colour should be blue, got ' + h1);",
      "const h2 = render(Button, { label: 'Delete', color: 'red' });",
      "if (h2 !== '<button class=\"red\">Delete</button>') throw new Error('Given colour should be used, got ' + h2);",
      "const h3 = render(Button, { label: 'Submit', color: 'green' });",
      "if (h3 !== '<button class=\"green\">Submit</button>') throw new Error('Given colour green should be used, got ' + h3);",
      "const h4 = render(Button, { label: 'Cancel', color: 'gray' });",
      "if (h4 !== '<button class=\"gray\">Cancel</button>') throw new Error('Given colour gray should be used, got ' + h4);"
    ),
    aTitle: "Badge Component",
    aDesc: "Write a TSX component `Badge({ count }: { count: number })` that returns `<span>No new jobs</span>` when count is 0, otherwise `<span>{count} new jobs</span>`.",
    aLanguage: "tsx",
    aStarter: lines("function Badge({ count }: { count: number }) {", "  // Return <span>No new jobs</span> when count === 0, else <span>{count} new jobs</span>", "  return null;", "}"),
    aHint: "return <span>{count === 0 ? 'No new jobs' : `${count} new jobs`}</span>;",
    aTest: lines(
      "if (typeof Badge !== 'function') throw new Error('Badge not found');",
      "const h1 = render(Badge, { count: 0 });",
      "if (h1 !== '<span>No new jobs</span>') throw new Error('0 count should give No new jobs, got ' + h1);",
      "const h2 = render(Badge, { count: 1 });",
      "if (h2 !== '<span>1 new jobs</span>') throw new Error('1 count should give 1 new jobs, got ' + h2);",
      "const h3 = render(Badge, { count: 3 });",
      "if (h3 !== '<span>3 new jobs</span>') throw new Error('3 count should give 3 new jobs, got ' + h3);",
      "const h4 = render(Badge, { count: 12 });",
      "if (h4 !== '<span>12 new jobs</span>') throw new Error('12 count should give 12 new jobs, got ' + h4);"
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
    eTitle: "Build a List",
    eDesc: "Write a TSX component `JobList({ items }: { items: string[] })` that returns an `<ul>` containing a keyed `<li>` for each item in `items`.",
    eLanguage: "tsx",
    eStarter: lines("function JobList({ items }: { items: string[] }) {", "  // Map items into <li key={item}>{item}</li> inside a <ul>", "  return null;", "}"),
    eHint: "return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;",
    eTest: lines(
      "if (typeof JobList !== 'function') throw new Error('JobList not found');",
      "const h1 = render(JobList, { items: ['Frontend', 'Backend'] });",
      "if (h1 !== '<ul><li>Frontend</li><li>Backend</li></ul>') throw new Error('Expected two items in ul, got ' + h1);",
      "const h2 = render(JobList, { items: ['DevOps'] });",
      "if (h2 !== '<ul><li>DevOps</li></ul>') throw new Error('Expected single item ul, got ' + h2);",
      "const h3 = render(JobList, { items: [] });",
      "if (h3 !== '<ul></ul>') throw new Error('Empty list should be <ul></ul>, got ' + h3);",
      "const h4 = render(JobList, { items: ['Design', 'Data', 'Mobile'] });",
      "if (h4 !== '<ul><li>Design</li><li>Data</li><li>Mobile</li></ul>') throw new Error('Expected three items in ul, got ' + h4);",
      "const el = JobList({ items: ['QA', 'SRE'] });",
      "const liKids = el && el.props && Array.isArray(el.props.children) ? el.props.children : [];",
      "if (liKids.length !== 2 || liKids.some((c) => c.key === null || c.key === undefined)) throw new Error('Each <li> element must include a key prop');"
    ),
    aTitle: "Are the Keys Unique?",
    aDesc: "Write `hasUniqueIds(jobs)` that returns `true` if no two jobs in `jobs` share the same `id`, and `false` if any duplicate `id` appears.",
    aStarter: lines("function hasUniqueIds(jobs) {", "  // Track seen IDs and return false as soon as a duplicate job.id appears", "  return false;", "}"),
    aHint: "const seen = new Set();\n  for (const job of jobs) { if (seen.has(job.id)) return false; seen.add(job.id); }\n  return true;",
    aTest: lines(
      "if (typeof hasUniqueIds !== 'function') throw new Error('hasUniqueIds not found');",
      "if (hasUniqueIds([{ id: 1 }, { id: 2 }]) !== true) throw new Error('1 and 2 are unique');",
      "if (hasUniqueIds([{ id: 1 }, { id: 1 }]) !== false) throw new Error('1 and 1 are not unique');",
      "if (hasUniqueIds([{ id: 10 }, { id: 20 }, { id: 10 }]) !== false) throw new Error('Non-adjacent duplicate 10 must return false');",
      "if (hasUniqueIds([{ id: 'a' }, { id: 'b' }, { id: 'c' }]) !== true) throw new Error('Distinct string IDs are unique');",
      "if (hasUniqueIds([]) !== true) throw new Error('Empty jobs array has no duplicates');"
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
    eTitle: "Empty or Not",
    eDesc: "Write a TSX component `StatusMessage({ jobs }: { jobs: unknown[] })` that returns `<p>No jobs yet. Add your first one!</p>` when `jobs` is empty, otherwise `<p>You have {jobs.length} jobs</p>`.",
    eLanguage: "tsx",
    eStarter: lines("function StatusMessage({ jobs }: { jobs: unknown[] }) {", "  // Return <p>No jobs yet. Add your first one!</p> if empty, or <p>You have {jobs.length} jobs</p>", "  return null;", "}"),
    eHint: "return <p>{jobs.length === 0 ? 'No jobs yet. Add your first one!' : `You have ${jobs.length} jobs`}</p>;",
    eTest: lines(
      "if (typeof StatusMessage !== 'function') throw new Error('StatusMessage not found');",
      "const joinText = (el) => Array.isArray(el?.props?.children) ? el.props.children.join('') : String(el?.props?.children ?? '');",
      "const h1 = render(StatusMessage, { jobs: [] });",
      "if (h1 !== '<p>No jobs yet. Add your first one!</p>') throw new Error('Expected empty message, got ' + h1);",
      "const h2 = render(StatusMessage, { jobs: [{}, {}] });",
      "if (h2 !== '<p>You have 2 jobs</p>') throw new Error('Expected 2 jobs message, got ' + h2);",
      "const h3 = render(StatusMessage, { jobs: [{}, {}, {}] });",
      "if (h3 !== '<p>You have 3 jobs</p>') throw new Error('Expected 3 jobs message, got ' + h3);",
      "const h4 = render(StatusMessage, { jobs: [{}, {}, {}, {}] });",
      "if (h4 !== '<p>You have 4 jobs</p>') throw new Error('Expected 4 jobs message, got ' + h4);",
      "const el0 = StatusMessage({ jobs: [] });",
      "const el2 = StatusMessage({ jobs: [{}, {}] });",
      "const el3 = StatusMessage({ jobs: [{}, {}, {}] });",
      "if (!el0 || el0.type !== 'p' || joinText(el0) !== 'No jobs yet. Add your first one!') throw new Error('Empty jobs must return <p> element');",
      "if (!el2 || el2.type !== 'p' || joinText(el2) !== 'You have 2 jobs') throw new Error('2 jobs must return <p> element');",
      "if (!el3 || el3.type !== 'p' || joinText(el3) !== 'You have 3 jobs') throw new Error('3 jobs must return <p> element');"
    ),
    aTitle: "Offer Badge",
    aDesc: "Write a TSX component `OfferBadge({ status }: { status: string })` that returns `<span className=\"badge-offer\">Offer!</span>` when status is `'offer'`, or `null` otherwise.",
    aLanguage: "tsx",
    aStarter: lines("function OfferBadge({ status }: { status: string }) {", "  // Return <span className=\"badge-offer\">Offer!</span> when status === 'offer', else null", "  return null;", "}"),
    aHint: "return status === 'offer' ? <span className=\"badge-offer\">Offer!</span> : null;",
    aTest: lines(
      "if (typeof OfferBadge !== 'function') throw new Error('OfferBadge not found');",
      "const h1 = render(OfferBadge, { status: 'offer' });",
      "if (h1 !== '<span class=\"badge-offer\">Offer!</span>') throw new Error('Expected Offer! badge, got ' + h1);",
      "const h2 = render(OfferBadge, { status: 'applied' });",
      "if (h2 !== '') throw new Error('Applied status should render nothing, got ' + h2);",
      "const h3 = render(OfferBadge, { status: 'interview' });",
      "if (h3 !== '') throw new Error('Interview status should render nothing, got ' + h3);",
      "const elOffer = OfferBadge({ status: 'offer' });",
      "if (!elOffer || elOffer.type !== 'span' || elOffer.props.className !== 'badge-offer' || elOffer.props.children !== 'Offer!') throw new Error('Offer must return matching span element');",
      "if (OfferBadge({ status: 'applied' }) !== null) throw new Error('Applied status must return null explicitly');",
      "if (OfferBadge({ status: 'interview' }) !== null) throw new Error('Interview status must return null explicitly');",
      "if (OfferBadge({ status: 'rejected' }) !== null) throw new Error('Rejected status must return null explicitly');",
      "if (OfferBadge({ status: '' }) !== null) throw new Error('Empty status must return null explicitly');"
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
    eTitle: "Counter Logic",
    eDesc: "Write `nextCount(count, action)` that returns `count + 1` for `'plus'`, `Math.max(0, count - 1)` for `'minus'` (never going below `0`), and `count` unchanged for any other action.",
    eStarter: lines("function nextCount(count, action) {", "  // Return updated count for 'plus' and 'minus' without dropping below 0", "  return null;", "}"),
    eHint: "if (action === 'plus') return count + 1;\n  if (action === 'minus') return Math.max(0, count - 1);\n  return count;",
    eTest: lines(
      "if (typeof nextCount !== 'function') throw new Error('nextCount not found');",
      "if (nextCount(2, 'plus') !== 3) throw new Error('2 plus should be 3');",
      "if (nextCount(10, 'plus') !== 11) throw new Error('10 plus should be 11');",
      "if (nextCount(2, 'minus') !== 1) throw new Error('2 minus should be 1');",
      "if (nextCount(0, 'minus') !== 0) throw new Error('Count must not go below 0');",
      "if (nextCount(5, 'reset') !== 5) throw new Error('Unknown action should leave count unchanged');"
    ),
    aTitle: "Toggle Saved Job State",
    aDesc: "Write `toggleSaved(job)` that returns a brand-new job object with `saved` flipped (`true` to `false` or `false` to `true`), keeping all other properties intact without mutating `job`.",
    aStarter: lines("function toggleSaved(job) {", "  // Return a new object copy with saved flipped to !job.saved", "  return null;", "}"),
    aHint: "return { ...job, saved: !job.saved };",
    aTest: lines(
      "if (typeof toggleSaved !== 'function') throw new Error('toggleSaved not found');",
      "const j1 = { id: 1, title: 'Frontend', saved: false };",
      "const r1 = toggleSaved(j1);",
      "if (!r1 || r1 === j1 || r1.saved !== true || r1.title !== 'Frontend' || j1.saved !== false) throw new Error('Expected new object with saved: true and original j1 untouched');",
      "const j2 = { id: 2, title: 'Backend', saved: true };",
      "const r2 = toggleSaved(j2);",
      "if (!r2 || r2 === j2 || r2.saved !== false || r2.id !== 2 || j2.saved !== true) throw new Error('Expected new object with saved: false and original j2 untouched');",
      "const j3 = { id: 3, company: 'Stripe', saved: false, notes: 'Ready' };",
      "const r3 = toggleSaved(j3);",
      "if (!r3 || r3 === j3 || r3.saved !== true || r3.company !== 'Stripe' || r3.notes !== 'Ready') throw new Error('Expected all extra properties preserved on new object');"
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
    eTitle: "Is It the Enter Key?",
    eDesc: "Write `isEnterKey(event)` that returns `true` only when `event.key` strictly equals `'Enter'`, and `false` for all other keys (such as `'Escape'`, `'enter'`, `' '`, or `'a'`).",
    eStarter: lines("function isEnterKey(event) {", "  // Return true only when event.key is 'Enter'", "  return false;", "}"),
    eHint: "return event.key === 'Enter';",
    eTest: lines(
      "if (typeof isEnterKey !== 'function') throw new Error('isEnterKey not found');",
      "if (isEnterKey({ key: 'Enter' }) !== true) throw new Error('Enter should return true');",
      "if (isEnterKey({ key: 'Escape' }) !== false) throw new Error('Escape should return false');",
      "if (isEnterKey({ key: 'enter' }) !== false) throw new Error('Lowercase enter should return false');",
      "if (isEnterKey({ key: ' ' }) !== false) throw new Error('Space should return false');",
      "if (isEnterKey({ key: 'a' }) !== false) throw new Error('a should return false');"
    ),
    aTitle: "Like Button Logic",
    aDesc: "Write `clickLike(post)` that returns a brand-new post object without mutating `post`. If `post.liked` is `false`, set `liked` to `true` and add `1` to `likes`; if `post.liked` is `true`, set `liked` to `false` and subtract `1` from `likes`, keeping all other properties intact.",
    aStarter: lines("function clickLike(post) {", "  // Return a fresh copy with liked toggled and likes adjusted by 1", "  return {};", "}"),
    aHint: "return post.liked ? { ...post, liked: false, likes: post.likes - 1 } : { ...post, liked: true, likes: post.likes + 1 };",
    aTest: lines(
      "if (typeof clickLike !== 'function') throw new Error('clickLike not found');",
      "const p1 = { id: 1, title: 'Frontend', liked: false, likes: 0 };",
      "const r1 = clickLike(p1);",
      "if (r1 === p1 || p1.liked !== false || p1.likes !== 0) throw new Error('Do not mutate the original post object');",
      "if (r1.liked !== true || r1.likes !== 1 || r1.id !== 1 || r1.title !== 'Frontend') throw new Error('Liking a 0-like post failed');",
      "const p2 = { id: 2, title: 'Backend', liked: false, likes: 5 };",
      "const r2 = clickLike(p2);",
      "if (r2 === p2 || p2.likes !== 5 || r2.liked !== true || r2.likes !== 6 || r2.title !== 'Backend') throw new Error('Liking a 5-like post failed');",
      "const p3 = { id: 3, title: 'Design', liked: true, likes: 12 };",
      "const r3 = clickLike(p3);",
      "if (r3 === p3 || p3.liked !== true || p3.likes !== 12 || r3.liked !== false || r3.likes !== 11 || r3.id !== 3) throw new Error('Unliking a 12-like post failed');"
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
    eTitle: "Check the Job Form",
    eDesc: "Write `validateJobForm(form)` that returns an array of error messages: add `'Title is required'` if `form.title` is empty or spaces only, and add `'Company is required'` if `form.company` is empty or spaces only. Return `[]` when both fields have text.",
    eStarter: lines("function validateJobForm(form) {", "  const errors = [];", "  // Check form.title and form.company (trim spaces) and push missing field messages", "  return errors;", "}"),
    eHint: "if (!form.title || !form.title.trim()) errors.push('Title is required'); if (!form.company || !form.company.trim()) errors.push('Company is required'); return errors;",
    eTest: lines(
      "if (typeof validateJobForm !== 'function') throw new Error('validateJobForm not found');",
      "const e1 = validateJobForm({ title: '', company: '' });",
      "if (!Array.isArray(e1) || e1.length !== 2 || e1[0] !== 'Title is required' || e1[1] !== 'Company is required') throw new Error('Both errors expected when both fields are empty');",
      "const e2 = validateJobForm({ title: '', company: 'TCS' });",
      "if (e2.length !== 1 || e2[0] !== 'Title is required') throw new Error('Missing title only should return Title is required');",
      "const e3 = validateJobForm({ title: 'Dev', company: '' });",
      "if (e3.length !== 1 || e3[0] !== 'Company is required') throw new Error('Missing company only should return Company is required');",
      "const e4 = validateJobForm({ title: '   ', company: 'Stripe' });",
      "if (e4.length !== 1 || e4[0] !== 'Title is required') throw new Error('Whitespace-only title should return Title is required');",
      "const e5 = validateJobForm({ title: 'Dev', company: 'TCS' });",
      "if (e5.length !== 0) throw new Error('A complete form should return an empty array');"
    ),
    aTitle: "Update One Field",
    aDesc: "Write `updateField(form, name, value)` that returns a brand-new form object with only the given `name` field updated to `value`, leaving the original `form` object untouched. Example: `updateField({ title: '' }, 'title', 'Dev')` gives `{ title: 'Dev' }`.",
    aStarter: lines("function updateField(form, name, value) {", "  // Return a new copy of form with only the [name] property updated", "  return {};", "}"),
    aHint: "return { ...form, [name]: value };",
    aTest: lines(
      "if (typeof updateField !== 'function') throw new Error('updateField not found');",
      "const f1 = { title: '', company: 'TCS' };",
      "const r1 = updateField(f1, 'title', 'Dev');",
      "if (r1 === f1 || r1.title !== 'Dev' || r1.company !== 'TCS' || f1.title !== '') throw new Error('updateField 1 failed');",
      "const f2 = { title: 'Dev', salary: 100 };",
      "const r2 = updateField(f2, 'salary', 200);",
      "if (r2 === f2 || r2.salary !== 200 || r2.title !== 'Dev' || f2.salary !== 100) throw new Error('updateField 2 failed');",
      "const f3 = { location: 'Remote' };",
      "const r3 = updateField(f3, 'status', 'open');",
      "if (r3 === f3 || r3.status !== 'open' || r3.location !== 'Remote' || f3.status !== undefined) throw new Error('updateField 3 failed');",
      "const f4 = { company: 'Acme', remote: false };",
      "const r4 = updateField(f4, 'company', 'Vercel');",
      "if (r4 === f4 || r4.company !== 'Vercel' || r4.remote !== false || f4.company !== 'Acme') throw new Error('updateField 4 failed');"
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
    eTitle: "Remove a Job",
    eDesc: "Write `removeJob(jobs, id)` that returns a brand-new array without the job matching `id`, leaving the original `jobs` array unchanged. Example: `removeJob([{ id: 1 }, { id: 2 }], 2)` gives `[{ id: 1 }]`.",
    eStarter: lines("function removeJob(jobs, id) {", "  // Return a new array without the job whose id matches", "  return [];", "}"),
    eHint: "return jobs.filter(job => job.id !== id);",
    eTest: lines(
      "if (typeof removeJob !== 'function') throw new Error('removeJob not found');",
      "const j1 = [{ id: 1, title: 'FE' }, { id: 2, title: 'BE' }, { id: 3, title: 'QA' }];",
      "const r1 = removeJob(j1, 2);",
      "if (!Array.isArray(r1) || r1 === j1 || j1.length !== 3) throw new Error('Do not mutate the original jobs array');",
      "if (r1.length !== 2 || r1[0].id !== 1 || r1[0].title !== 'FE' || r1[1].id !== 3) throw new Error('removeJob 1 failed');",
      "const j2 = [{ id: 5, title: 'Dev' }];",
      "const r2 = removeJob(j2, 5);",
      "if (r2 === j2 || j2.length !== 1 || r2.length !== 0) throw new Error('removeJob 2 failed');",
      "const j3 = [{ id: 10, title: 'PM' }, { id: 20, title: 'SRE' }];",
      "const r3 = removeJob(j3, 99);",
      "if (r3 === j3 || r3.length !== 2 || r3[0].id !== 10 || r3[1].id !== 20) throw new Error('removeJob 3 failed');",
      "const r4 = removeJob([], 1);",
      "if (!Array.isArray(r4) || r4.length !== 0) throw new Error('removeJob on empty array should return []');"
    ),
    aTitle: "Change a Job's Status",
    aDesc: "Write `changeJobStatus(jobs, id, status)` that returns a brand-new array where only the matching job has its `status` updated (keeping all other fields like `id` and `title` intact) and leaving the original array and objects untouched.",
    aStarter: lines("function changeJobStatus(jobs, id, status) {", "  // Return a new array with only the matching job's status updated", "  return [];", "}"),
    aHint: "return jobs.map(job => job.id === id ? { ...job, status } : job);",
    aTest: lines(
      "if (typeof changeJobStatus !== 'function') throw new Error('changeJobStatus not found');",
      "const j1 = [{ id: 1, title: 'Frontend', status: 'applied' }, { id: 2, title: 'Backend', status: 'applied' }];",
      "const r1 = changeJobStatus(j1, 2, 'interview');",
      "if (!Array.isArray(r1) || r1 === j1 || r1[1] === j1[1] || j1[1].status !== 'applied') throw new Error('Do not mutate original array or job object');",
      "if (r1.length !== 2 || r1[1].id !== 2 || r1[1].title !== 'Backend' || r1[1].status !== 'interview' || r1[0].status !== 'applied') throw new Error('changeJobStatus 1 failed');",
      "const j2 = [{ id: 3, title: 'QA', status: 'interview' }];",
      "const r2 = changeJobStatus(j2, 3, 'offer');",
      "if (r2 === j2 || j2[0].status !== 'interview' || r2[0].id !== 3 || r2[0].title !== 'QA' || r2[0].status !== 'offer') throw new Error('changeJobStatus 2 failed');",
      "const j3 = [{ id: 4, title: 'Design', status: 'applied' }];",
      "const r3 = changeJobStatus(j3, 99, 'rejected');",
      "if (r3 === j3 || r3[0].status !== 'applied' || r3[0].title !== 'Design') throw new Error('changeJobStatus 3 failed');",
      "const r4 = changeJobStatus([], 1, 'offer');",
      "if (!Array.isArray(r4) || r4.length !== 0) throw new Error('changeJobStatus on empty array should return []');"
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
    eTitle: "Should It Load Again?",
    eDesc: "Write `shouldReload(prevSearch, search)` that returns `true` whenever `prevSearch` and `search` are different strings, and `false` when they are identical.",
    eStarter: lines("function shouldReload(prevSearch, search) {", "  // Return true when the search value changed, false when unchanged", "  return false;", "}"),
    eHint: "return prevSearch !== search;",
    eTest: lines(
      "if (typeof shouldReload !== 'function') throw new Error('shouldReload not found');",
      "if (shouldReload('dev', 'devops') !== true) throw new Error('Changed search should reload');",
      "if (shouldReload('dev', 'dev') !== false) throw new Error('Same search should not reload');",
      "if (shouldReload('vue', 'dev') !== true) throw new Error('Same-length different search should reload');",
      "if (shouldReload('react', '') !== true) throw new Error('Cleared search should reload');",
      "if (shouldReload('', '') !== false) throw new Error('Two empty searches should not reload');"
    ),
    aTitle: "Timer Display",
    aDesc: "Write `formatTimer(seconds)` that returns a `'MM:SS'` string with two digits for minutes and two digits for seconds (for example, `0` gives `'00:00'`, `5` gives `'00:05'`, and `75` gives `'01:15'`).",
    aStarter: lines("function formatTimer(seconds) {", "  // Split total seconds into whole minutes and remaining seconds, then format as MM:SS", "  return '00:00';", "}"),
    aHint: "const m = Math.floor(seconds / 60); const s = seconds % 60; return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');",
    aTest: lines(
      "if (typeof formatTimer !== 'function') throw new Error('formatTimer not found');",
      "if (formatTimer(0) !== '00:00') throw new Error('0 should be 00:00');",
      "if (formatTimer(5) !== '00:05') throw new Error('5 should be 00:05');",
      "if (formatTimer(60) !== '01:00') throw new Error('60 should be 01:00');",
      "if (formatTimer(75) !== '01:15') throw new Error('75 should be 01:15');",
      "if (formatTimer(605) !== '10:05') throw new Error('605 should be 10:05');"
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
    eTitle: "Read the Server's Answer",
    eDesc: "Servers often answer with an envelope like `{ data: [...] }`. Write `parseJobsResponse(json)` that returns `json.data` when it is an array, or `[]` if `json` or `json.data` is missing.",
    eStarter: lines("function parseJobsResponse(json) {", "  // Return json.data when it is an array, otherwise return []", "  return [];", "}"),
    eHint: "return (json && Array.isArray(json.data)) ? json.data : [];",
    eTest: lines(
      "if (typeof parseJobsResponse !== 'function') throw new Error('parseJobsResponse not found');",
      "const r1 = parseJobsResponse({ data: [1, 2] });",
      "if (!Array.isArray(r1) || r1.length !== 2 || r1[0] !== 1 || r1[1] !== 2) throw new Error('Should return exact data array items');",
      "const r2 = parseJobsResponse({ data: [{ id: 1, title: 'Frontend' }, { id: 2, title: 'Backend' }, { id: 3, title: 'QA' }] });",
      "if (!Array.isArray(r2) || r2.length !== 3 || r2[0].title !== 'Frontend' || r2[2].title !== 'QA') throw new Error('Should return job objects intact');",
      "const r3 = parseJobsResponse({ data: [] });",
      "if (!Array.isArray(r3) || r3.length !== 0) throw new Error('Empty data array should return []');",
      "const r4 = parseJobsResponse({});",
      "if (!Array.isArray(r4) || r4.length !== 0) throw new Error('Missing data key should return []');",
      "const r5 = parseJobsResponse(null);",
      "if (!Array.isArray(r5) || r5.length !== 0) throw new Error('Null response should return []');"
    ),
    aTitle: "Request View Component",
    aDesc: "Write a TSX component `RequestView({ status }: { status: string })` that returns `<div>Loading...</div>` for `'loading'`, `<div>Something went wrong</div>` for `'error'`, and `<div>Done</div>` for `'success'`.",
    aLanguage: "tsx",
    aStarter: lines("function RequestView({ status }: { status: string }) {", "  // Return appropriate div based on status", "  return null;", "}"),
    aHint: "if (status === 'loading') return <div>Loading...</div>; if (status === 'error') return <div>Something went wrong</div>; return <div>Done</div>;",
    aTest: lines(
      "if (typeof RequestView !== 'function') throw new Error('RequestView not found');",
      "const e1 = RequestView({ status: 'loading' });",
      "if (!e1 || e1.type !== 'div' || e1.props.children !== 'Loading...') throw new Error('loading should return <div>Loading...</div>');",
      "const e2 = RequestView({ status: 'error' });",
      "if (!e2 || e2.type !== 'div' || e2.props.children !== 'Something went wrong') throw new Error('error should return <div>Something went wrong</div>');",
      "const e3 = RequestView({ status: 'success' });",
      "if (!e3 || e3.type !== 'div' || e3.props.children !== 'Done') throw new Error('success should return <div>Done</div>');",
      "const h1 = render(RequestView, { status: 'loading' });",
      "if (h1 !== '<div>Loading...</div>') throw new Error('loading should render Loading..., got ' + h1);",
      "const h2 = render(RequestView, { status: 'error' });",
      "if (h2 !== '<div>Something went wrong</div>') throw new Error('error should render Something went wrong, got ' + h2);",
      "const h3 = render(RequestView, { status: 'success' });",
      "if (h3 !== '<div>Done</div>') throw new Error('success should render Done, got ' + h3);"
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
    eTitle: "Join Class Names",
    eDesc: "Write `classNames(...names)` that joins only the truthy class names with a single space, skipping empty strings `''`, `false`, `null`, and `undefined`. Example: `classNames('card', '', false, 'active')` gives `'card active'`.",
    eStarter: lines("function classNames(...names) {", "  // Skip empty/falsy entries and join remaining names with a single space", "  return '';", "}"),
    eHint: "return names.filter(Boolean).join(' ');",
    eTest: lines(
      "if (typeof classNames !== 'function') throw new Error('classNames not found');",
      "if (classNames('card', '', 'active') !== 'card active') throw new Error('Expected card active');",
      "if (classNames('card', false, null, undefined) !== 'card') throw new Error('Expected card without falsy values');",
      "if (classNames('btn', false, 'btn-lg', '', 'primary') !== 'btn btn-lg primary') throw new Error('Expected btn btn-lg primary');",
      "if (classNames(false, null, 'selected') !== 'selected') throw new Error('Leading falsy values should be skipped');",
      "if (classNames('', false, null, undefined) !== '') throw new Error('All falsy values should return empty string');"
    ),
    aTitle: "Columns for Screen Size",
    aDesc: "Write `columnsFor(width)` that returns `1` when `width` is strictly below `600`, `2` when strictly below `1000`, and `3` for `1000` or wider.",
    aStarter: lines("function columnsFor(width) {", "  // Return 1 below 600, 2 below 1000, and 3 at 1000 or wider", "  return 1;", "}"),
    aHint: "if (width < 600) return 1; if (width < 1000) return 2; return 3;",
    aTest: lines(
      "if (typeof columnsFor !== 'function') throw new Error('columnsFor not found');",
      "if (columnsFor(375) !== 1) throw new Error('375px phone width should be 1 column');",
      "if (columnsFor(599) !== 1) throw new Error('599px should still be 1 column');",
      "if (columnsFor(600) !== 2) throw new Error('600px exact breakpoint should be 2 columns');",
      "if (columnsFor(800) !== 2) throw new Error('800px tablet width should be 2 columns');",
      "if (columnsFor(999) !== 2) throw new Error('999px should still be 2 columns');",
      "if (columnsFor(1000) !== 3) throw new Error('1000px exact breakpoint should be 3 columns');",
      "if (columnsFor(1366) !== 3) throw new Error('1366px desktop width should be 3 columns');"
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
    eTitle: "Which Page?",
    eDesc: "Write `matchRoute(path)` that returns `'home'` for `'/'`, `'jobs'` for `'/jobs'`, `'job-detail'` for `'/jobs/'` followed by a single non-empty id segment, and `'not-found'` for anything else.",
    eStarter: lines("function matchRoute(path) {", "  // check each address", "}"),
    eHint: "if (path === '/') return 'home'; if (path === '/jobs') return 'jobs'; const parts = path.split('/'); if (parts.length === 3 && parts[0] === '' && parts[1] === 'jobs' && parts[2]) return 'job-detail'; return 'not-found';",
    eTest: lines(
      "if (typeof matchRoute !== 'function') throw new Error('matchRoute not found');",
      "if (matchRoute('/') !== 'home') throw new Error('/ should be home');",
      "if (matchRoute('/jobs') !== 'jobs') throw new Error('/jobs should be jobs');",
      "if (matchRoute('/jobs/42') !== 'job-detail') throw new Error('/jobs/42 should be job-detail');",
      "if (matchRoute('/jobs/frontend-1') !== 'job-detail') throw new Error('/jobs/frontend-1 should be job-detail');",
      "if (matchRoute('/jobs/') !== 'not-found') throw new Error('/jobs/ without an id should be not-found');",
      "if (matchRoute('/jobs/42/edit') !== 'not-found') throw new Error('/jobs/42/edit should be not-found');",
      "if (matchRoute('/xyz') !== 'not-found') throw new Error('/xyz should be not-found');"
    ),
    aTitle: "Read the Job Id",
    aDesc: "Write `jobIdFromPath(path)` that returns the id string from `'/jobs/ID'` (exactly two path segments starting with `'jobs'`), or `null` for any other address.",
    aStarter: lines("function jobIdFromPath(path) {", "  const parts = path.split('/');", "  // parts for '/jobs/42' are ['', 'jobs', '42']", "}"),
    aHint: "return parts.length === 3 && parts[0] === '' && parts[1] === 'jobs' && parts[2] ? parts[2] : null;",
    aTest: lines(
      "if (typeof jobIdFromPath !== 'function') throw new Error('jobIdFromPath not found');",
      "if (jobIdFromPath('/jobs/42') !== '42') throw new Error('Expected 42 for /jobs/42');",
      "if (jobIdFromPath('/jobs/react-99') !== 'react-99') throw new Error('Expected react-99 for /jobs/react-99');",
      "if (jobIdFromPath('/jobs') !== null) throw new Error('Expected null for /jobs');",
      "if (jobIdFromPath('/jobs/') !== null) throw new Error('Expected null for trailing slash /jobs/');",
      "if (jobIdFromPath('/jobs/42/edit') !== null) throw new Error('Expected null for nested /jobs/42/edit');",
      "if (jobIdFromPath('/users/42') !== null) throw new Error('Expected null for /users/42');",
      "if (jobIdFromPath('/') !== null) throw new Error('Expected null for /');"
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
    eTitle: "Search Jobs",
    eDesc: "Write `searchJobs(jobs, text)` that returns a new array of jobs whose title contains `text`, ignoring upper/lower case. Empty text returns all jobs without mutating the input array.",
    eStarter: lines("function searchJobs(jobs, text) {", "  const q = text.toLowerCase();", "  // filter titles that include q", "}"),
    eHint: "return jobs.filter(job => job.title.toLowerCase().includes(q));",
    eTest: lines(
      "if (typeof searchJobs !== 'function') throw new Error('searchJobs not found');",
      "const jobs = [{ title: 'React Developer' }, { title: 'Java Developer' }, { title: 'Tester' }];",
      "const r1 = searchJobs(jobs, 'react');",
      "if (!Array.isArray(r1) || r1.length !== 1 || r1[0].title !== 'React Developer') throw new Error('react should match React Developer');",
      "const r2 = searchJobs(jobs, 'DEVELOPER');",
      "if (r2.length !== 2 || r2[0].title !== 'React Developer' || r2[1].title !== 'Java Developer') throw new Error('DEVELOPER should match both Developer jobs');",
      "const r3 = searchJobs(jobs, '');",
      "if (r3.length !== 3) throw new Error('Empty text should return all 3 jobs');",
      "const r4 = searchJobs(jobs, 'python');",
      "if (r4.length !== 0) throw new Error('Unknown query should return empty array');",
      "const other = [{ title: 'UI Designer' }, { title: 'Backend Node' }];",
      "const r5 = searchJobs(other, 'node');",
      "if (r5.length !== 1 || r5[0].title !== 'Backend Node') throw new Error('Should search any jobs array dynamically');",
      "if (jobs.length !== 3) throw new Error('searchJobs must not mutate the original jobs array');"
    ),
    aTitle: "A Counter Maker",
    aDesc: "Write `createCounter(start)` that returns an object with `increment()` (adds 1) and `value()` (returns the current number). Each counter keeps its own private count, just like a React hook.",
    aStarter: lines("function createCounter(start) {", "  let count = start;", "  return {", "    // increment and value functions", "  };", "}"),
    aHint: "return { increment: () => { count = count + 1; }, value: () => count };",
    aTest: lines(
      "if (typeof createCounter !== 'function') throw new Error('createCounter not found');",
      "const c1 = createCounter(5);",
      "if (c1.value() !== 5) throw new Error('Expected initial value 5');",
      "c1.increment();",
      "if (c1.value() !== 6) throw new Error('Expected 6 after one increment');",
      "c1.increment();",
      "if (c1.value() !== 7) throw new Error('Expected 7 after two increments');",
      "const c2 = createCounter(0);",
      "if (c2.value() !== 0) throw new Error('Expected initial value 0 for second counter');",
      "c2.increment();",
      "if (c2.value() !== 1) throw new Error('Expected 1 after incrementing second counter');",
      "if (c1.value() !== 7) throw new Error('Incrementing c2 must not change c1');",
      "const c3 = createCounter(10);",
      "c3.increment(); c3.increment(); c3.increment();",
      "if (c3.value() !== 13) throw new Error('Expected 13 after three increments from 10');"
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
    eTitle: "Context Fallback Resolver",
    eDesc: "Write `resolveContextValue(providers, contextId, fallback)` that returns `providers[contextId]` whenever it is provided (not `undefined`, even if it is `false`, `0`, or `''`), otherwise returns `fallback`.",
    eStarter: lines("function resolveContextValue(providers, contextId, fallback) {", "  // return matching provider value or fallback", "  return fallback;", "}"),
    eHint: "return providers[contextId] !== undefined ? providers[contextId] : fallback;",
    eTest: lines(
      "if (typeof resolveContextValue !== 'function') throw new Error('resolveContextValue not found');",
      "const p = { ctx_theme: 'dark', ctx_auth: 'admin', ctx_compact: false, ctx_count: 0, ctx_query: '' };",
      "if (resolveContextValue(p, 'ctx_theme', 'light') !== 'dark') throw new Error('Failed to resolve existing string context');",
      "if (resolveContextValue(p, 'ctx_auth', 'guest') !== 'admin') throw new Error('Failed to resolve ctx_auth');",
      "if (resolveContextValue(p, 'ctx_locale', 'en-US') !== 'en-US') throw new Error('Missing key should return fallback');",
      "if (resolveContextValue(p, 'ctx_compact', true) !== false) throw new Error('Falsy boolean false must not trigger fallback');",
      "if (resolveContextValue(p, 'ctx_count', 10) !== 0) throw new Error('Falsy number 0 must not trigger fallback');",
      "if (resolveContextValue(p, 'ctx_query', 'react') !== '') throw new Error('Empty string must not trigger fallback');",
      "if (resolveContextValue({}, 'ctx_theme', 'light') !== 'light') throw new Error('Empty providers should return fallback');",
      "if (resolveContextValue({ ctx_currency: 'INR' }, 'ctx_currency', 'USD') !== 'INR') throw new Error('Should resolve dynamic provider keys');"
    ),
    aTitle: "Dispatch Identity Stability Guard",
    aDesc: "Write `canDispatchBypassRender(lastDispatch, nextDispatch)` that returns strictly `true` if both values are identical under `Object.is`, otherwise `false`.",
    aStarter: lines("function canDispatchBypassRender(lastDispatch, nextDispatch) {", "  // return true if dispatch identity is strictly identical", "  return false;", "}"),
    aHint: "return Object.is(lastDispatch, nextDispatch);",
    aTest: lines(
      "if (typeof canDispatchBypassRender !== 'function') throw new Error('canDispatchBypassRender not found');",
      "const d1 = () => {};",
      "const d2 = () => {};",
      "if (canDispatchBypassRender(d1, d1) !== true) throw new Error('Identical dispatch reference should return true');",
      "if (canDispatchBypassRender(d2, d2) !== true) throw new Error('Second identical dispatch should return true');",
      "if (canDispatchBypassRender(d1, () => {}) !== false) throw new Error('Fresh inline function reference should return false');",
      "if (canDispatchBypassRender(d1, d2) !== false) throw new Error('Different dispatch references should return false');",
      "if (canDispatchBypassRender('dark', 'dark') !== true) throw new Error('Identical primitive strings should return true');",
      "if (canDispatchBypassRender('dark', 'light') !== false) throw new Error('Different primitive strings should return false');",
      "if (canDispatchBypassRender(NaN, NaN) !== true) throw new Error('Object.is(NaN, NaN) should return true');"
    )
  },

  // ── WEEK 4: Build, ship and get job-ready ──────────────────────────────────
  {
    title: "Keeping React Fast: React.memo, useMemo, useCallback & Shallow Prop Comparison",
    desc: "Keep large React job lists snappy without premature over-engineering. Learn why components re-render, skip unchanged PinIT cards with React.memo, shallowEqualProps(objA, objB), and customArePropsEqual(prevProps, nextProps), cache expensive filtering with useMemo, keep callbacks stable with useCallback, and measure first with React DevTools Profiler.",
    syllabus: [
      "Default parent-to-child re-renders: when re-renders are harmless vs when repeated cards slow down typing.",
      "React.memo & shallow prop comparison: building shallowEqualProps(objA, objB) with Object.is and customArePropsEqual(prev, next).",
      "useMemo, useCallback & React DevTools Profiler: caching list filters, stabilizing callbacks, and verifying gray skipped bars."
    ],
    eTitle: "Shallow Equal Props Evaluator",
    eDesc: "Write `shallowEqualProps(objA, objB)` that returns `true` if `objA` and `objB` are identical under `Object.is` or are both non-null objects with the exact same own top-level keys and `Object.is`-equal values (shallow, one level deep).",
    eStarter: lines("function shallowEqualProps(objA, objB) {", "  // return true if all top level keys match using Object.is", "  return false;", "}"),
    eHint: lines("if (Object.is(objA, objB)) return true;", "if (!objA || !objB || typeof objA !== 'object' || typeof objB !== 'object') return false;", "const keysA = Object.keys(objA); const keysB = Object.keys(objB);", "if (keysA.length !== keysB.length) return false;", "for (let k of keysA) {", "  if (!Object.prototype.hasOwnProperty.call(objB, k) || !Object.is(objA[k], objB[k])) return false;", "}", "return true;"),
    eTest: lines(
      "if (typeof shallowEqualProps !== 'function') throw new Error('shallowEqualProps not found');",
      "const p1 = { id: 10, title: 'Item' }; const p2 = { id: 10, title: 'Item' }; const p3 = { id: 10, title: 'Changed' };",
      "if (shallowEqualProps(p1, p1) !== true) throw new Error('Same object reference should return true');",
      "if (shallowEqualProps(p1, p2) !== true) throw new Error('Equal top-level primitive props should return true');",
      "if (shallowEqualProps(p1, p3) !== false) throw new Error('Modified prop value should return false');",
      "if (shallowEqualProps(p1, { ...p1, extra: true }) !== false) throw new Error('Extra key should return false');",
      "if (shallowEqualProps({ a: undefined }, { b: undefined }) !== false) throw new Error('Different key names with undefined values should return false');",
      "if (shallowEqualProps({ job: { id: 1 } }, { job: { id: 1 } }) !== false) throw new Error('Fresh nested objects must fail shallow equality');",
      "if (shallowEqualProps({ score: NaN }, { score: NaN }) !== true) throw new Error('NaN values should match under Object.is');",
      "if (shallowEqualProps({ z: +0 }, { z: -0 }) !== false) throw new Error('+0 and -0 must differ under Object.is');",
      "if (shallowEqualProps(null, {}) !== false) throw new Error('null and {} must return false');"
    ),
    aTitle: "Custom Domain Props Comparator",
    aDesc: "Write `customArePropsEqual(prevProps, nextProps)` returning strictly `true` if both `id` and `version` match (ignoring extra metadata like `meta`), otherwise `false`.",
    aStarter: lines("function customArePropsEqual(prevProps, nextProps) {", "  // return true if id and version are equal, ignoring other fields", "  return false;", "}"),
    aHint: "return prevProps.id === nextProps.id && prevProps.version === nextProps.version;",
    aTest: lines(
      "if (typeof customArePropsEqual !== 'function') throw new Error('customArePropsEqual not found');",
      "const a = { id: 'x', version: 2, meta: { ts: 100 } }; const b = { id: 'x', version: 2, meta: { ts: 200 } }; const c = { id: 'x', version: 3, meta: { ts: 100 } }; const d = { id: 'y', version: 2, meta: { ts: 100 } };",
      "if (customArePropsEqual(a, b) !== true) throw new Error('Equal id and version with different meta should return true');",
      "if (customArePropsEqual(a, c) !== false) throw new Error('Version mismatch should return false');",
      "if (customArePropsEqual(a, d) !== false) throw new Error('Id mismatch with same version should return false');",
      "if (customArePropsEqual({ id: 'job-42', version: 5, meta: 1 }, { id: 'job-42', version: 5, meta: 9 }) !== true) throw new Error('Second matching job pair should return true');",
      "if (customArePropsEqual({ id: 'job-42', version: 5 }, { id: 'job-99', version: 6 }) !== false) throw new Error('Different id and version should return false');"
    )
  },
  {
    title: "Loading Code Only When Needed: Code Splitting, Dynamic import() & React.lazy",
    desc: "Make the PinIT Job Tracker open fast on mobile and slower connections by splitting large JavaScript bundles. Learn dynamic import(), top-level React.lazy with Suspense fallbacks, route-based splitting with planSplitPayload(), hover prefetching, tree-shaking named imports, and measuring payload savings with calculateBundleReduction().",
    syllabus: [
      "Monolithic bundles vs code splitting: deferring heavy screens and computing safe savings with calculateBundleReduction().",
      "Dynamic import(), React.lazy & Suspense: downloading modules once on demand and wrapping lazy components safely.",
      "Route-based splitting, hover prefetching, tree-shaking & size budgets: planning initial vs deferred KB with planSplitPayload()."
    ],
    eTitle: "Bundle Size Reduction Calculator",
    eDesc: "Write `calculateBundleReduction(monolithicKb, initialChunksKb)` returning the rounded whole percentage of deferred KB. Return `0` if `monolithicKb <= 0` or `initialChunksKb >= monolithicKb`, and `100` if `initialChunksKb <= 0`.",
    eStarter: lines("function calculateBundleReduction(monolithicKb, initialChunksKb) {", "  // return rounded percentage of deferred KB with safe bounds", "  return 0;", "}"),
    eHint: "if (monolithicKb <= 0 || initialChunksKb >= monolithicKb) return 0; if (initialChunksKb <= 0) return 100; return Math.round(((monolithicKb - initialChunksKb) / monolithicKb) * 100);",
    eTest: lines(
      "if (typeof calculateBundleReduction !== 'function') throw new Error('calculateBundleReduction not found');",
      "if (calculateBundleReduction(1000, 300) !== 70) throw new Error('Expected 70% reduction for 1000 -> 300');",
      "if (calculateBundleReduction(500, 250) !== 50) throw new Error('Expected 50% reduction for 500 -> 250');",
      "if (calculateBundleReduction(1200, 400) !== 67) throw new Error('Expected rounded 67% reduction for 1200 -> 400');",
      "if (calculateBundleReduction(800, 800) !== 0) throw new Error('Equal sizes should return 0%');",
      "if (calculateBundleReduction(800, 950) !== 0) throw new Error('Larger initial chunk should return 0%');",
      "if (calculateBundleReduction(0, 100) !== 0) throw new Error('Zero monolithic size should return 0');",
      "if (calculateBundleReduction(400, 0) !== 100) throw new Error('Zero initial chunk should return 100%');"
    ),
    aTitle: "Route Chunk Payload Planner",
    aDesc: "Write `planSplitPayload(chunks, activeRoute)` where each chunk has `{ name, route, kb, eager }`. Return `{ initialKb, activeRouteKb, deferredKb }` summing eager chunks into `initialKb`, non-eager chunks matching `activeRoute` into `activeRouteKb`, and all other non-eager chunks into `deferredKb`.",
    aStarter: lines("function planSplitPayload(chunks, activeRoute) {", "  let initialKb = 0, activeRouteKb = 0, deferredKb = 0;", "  // classify each chunk into initialKb, activeRouteKb, or deferredKb", "  return { initialKb, activeRouteKb, deferredKb };", "}"),
    aHint: lines("for (const chunk of chunks) {", "  if (chunk.eager) initialKb += chunk.kb;", "  else if (chunk.route === activeRoute) activeRouteKb += chunk.kb;", "  else deferredKb += chunk.kb;", "}", "return { initialKb, activeRouteKb, deferredKb };"),
    aTest: lines(
      "if (typeof planSplitPayload !== 'function') throw new Error('planSplitPayload not found');",
      "const chunks = [{ name: 'main', route: '*', kb: 180, eager: true }, { name: 'jobs', route: '/jobs', kb: 90, eager: false }, { name: 'analytics', route: '/analytics', kb: 320, eager: false }, { name: 'resume', route: '/resume', kb: 240, eager: false }];",
      "const p1 = planSplitPayload(chunks, '/jobs');",
      "if (p1.initialKb !== 180 || p1.activeRouteKb !== 90 || p1.deferredKb !== 560) throw new Error('Failed /jobs payload plan');",
      "const p2 = planSplitPayload(chunks, '/analytics');",
      "if (p2.initialKb !== 180 || p2.activeRouteKb !== 320 || p2.deferredKb !== 330) throw new Error('Failed /analytics payload plan');",
      "const p3 = planSplitPayload(chunks, '/unknown');",
      "if (p3.initialKb !== 180 || p3.activeRouteKb !== 0 || p3.deferredKb !== 650) throw new Error('Unknown route should have 0 activeRouteKb');",
      "const p4 = planSplitPayload([{ name: 'all', route: '*', kb: 500, eager: true }], '/jobs');",
      "if (p4.initialKb !== 500 || p4.activeRouteKb !== 0 || p4.deferredKb !== 0) throw new Error('All-eager bundle should have 0 deferredKb');",
      "const p5 = planSplitPayload([], '/jobs');",
      "if (p5.initialKb !== 0 || p5.activeRouteKb !== 0 || p5.deferredKb !== 0) throw new Error('Empty chunks should return all zeros');",
      "if (chunks.length !== 4) throw new Error('planSplitPayload must not mutate chunks');"
    )
  },
  {
    title: "Suspense, Smooth Transitions & Error Boundaries: Loading Gracefully and Catching Crashes in PinIT",
    desc: "Build calm, crash-safe React dashboards in the PinIT Job Tracker. Coordinate loading fallbacks cleanly with Suspense, eliminate slow request waterfalls by calculating parallel wait time with calculateParallelLatency(requests), keep typing responsive with useTransition, and isolate render crashes with Error Boundaries and getDerivedStateFromError(error).",
    syllabus: [
      "Declarative Suspense boundaries: replacing scattered loading spinners with one clean skeleton fallback.",
      "Parallel loading & smooth transitions: calculateParallelLatency(requests) and keeping inputs urgent with useTransition.",
      "Crash-safe Error Boundaries: getDerivedStateFromError(error), Try Again recovery, and widget-level isolation."
    ],
    eTitle: "Parallel Latency Coordinator",
    eDesc: "Write `calculateParallelLatency(requests)` where each item has `{ id, latencyMs }`. Return the highest `latencyMs` across all parallel requests, or `0` if `requests` is empty.",
    eStarter: lines("function calculateParallelLatency(requests) {", "  // return highest latencyMs across requests, or 0 when empty", "  return 0;", "}"),
    eHint: "return requests.length === 0 ? 0 : Math.max(...requests.map(r => r.latencyMs));",
    eTest: lines(
      "if (typeof calculateParallelLatency !== 'function') throw new Error('calculateParallelLatency not found');",
      "if (calculateParallelLatency([{ id: 'a', latencyMs: 120 }, { id: 'b', latencyMs: 250 }, { id: 'c', latencyMs: 80 }]) !== 250) throw new Error('Expected max latency 250 in middle');",
      "if (calculateParallelLatency([{ id: 'profile', latencyMs: 410 }, { id: 'jobs', latencyMs: 190 }]) !== 410) throw new Error('Expected max latency 410 at index 0');",
      "if (calculateParallelLatency([{ id: 'nav', latencyMs: 45 }, { id: 'chart', latencyMs: 320 }]) !== 320) throw new Error('Expected max latency 320 at end');",
      "if (calculateParallelLatency([{ id: 'only', latencyMs: 95 }]) !== 95) throw new Error('Single request should return its latencyMs');",
      "if (calculateParallelLatency([]) !== 0) throw new Error('Empty array should return 0');"
    ),
    aTitle: "Error Boundary Derived State",
    aDesc: "Write `getDerivedStateFromError(error)` returning `{ hasError: true, errorMessage }`. If `error` has a non-empty `.message`, use it; otherwise convert `error` with `String(error)`.",
    aStarter: lines("function getDerivedStateFromError(error) {", "  // return { hasError: true, errorMessage } handling Error objects and raw values", "  return { hasError: false, errorMessage: '' };", "}"),
    aHint: "return { hasError: true, errorMessage: error && error.message ? error.message : String(error) };",
    aTest: lines(
      "if (typeof getDerivedStateFromError !== 'function') throw new Error('getDerivedStateFromError not found');",
      "const s1 = getDerivedStateFromError(new Error('NETWORK_TIMEOUT'));",
      "if (s1.hasError !== true || s1.errorMessage !== 'NETWORK_TIMEOUT') throw new Error('Failed Error object extraction');",
      "const s2 = getDerivedStateFromError(new Error('FAILED_TO_PARSE_JOBS'));",
      "if (s2.hasError !== true || s2.errorMessage !== 'FAILED_TO_PARSE_JOBS') throw new Error('Failed second Error object extraction');",
      "const s3 = getDerivedStateFromError('STRING_EXCEPTION');",
      "if (s3.hasError !== true || s3.errorMessage !== 'STRING_EXCEPTION') throw new Error('Failed string error extraction');",
      "const s4 = getDerivedStateFromError(503);",
      "if (s4.hasError !== true || s4.errorMessage !== '503') throw new Error('Failed numeric error extraction');"
    )
  },
  {
    title: "useReducer & Predictable State: Pure Reducers, Split Context & Block 5 Capstone",
    desc: "Manage multi-step React state cleanly with useReducer and complete Block 5. Replace tangled boolean flags with clear status transitions, write pure reducers like inventoryReducer(stock, action), compute derived totals safely with calculateDiscountedTotal(items, discountRate), share state and dispatch via Split Contexts, and build the PinIT Career Store Checkout capstone.",
    syllabus: [
      "Replacing tangled boolean flags with clear status transitions and pure reducer functions.",
      "Mastering useReducer, pure actions (inventoryReducer), and immutable derived totals (calculateDiscountedTotal).",
      "Sharing state and stable dispatch via Split Contexts and assembling the immutable Block 5 PinIT Checkout Capstone."
    ],
    eTitle: "Inventory Reservation Reducer",
    eDesc: "Write `inventoryReducer(stock, action)` where `stock` is a number and `action` has `{ type, quantity }`. For `'RESERVE'`, subtract `action.quantity` if `stock >= action.quantity` (otherwise return `stock` unchanged). For `'RESTOCK'`, add `action.quantity`. For any other action type, return `stock` unchanged.",
    eStarter: lines("function inventoryReducer(stock, action) {", "  // RESERVE decrements stock if sufficient, RESTOCK increments stock", "  return stock;", "}"),
    eHint: lines("if (action.type === 'RESERVE') {", "  return stock >= action.quantity ? stock - action.quantity : stock;", "}", "if (action.type === 'RESTOCK') {", "  return stock + action.quantity;", "}", "return stock;"),
    eTest: lines(
      "if (typeof inventoryReducer !== 'function') throw new Error('inventoryReducer not found');",
      "if (inventoryReducer(100, { type: 'RESERVE', quantity: 30 }) !== 70) throw new Error('Failed to reserve 30 from 100');",
      "if (inventoryReducer(30, { type: 'RESERVE', quantity: 30 }) !== 0) throw new Error('Exact boundary stock === quantity should reach 0');",
      "if (inventoryReducer(20, { type: 'RESERVE', quantity: 50 }) !== 20) throw new Error('Over-reservation should keep stock unchanged');",
      "if (inventoryReducer(50, { type: 'RESTOCK', quantity: 25 }) !== 75) throw new Error('Failed to restock 50 + 25');",
      "if (inventoryReducer(0, { type: 'RESTOCK', quantity: 10 }) !== 10) throw new Error('Failed to restock from 0');",
      "if (inventoryReducer(40, { type: 'UNKNOWN', quantity: 5 }) !== 40) throw new Error('Unknown action type must return stock unchanged');"
    ),
    aTitle: "Discounted Cart Total Calculator",
    aDesc: "Write `calculateDiscountedTotal(items, discountRate)` where each item has `{ sku, price, qty }` and `discountRate` is a decimal (e.g., `0.20` for 20% off). Sum `price * qty`, apply `(1 - discountRate)`, and return the result rounded to 2 decimal places as a number.",
    aStarter: lines("function calculateDiscountedTotal(items, discountRate) {", "  // return final discounted total rounded to 2 decimal places", "  return 0;", "}"),
    aHint: lines("const subtotal = items.reduce((acc, i) => acc + (i.price * i.qty), 0);", "const total = subtotal * (1 - discountRate);", "return Number(total.toFixed(2));"),
    aTest: lines(
      "if (typeof calculateDiscountedTotal !== 'function') throw new Error('calculateDiscountedTotal not found');",
      "const items = [{ sku: 'A', price: 100, qty: 2 }, { sku: 'B', price: 50, qty: 1 }];",
      "if (calculateDiscountedTotal(items, 0.20) !== 200) throw new Error('Expected 200 for 20% discount on 250 subtotal');",
      "if (calculateDiscountedTotal(items, 0.0) !== 250) throw new Error('Expected 250 for 0% discount');",
      "const promo = [{ sku: 'C', price: 19.99, qty: 3 }];",
      "if (calculateDiscountedTotal(promo, 0.15) !== 50.97) throw new Error('Expected rounded 50.97 for 15% off 59.97');",
      "if (calculateDiscountedTotal([], 0.25) !== 0) throw new Error('Empty cart should return 0');",
      "if (calculateDiscountedTotal([{ sku: 'D', price: 45.5, qty: 2 }], 1.0) !== 0) throw new Error('100% discount should return 0');"
    )
  },
  {
    title: "Talking to REST APIs & Smart Caching: HTTP Methods, Query Keys, Optimistic UI & Safe Retries",
    desc: "Connect your React UI to backend REST APIs cleanly in the PinIT Job Tracker. Learn HTTP verbs and status codes, Stale-While-Revalidate caching with deterministic query keys (serializeQueryKey), in-flight request sharing, optimistic updates with safe rollback, and exponential backoff retries (calculateBackoff) plus AbortController cleanup.",
    syllabus: [
      "REST API fundamentals: GET, POST, PUT, DELETE, HTTP status codes, and safe vs idempotent requests.",
      "Smart SWR caching & deduplication: building deterministic cache keys with serializeQueryKey() and sharing in-flight fetches.",
      "Optimistic UI & network resilience: instant feedback with rollback snapshots, calculateBackoff() retries, and AbortController."
    ],
    eTitle: "Deterministic Query Key Serializer",
    eDesc: "Write `serializeQueryKey(key)` that returns `key` directly if it is a string, or joins array items with `'::'` where any plain filter object is serialized with its keys sorted alphabetically via `JSON.stringify`.",
    eStarter: lines(
      "function serializeQueryKey(key) {",
      "  // Serialize array tokens with sorted object keys",
      "  return '';",
      "}"
    ),
    eHint: "if (typeof key === 'string') return key; return key.map(k => typeof k === 'object' && k !== null ? JSON.stringify(Object.keys(k).sort().reduce((a, c) => (a[c] = k[c], a), {})) : String(k)).join('::');",
    eTest: lines(
      "if (typeof serializeQueryKey !== 'function') throw new Error('serializeQueryKey not found');",
      "if (serializeQueryKey('jobs') !== 'jobs') throw new Error('Plain string key should pass through');",
      "const k1 = ['jobs', { status: 'active', page: 1 }];",
      "const k2 = ['jobs', { page: 1, status: 'active' }];",
      "const s1 = serializeQueryKey(k1);",
      "const s2 = serializeQueryKey(k2);",
      "if (s1 !== s2) throw new Error('Object key order should produce identical serialized keys');",
      "if (s1 !== 'jobs::{\"page\":1,\"status\":\"active\"}') throw new Error('Expected sorted JSON key, got ' + s1);",
      "const sClosed = serializeQueryKey(['jobs', { status: 'closed', page: 1 }]);",
      "if (sClosed === s1) throw new Error('Different filter values must produce different keys');",
      "if (serializeQueryKey(['users', 42]) !== 'users::42') throw new Error('Expected users::42');"
    ),
    aTitle: "Exponential Backoff Calculator",
    aDesc: "Write `calculateBackoff(attempt, baseMs, maxMs)` that doubles `baseMs` on each retry `attempt` (`attempt = 0` returns `baseMs`, `attempt = 1` returns `baseMs * 2`, etc.) and caps the wait time so it never exceeds `maxMs`.",
    aStarter: lines(
      "function calculateBackoff(attempt, baseMs, maxMs) {",
      "  // Return min(maxMs, baseMs * 2^attempt)",
      "  return 0;",
      "}"
    ),
    aHint: "return Math.min(maxMs, baseMs * Math.pow(2, attempt));",
    aTest: lines(
      "if (typeof calculateBackoff !== 'function') throw new Error('calculateBackoff not found');",
      "if (calculateBackoff(0, 100, 1000) !== 100) throw new Error('Attempt 0 with base 100 should be 100');",
      "if (calculateBackoff(1, 100, 1000) !== 200) throw new Error('Attempt 1 with base 100 should be 200');",
      "if (calculateBackoff(2, 100, 1000) !== 400) throw new Error('Attempt 2 with base 100 should be 400');",
      "if (calculateBackoff(4, 100, 1000) !== 1000) throw new Error('Attempt 4 should cap at 1000');",
      "if (calculateBackoff(0, 250, 800) !== 250) throw new Error('Attempt 0 with base 250 should be 250');",
      "if (calculateBackoff(2, 250, 800) !== 800) throw new Error('Attempt 2 with base 250 should cap at 800');",
      "if (calculateBackoff(0, 500, 300) !== 300) throw new Error('When baseMs exceeds maxMs, cap at maxMs');"
    )
  },
  {
    title: "Logging Users In Safely: Tokens, Cookies, CSRF Protection & Protected Routes",
    desc: "Build safe login and session protection in the PinIT Job Tracker. Understand sessions vs JWTs and check expiration with isTokenExpired(), keep logins smooth with short-lived access + rotated refresh tokens, defend against XSS and CSRF with HttpOnly cookies and verifyCsrfToken(), support OAuth 2.0 + PKCE, and guard private pages with ProtectedRoute.",
    syllabus: [
      "Sessions vs JWTs & token expiration: decoding Base64URL payloads safely and writing isTokenExpired(expEpoch, currentEpoch).",
      "XSS & CSRF defenses: HttpOnly Secure SameSite cookies, refresh rotation, and Double-Submit verifyCsrfToken().",
      "OAuth 2.0 + PKCE for browser apps and <ProtectedRoute> guards backed by server-side auth checks."
    ],
    eTitle: "Double-Submit CSRF Validator",
    eDesc: "Write `verifyCsrfToken(cookieToken, headerToken, method)` returning `true` for safe HTTP methods (`'GET'`, `'HEAD'`, `'OPTIONS'`), and requiring matching non-empty `cookieToken` and `headerToken` strings for all other methods.",
    eStarter: lines(
      "function verifyCsrfToken(cookieToken, headerToken, method) {",
      "  // Safe methods pass; other methods require non-empty matching tokens",
      "  return false;",
      "}"
    ),
    eHint: "if (['GET', 'HEAD', 'OPTIONS'].includes(method)) return true; if (!cookieToken || !headerToken) return false; return cookieToken === headerToken;",
    eTest: lines(
      "if (typeof verifyCsrfToken !== 'function') throw new Error('verifyCsrfToken not found');",
      "if (verifyCsrfToken(null, null, 'GET') !== true) throw new Error('Safe GET should pass');",
      "if (verifyCsrfToken(null, null, 'HEAD') !== true) throw new Error('Safe HEAD should pass');",
      "if (verifyCsrfToken(null, null, 'OPTIONS') !== true) throw new Error('Safe OPTIONS should pass');",
      "if (verifyCsrfToken('abc', null, 'POST') !== false) throw new Error('Missing header should fail');",
      "if (verifyCsrfToken(null, 'abc', 'POST') !== false) throw new Error('Missing cookie should fail');",
      "if (verifyCsrfToken('abc', 'xyz', 'POST') !== false) throw new Error('Mismatch should fail');",
      "if (verifyCsrfToken('', '', 'DELETE') !== false) throw new Error('Empty tokens must fail on DELETE');",
      "if (verifyCsrfToken('abc', 'abc', 'PUT') !== true) throw new Error('Matching tokens on PUT should pass');",
      "if (verifyCsrfToken('tok-99', 'tok-99', 'DELETE') !== true) throw new Error('Matching tok-99 on DELETE should pass');"
    ),
    aTitle: "Token Expiration Checker",
    aDesc: "Write `isTokenExpired(expEpoch, currentEpoch)` returning `true` if `expEpoch` is less than or equal to `currentEpoch`, otherwise `false`.",
    aStarter: lines(
      "function isTokenExpired(expEpoch, currentEpoch) {",
      "  // Return true if token is expired",
      "  return false;",
      "}"
    ),
    aHint: "return expEpoch <= currentEpoch;",
    aTest: lines(
      "if (typeof isTokenExpired !== 'function') throw new Error('isTokenExpired not found');",
      "if (isTokenExpired(100, 150) !== true) throw new Error('100 <= 150 should be expired');",
      "if (isTokenExpired(150, 150) !== true) throw new Error('Exact boundary 150 <= 150 should be expired');",
      "if (isTokenExpired(200, 150) !== false) throw new Error('200 > 150 should be active');",
      "if (isTokenExpired(1700000000, 1700000600) !== true) throw new Error('Past Unix epoch should be expired');",
      "if (isTokenExpired(1700003600, 1700000600) !== false) throw new Error('Future Unix epoch should be active');"
    )
  },
  {
    title: "How React Renders Pages: CSR, SSR, SSG, ISR, Hydration & Server Components",
    desc: "Understand where React builds HTML across full-stack PinIT routes. Classify routes into SSR, SSG, ISR, or CSR with classifyRenderingStrategy(), prevent hydration warnings with detectHydrationMismatch(), cut browser JavaScript with Server Components, stream fast shells with Suspense, and keep Server-to-Client props serializable.",
    syllabus: [
      "CSR, SSG, ISR & SSR rendering strategies: choosing per route with auth-first classifyRenderingStrategy().",
      "Hydration & mismatch prevention: matching initial HTML with detectHydrationMismatch() and deferring clocks to useEffect.",
      "Server vs Client Components, Streaming Suspense shells, serializable props, and the {children} slot pattern."
    ],
    eTitle: "Rendering Strategy Classifier",
    eDesc: "Write `classifyRenderingStrategy(isStatic, hasDynamicAuth, revalidateSeconds)` returning `'SSR'` if `hasDynamicAuth` is true, `'SSG'` if `isStatic` is true, `'ISR'` if `revalidateSeconds > 0`, and `'CSR'` otherwise.",
    eStarter: lines(
      "function classifyRenderingStrategy(isStatic, hasDynamicAuth, revalidateSeconds) {",
      "  // Return 'SSR', 'SSG', 'ISR', or 'CSR'",
      "  return '';",
      "}"
    ),
    eHint: "if (hasDynamicAuth) return 'SSR'; if (isStatic) return 'SSG'; if (revalidateSeconds > 0) return 'ISR'; return 'CSR';",
    eTest: lines(
      "if (typeof classifyRenderingStrategy !== 'function') throw new Error('classifyRenderingStrategy not found');",
      "if (classifyRenderingStrategy(false, true, 0) !== 'SSR') throw new Error('Dynamic auth should give SSR');",
      "if (classifyRenderingStrategy(true, true, 60) !== 'SSR') throw new Error('Auth must take precedence over static and ISR');",
      "if (classifyRenderingStrategy(true, false, 0) !== 'SSG') throw new Error('Static should give SSG');",
      "if (classifyRenderingStrategy(true, false, 60) !== 'SSG') throw new Error('Static without auth should take precedence over ISR');",
      "if (classifyRenderingStrategy(false, false, 60) !== 'ISR') throw new Error('Positive revalidateSeconds should give ISR');",
      "if (classifyRenderingStrategy(false, false, 0) !== 'CSR') throw new Error('Non-static, non-auth, 0 revalidate should give CSR');",
      "if (classifyRenderingStrategy(false, false, -5) !== 'CSR') throw new Error('Negative revalidateSeconds should give CSR');"
    ),
    aTitle: "Hydration Mismatch Detector",
    aDesc: "Write `detectHydrationMismatch(serverText, clientText)` returning `{ matched: boolean, serverText, clientText }` where `matched` is `true` only if `serverText === clientText`.",
    aStarter: lines(
      "function detectHydrationMismatch(serverText, clientText) {",
      "  // Return object with matched boolean",
      "  return null;",
      "}"
    ),
    aHint: "return { matched: serverText === clientText, serverText, clientText };",
    aTest: lines(
      "if (typeof detectHydrationMismatch !== 'function') throw new Error('detectHydrationMismatch not found');",
      "const r1 = detectHydrationMismatch('hello', 'hello');",
      "if (r1.matched !== true || r1.serverText !== 'hello' || r1.clientText !== 'hello') throw new Error('Matching hello should return matched: true with texts');",
      "const r2 = detectHydrationMismatch('10:00', '10:01');",
      "if (r2.matched !== false || r2.serverText !== '10:00' || r2.clientText !== '10:01') throw new Error('Divergent clock strings should return matched: false with texts');",
      "const r3 = detectHydrationMismatch('PinIT', 'PinIT');",
      "if (r3.matched !== true || r3.serverText !== 'PinIT' || r3.clientText !== 'PinIT') throw new Error('Second matching string failed');",
      "const r4 = detectHydrationMismatch('Job', 'job');",
      "if (r4.matched !== false || r4.serverText !== 'Job' || r4.clientText !== 'job') throw new Error('Case difference must return matched: false');",
      "const r5 = detectHydrationMismatch('', '');",
      "if (r5.matched !== true || r5.serverText !== '' || r5.clientText !== '') throw new Error('Empty matching strings should return matched: true');"
    )
  },
  {
    title: "Saving Data for Real: Relational Tables, Transactions, Clean Batch Queries & Safe API Routes",
    desc: "Connect PinIT's server layer to a real relational database: Primary & Foreign Keys with Indexes, all-or-nothing ACID transactions with rollbacks, eliminating N+1 queries using deduplicateBatchIds(), sharing connections via pooling, and guarding API routes with validateJobPayload().",
    syllabus: [
      "Organizing PinIT data into linked relational tables (users, companies, jobs) with Primary Keys, Foreign Keys, and Indexes.",
      "Running all-or-nothing database transactions (ACID) that automatically ROLLBACK when any step fails.",
      "Using type-safe ORMs and eliminating slow N+1 query loops with deduplicateBatchIds(ids).",
      "Sharing warm database connections safely through a bounded Connection Pool.",
      "Guarding Next.js API Route Handlers with strict validateJobPayload(payload) checks and sanitized HTTP errors."
    ],
    eTitle: "Job Payload Validator",
    eDesc: "Write `validateJobPayload(payload)` that safely handles missing payloads and checks: `title` is a string with at least 3 trimmed characters, `company` is a string with at least 2 trimmed characters, and `stage` is one of `'APPLIED'`, `'INTERVIEWING'`, `'OFFER'`, or `'REJECTED'`. Returns `{ valid: boolean, errors: string[] }`.",
    eStarter: lines(
      "function validateJobPayload(payload) {",
      "  // Return { valid: boolean, errors: string[] }",
      "  return null;",
      "}"
    ),
    eHint: "const errors = []; if (!payload || typeof payload.title !== 'string' || payload.title.trim().length < 3) errors.push('invalid title'); if (!payload || typeof payload.company !== 'string' || payload.company.trim().length < 2) errors.push('invalid company'); const stages = ['APPLIED', 'INTERVIEWING', 'OFFER', 'REJECTED']; if (!payload || !stages.includes(payload.stage)) errors.push('invalid stage'); return { valid: errors.length === 0, errors };",
    eTest: lines(
      "if (typeof validateJobPayload !== 'function') throw new Error('validateJobPayload not found');",
      "const ok = validateJobPayload({ title: 'Architect', company: 'Google', stage: 'OFFER' });",
      "if (!ok || ok.valid !== true || !Array.isArray(ok.errors) || ok.errors.length !== 0) throw new Error('Valid OFFER payload should pass with 0 errors');",
      "const edge = validateJobPayload({ title: 'SRE', company: 'AI', stage: 'APPLIED' });",
      "if (!edge || edge.valid !== true || edge.errors.length !== 0) throw new Error('Boundary lengths (title 3, company 2) with APPLIED should pass');",
      "const bad = validateJobPayload({ title: 'J', company: '', stage: 'PENDING' });",
      "if (!bad || bad.valid !== false || bad.errors.length !== 3) throw new Error('All-invalid payload should return 3 errors');",
      "const wsTitle = validateJobPayload({ title: '   ', company: 'Stripe', stage: 'INTERVIEWING' });",
      "if (!wsTitle || wsTitle.valid !== false || wsTitle.errors.length !== 1) throw new Error('Whitespace-only title should produce 1 error');",
      "const shortCo = validateJobPayload({ title: 'Frontend Dev', company: ' X ', stage: 'REJECTED' });",
      "if (!shortCo || shortCo.valid !== false || shortCo.errors.length !== 1) throw new Error('Trimmed 1-char company should produce 1 error');",
      "const badStage = validateJobPayload({ title: 'Frontend Dev', company: 'Stripe', stage: 'applied' });",
      "if (!badStage || badStage.valid !== false || badStage.errors.length !== 1) throw new Error('Lowercase stage should produce 1 error');",
      "const missing = validateJobPayload(null);",
      "if (!missing || missing.valid !== false || missing.errors.length !== 3) throw new Error('null payload should safely return valid: false with 3 errors');"
    ),
    aTitle: "Batch ID Deduplicator",
    aDesc: "Write `deduplicateBatchIds(ids)` that takes an array of string identifiers, removes duplicates without mutating the input array, and returns a new array sorted alphabetically.",
    aStarter: lines(
      "function deduplicateBatchIds(ids) {",
      "  // Return unique sorted IDs array",
      "  return [];",
      "}"
    ),
    aHint: "return Array.from(new Set(ids)).sort();",
    aTest: lines(
      "if (typeof deduplicateBatchIds !== 'function') throw new Error('deduplicateBatchIds not found');",
      "const res = deduplicateBatchIds(['c2', 'c1', 'c2', 'c3', 'c1']);",
      "if (!Array.isArray(res) || res.length !== 3 || res[0] !== 'c1' || res[1] !== 'c2' || res[2] !== 'c3') throw new Error('Should deduplicate and sort c1, c2, c3');",
      "const res2 = deduplicateBatchIds(['z', 'a', 'z']);",
      "if (res2.length !== 2 || res2[0] !== 'a' || res2[1] !== 'z') throw new Error('Should deduplicate and sort a, z');",
      "const empty = deduplicateBatchIds([]);",
      "if (!Array.isArray(empty) || empty.length !== 0) throw new Error('Empty array should return []');",
      "const same = deduplicateBatchIds(['c9', 'c9', 'c9']);",
      "if (same.length !== 1 || same[0] !== 'c9') throw new Error('All-duplicate input should collapse to 1 item');",
      "const orig = ['stripe', 'airbnb', 'figma'];",
      "const sorted = deduplicateBatchIds(orig);",
      "if (sorted.join(',') !== 'airbnb,figma,stripe') throw new Error('Should sort unique strings alphabetically');",
      "if (orig.join(',') !== 'stripe,airbnb,figma') throw new Error('Should not mutate the caller input array');"
    )
  },
  {
    title: "Month 1 Capstone: Putting the Full-Stack PinIT Job Tracker Together & Launching Safely",
    desc: "Bring all 30 days of Month 1 together into a polished full-stack PinIT Job Tracker: trace the 4-layer architecture, normalize client job records with normalizeJobList(), run a pre-launch security and Core Web Vitals check, and verify release readiness with evaluateDeploymentGate().",
    syllabus: [
      "Mapping how all 4 Month 1 layers connect end-to-end: React UI, Auth & Caching, Server Rendering & API Routes, and PostgreSQL.",
      "Building normalized client state ({ byId, allIds }) with normalizeJobList(jobs) for instant lookups and single-source-of-truth updates.",
      "Running a pre-launch safety check: strict CSP (no unsafe-eval), escaped text, private .env secrets, and record ownership guards.",
      "Tuning Core Web Vitals (LCP <= 2500ms, INP <= 200ms, CLS <= 0.1) using Month 1 SSR, lazy loading, and explicit image sizing.",
      "Automating production release approval using evaluateDeploymentGate(checklist) across all 5 mandatory checks."
    ],
    eTitle: "Deployment Gate Evaluator",
    eDesc: "Write `evaluateDeploymentGate(checklist)` that verifies 5 mandatory boolean checks strictly (`=== true`): `typescriptCompiled`, `unitTestsPassed`, `securityAuditClean`, `webVitalsWithinBudget`, and `databaseMigrationsApplied`. Returns `{ approved: boolean, score: number }` where `score` is the rounded percentage (0–100) and `approved` is `true` only when all 5 pass.",
    eStarter: lines(
      "function evaluateDeploymentGate(checklist) {",
      "  // Return { approved: boolean, score: number }",
      "  return null;",
      "}"
    ),
    eHint: "const keys = ['typescriptCompiled', 'unitTestsPassed', 'securityAuditClean', 'webVitalsWithinBudget', 'databaseMigrationsApplied']; const passed = keys.filter(k => checklist && checklist[k] === true); return { approved: passed.length === keys.length, score: Math.round((passed.length / keys.length) * 100) };",
    eTest: lines(
      "if (typeof evaluateDeploymentGate !== 'function') throw new Error('evaluateDeploymentGate not found');",
      "const p = evaluateDeploymentGate({ typescriptCompiled: true, unitTestsPassed: true, securityAuditClean: true, webVitalsWithinBudget: true, databaseMigrationsApplied: true });",
      "if (!p || p.approved !== true || p.score !== 100) throw new Error('Complete 5/5 checklist should be approved with score 100');",
      "const f1 = evaluateDeploymentGate({ typescriptCompiled: true, unitTestsPassed: true, securityAuditClean: true, webVitalsWithinBudget: true, databaseMigrationsApplied: false });",
      "if (!f1 || f1.approved !== false || f1.score !== 80) throw new Error('4/5 checklist should return approved: false, score: 80');",
      "const f2 = evaluateDeploymentGate({ typescriptCompiled: false, unitTestsPassed: false, securityAuditClean: true, webVitalsWithinBudget: true, databaseMigrationsApplied: true });",
      "if (!f2 || f2.approved !== false || f2.score !== 60) throw new Error('3/5 checklist should return approved: false, score: 60');",
      "const f3 = evaluateDeploymentGate({ typescriptCompiled: false, unitTestsPassed: false, securityAuditClean: true, webVitalsWithinBudget: false, databaseMigrationsApplied: false });",
      "if (!f3 || f3.approved !== false || f3.score !== 20) throw new Error('1/5 checklist should return approved: false, score: 20');",
      "const f4 = evaluateDeploymentGate({ typescriptCompiled: 'yes', unitTestsPassed: 1, securityAuditClean: true, webVitalsWithinBudget: true, databaseMigrationsApplied: true });",
      "if (!f4 || f4.approved !== false || f4.score !== 60) throw new Error('Non-boolean truthy values must not count as true');",
      "const f5 = evaluateDeploymentGate({});",
      "if (!f5 || f5.approved !== false || f5.score !== 0) throw new Error('Empty checklist should return approved: false, score: 0');",
      "const f6 = evaluateDeploymentGate(null);",
      "if (!f6 || f6.approved !== false || f6.score !== 0) throw new Error('null checklist should safely return approved: false, score: 0');"
    ),
    aTitle: "Job List Normalizer",
    aDesc: "Write `normalizeJobList(jobs)` that takes an array of job objects with `id` and returns a normalized `{ byId: Record<string, Job>, allIds: string[] }` object preserving full job objects and insertion order without mutating `jobs`.",
    aStarter: lines(
      "function normalizeJobList(jobs) {",
      "  // Return { byId: Record<string, Job>, allIds: string[] }",
      "  return null;",
      "}"
    ),
    aHint: "const byId = {}; const allIds = []; (jobs || []).forEach(j => { byId[j.id] = j; allIds.push(j.id); }); return { byId, allIds };",
    aTest: lines(
      "if (typeof normalizeJobList !== 'function') throw new Error('normalizeJobList not found');",
      "const jobs = [{ id: 'j1', title: 'Architect', company: 'Stripe' }, { id: 'j2', title: 'Lead', company: 'Figma' }];",
      "const norm = normalizeJobList(jobs);",
      "if (!norm || norm.allIds.join(',') !== 'j1,j2' || Object.keys(norm.byId).length !== 2 || norm.byId['j1'].company !== 'Stripe' || norm.byId['j2'].title !== 'Lead') throw new Error('2-job normalization mismatch');",
      "const three = normalizeJobList([{ id: 'a', title: 'FE', status: 'APPLIED' }, { id: 'b', title: 'UI', status: 'OFFER' }, { id: 'c', title: 'QA', status: 'INTERVIEWING' }]);",
      "if (three.allIds.join(',') !== 'a,b,c' || three.byId['b'].status !== 'OFFER' || three.byId['c'].title !== 'QA') throw new Error('3-job order and fields should be preserved');",
      "const single = normalizeJobList([{ id: 'solo', title: 'Intern' }]);",
      "if (single.allIds.length !== 1 || single.allIds[0] !== 'solo' || single.byId['solo'].title !== 'Intern') throw new Error('Single job normalization mismatch');",
      "const empty = normalizeJobList([]);",
      "if (!empty || empty.allIds.length !== 0 || Object.keys(empty.byId).length !== 0) throw new Error('Empty list should produce { byId: {}, allIds: [] }');"
    )
  },
  // ── BLOCK 7 (MONTH 2): Advanced React State Machines & Concurrency (Days 31–35) ──
  {
    title: "Inside React's Concurrent Engine: Fiber Trees, Double Buffering & Priority Lanes",
    desc: "Understand how React's Fiber reconciler keeps PinIT's 10,000-row job board responsive: linked Fiber nodes (linkFiberNodes), double-buffering (current vs workInProgress), 5ms cooperative slicing, Priority Lanes (classifyLane), and the interruptible work loop.",
    syllabus: [
      "Comparing synchronous Stack recursion against React's interruptible Fiber reconciler inside a 16.67ms 60 FPS frame budget.",
      "Wiring Fiber node tree links ({ child, sibling, return: parent }) with linkFiberNodes(parent, child, sibling).",
      "Preventing torn UI with Double Buffering (current vs workInProgress trees) and atomic Commit swaps.",
      "Yielding cooperatively every ~5ms and classifying Priority Lanes (urgent, transition, idle) with classifyLane(laneId).",
      "Walking a nested Fiber tree across multiple slices cleanly using child, sibling, and return pointers."
    ],
    eTitle: "Fiber Node Linker",
    eDesc: "Write `linkFiberNodes(parent, child, sibling)` that returns an object representing the Fiber relationships: `{ child, sibling, return: parent }`.",
    eStarter: lines("function linkFiberNodes(parent, child, sibling) {", "  // Return fiber node links", "  return {};", "}"),
    eHint: "return { child: child, sibling: sibling, return: parent };",
    eTest: lines(
      "if (typeof linkFiberNodes !== 'function') throw new Error('linkFiberNodes not found');",
      "const f1 = linkFiberNodes('Root', 'App', null);",
      "if (!f1 || f1.return !== 'Root' || f1.child !== 'App' || f1.sibling !== null) throw new Error('Root->App links mismatch');",
      "const f2 = linkFiberNodes('App', 'Header', 'Sidebar');",
      "if (!f2 || f2.return !== 'App' || f2.child !== 'Header' || f2.sibling !== 'Sidebar') throw new Error('Branch links mismatch');",
      "const f3 = linkFiberNodes(null, 'Root', null);",
      "if (!f3 || f3.return !== null || f3.child !== 'Root' || f3.sibling !== null) throw new Error('HostRoot null parent mismatch');",
      "const f4 = linkFiberNodes('Header', null, 'NavLinks');",
      "if (!f4 || f4.return !== 'Header' || f4.child !== null || f4.sibling !== 'NavLinks' || Object.keys(f4).length !== 3) throw new Error('Leaf node links mismatch');"
    ),
    aTitle: "Priority Lane Classifier",
    aDesc: "Write `classifyLane(laneId)` returning `'urgent'` for 1–2 (`<= 2`), `'transition'` for 3–5 (`<= 5`), and `'idle'` for 6+.",
    aStarter: lines("function classifyLane(laneId) {", "  // Return lane classification string", "  return '';", "}"),
    aHint: "if (laneId <= 2) return 'urgent'; if (laneId <= 5) return 'transition'; return 'idle';",
    aTest: lines(
      "if (typeof classifyLane !== 'function') throw new Error('classifyLane not found');",
      "if (classifyLane(1) !== 'urgent') throw new Error('Lane 1 should be urgent');",
      "if (classifyLane(2) !== 'urgent') throw new Error('Lane 2 boundary should be urgent');",
      "if (classifyLane(3) !== 'transition') throw new Error('Lane 3 boundary should be transition');",
      "if (classifyLane(4) !== 'transition') throw new Error('Lane 4 should be transition');",
      "if (classifyLane(5) !== 'transition') throw new Error('Lane 5 boundary should be transition');",
      "if (classifyLane(6) !== 'idle') throw new Error('Lane 6 boundary should be idle');",
      "if (classifyLane(8) !== 'idle') throw new Error('Lane 8 should be idle');"
    )
  },
  {
    title: "Keeping Typing Smooth with useTransition: Urgent vs Transition Updates & isPending",
    desc: "Separate urgent typing from interruptible 10,000-row filtering with useTransition and startTransition, classify updates with scheduleUpdate(), render calm pending feedback with formatPendingBadge(), and see how stale transitions get discarded.",
    syllabus: [
      "Splitting urgent controlled <input> updates from interruptible transition updates in React.",
      "Scheduling low-priority updates synchronously inside startTransition() and building scheduleUpdate(isUrgent, payload).",
      "Designing calm, non-flickering loading indicators with isPending and formatPendingBadge(isPending, query).",
      "Watching React pause and discard superseded off-screen transitions during rapid typing bursts.",
      "Building a 2-step interruptible transition dispatcher with a stale-commit ticket guard."
    ],
    eTitle: "Transition Scheduler",
    eDesc: "Write `scheduleUpdate(isUrgent, payload)` returning `{ priority: isUrgent ? 'high' : 'low', payload: payload, isPending: !isUrgent }`.",
    eStarter: lines("function scheduleUpdate(isUrgent, payload) {", "  // Return update descriptor", "  return {};", "}"),
    eHint: "return { priority: isUrgent ? 'high' : 'low', payload: payload, isPending: !isUrgent };",
    eTest: lines(
      "if (typeof scheduleUpdate !== 'function') throw new Error('scheduleUpdate not found');",
      "const u1 = scheduleUpdate(true, 'text');",
      "if (!u1 || u1.priority !== 'high' || u1.isPending !== false || u1.payload !== 'text') throw new Error('Urgent text update failed');",
      "const arr = [1, 2, 3];",
      "const u2 = scheduleUpdate(false, arr);",
      "if (!u2 || u2.priority !== 'low' || u2.isPending !== true || u2.payload !== arr) throw new Error('Transition array update failed');",
      "const obj = { query: 'React' };",
      "const u3 = scheduleUpdate(true, obj);",
      "if (!u3 || u3.priority !== 'high' || u3.isPending !== false || u3.payload !== obj) throw new Error('Urgent object payload mismatch');",
      "const u4 = scheduleUpdate(false, 'Design');",
      "if (!u4 || u4.priority !== 'low' || u4.isPending !== true || u4.payload !== 'Design') throw new Error('Transition string payload mismatch');"
    ),
    aTitle: "Pending Badge Formatter",
    aDesc: "Write `formatPendingBadge(isPending, query)` that returns `'Updating (' + query + ')...'` when `isPending` is true, otherwise `'Synced'`.",
    aStarter: lines("function formatPendingBadge(isPending, query) {", "  // Return badge string", "  return '';", "}"),
    aHint: "return isPending ? 'Updating (' + query + ')...' : 'Synced';",
    aTest: lines(
      "if (typeof formatPendingBadge !== 'function') throw new Error('formatPendingBadge not found');",
      "if (formatPendingBadge(true, 'React') !== 'Updating (React)...') throw new Error('Pending React format failed');",
      "if (formatPendingBadge(true, 'Engineer') !== 'Updating (Engineer)...') throw new Error('Pending Engineer format failed');",
      "if (formatPendingBadge(false, 'React') !== 'Synced') throw new Error('Synced React format failed');",
      "if (formatPendingBadge(false, 'Design') !== 'Synced') throw new Error('Synced Design format failed');"
    )
  },
  {
    title: "Smooth Consumer-Side Deferral: useDeferredValue, Stale Dimming, React.memo & Suspense",
    desc: "Defer heavy PinIT list updates at the receiving component with useDeferredValue, detect staleness and compute dimming opacity via checkStaleness(), prevent wasted urgent renders with React.memo and filterWithBailout(), and keep Suspense UI steady during deferred updates.",
    syllabus: [
      "Choosing useDeferredValue vs useTransition and adaptive deferral vs fixed debouncing.",
      "Detecting stale renders (currentVal !== deferredVal) and building checkStaleness(currentVal, deferredVal).",
      "Preventing urgent child re-renders with React.memo shallow checks and filterWithBailout(items, prevQuery, nextQuery, prevResult).",
      "Preserving existing <Suspense> UI calmly dimmed during post-mount deferred updates.",
      "Tracing an end-to-end two-phase deferred search pipeline with stale draft discard."
    ],
    eTitle: "Staleness Checker",
    eDesc: "Write `checkStaleness(currentVal, deferredVal)` returning `{ isStale: currentVal !== deferredVal, opacity: currentVal !== deferredVal ? 0.6 : 1.0 }`.",
    eStarter: lines("function checkStaleness(currentVal, deferredVal) {", "  // Check if value is stale and return opacity", "  return {};", "}"),
    eHint: "const isStale = currentVal !== deferredVal; return { isStale: isStale, opacity: isStale ? 0.6 : 1.0 };",
    eTest: lines(
      "if (typeof checkStaleness !== 'function') throw new Error('checkStaleness not found');",
      "const s1 = checkStaleness('apple', 'app');",
      "if (!s1 || s1.isStale !== true || s1.opacity !== 0.6) throw new Error('Stale substring check failed');",
      "const s2 = checkStaleness('apple', 'apple');",
      "if (!s2 || s2.isStale !== false || s2.opacity !== 1.0) throw new Error('Synced check failed');",
      "const s3 = checkStaleness('React', 'Redux');",
      "if (!s3 || s3.isStale !== true || s3.opacity !== 0.6) throw new Error('Same-length differing strings must be stale');",
      "const s4 = checkStaleness('', '');",
      "if (!s4 || s4.isStale !== false || s4.opacity !== 1.0) throw new Error('Matching empty strings should be synced');",
      "const s5 = checkStaleness('R', '');",
      "if (!s5 || s5.isStale !== true || s5.opacity !== 0.6) throw new Error('First keystroke against empty deferred should be stale');"
    ),
    aTitle: "Memoized Filter Bailout",
    aDesc: "Write `filterWithBailout(items, prevQuery, nextQuery, prevResult)` that returns `prevResult` (exact same reference) if `prevQuery === nextQuery`, otherwise returns a new array of items where `item.indexOf(nextQuery) !== -1` without mutating `items`.",
    aStarter: lines("function filterWithBailout(items, prevQuery, nextQuery, prevResult) {", "  // Return cached result if queries match", "  return [];", "}"),
    aHint: "if (prevQuery === nextQuery) return prevResult; return items.filter(x => x.indexOf(nextQuery) !== -1);",
    aTest: lines(
      "if (typeof filterWithBailout !== 'function') throw new Error('filterWithBailout not found');",
      "const cache = ['a'];",
      "if (filterWithBailout(['a', 'b'], 'q', 'q', cache) !== cache) throw new Error('Bailout should return exact cached reference');",
      "const cache2 = ['React'];",
      "if (filterWithBailout(['React', 'Vue'], '', '', cache2) !== cache2) throw new Error('Empty-string bailout should return exact cached reference');",
      "const res = filterWithBailout(['alpha', 'beta'], 'a', 'bet', cache);",
      "if (!Array.isArray(res) || res.length !== 1 || res[0] !== 'beta') throw new Error('Single-match filter failed');",
      "const src = ['React Dev', 'UI Dev', 'Designer'];",
      "const multi = filterWithBailout(src, 'UI', 'Dev', cache);",
      "if (!Array.isArray(multi) || multi.length !== 2 || multi[0] !== 'React Dev' || multi[1] !== 'UI Dev') throw new Error('Multi-match filter failed');",
      "if (src.length !== 3) throw new Error('Input items array must not be mutated');",
      "const none = filterWithBailout(src, 'Dev', 'xyz', cache);",
      "if (!Array.isArray(none) || none.length !== 0) throw new Error('Zero-match filter should return []');"
    )
  },
  {
    title: "Predictable React State Machines: Eliminating Impossible States, useReducer & Monotonic Tokens",
    desc: "Eliminate impossible UI states and async race conditions by building Finite State Machines with useReducer, discriminated unions, strict transition(state, event) guards, AbortController cleanup, and monotonic request tokens via shouldCommitResult().",
    syllabus: [
      "Killing Boolean Explosion with a single explicit status string.",
      "Designing Finite State Machines and building strict transition(state, event) guards.",
      "Writing status-first useReducer logic paired with TypeScript discriminated unions.",
      "Handling async side effects with AbortController and monotonic token guards via shouldCommitResult(activeToken, incomingToken).",
      "Unifying a 5-state async PinIT Data Grid FSM (idle, loading, success, empty, error)."
    ],
    eTitle: "FSM Transition Function",
    eDesc: "Write `transition(state, event)` where states are `'IDLE'`, `'LOADING'`, `'SUCCESS'`. From `'IDLE'`, `'FETCH'` transitions to `'LOADING'`. From `'LOADING'`, `'RESOLVE'` transitions to `'SUCCESS'`. Any other `(state, event)` pair returns the current `state` unchanged.",
    eStarter: lines("function transition(state, event) {", "  // Return next state string", "  return state;", "}"),
    eHint: "if (state === 'IDLE' && event === 'FETCH') return 'LOADING'; if (state === 'LOADING' && event === 'RESOLVE') return 'SUCCESS'; return state;",
    eTest: lines(
      "if (typeof transition !== 'function') throw new Error('transition not found');",
      "if (transition('IDLE', 'FETCH') !== 'LOADING') throw new Error('IDLE + FETCH should return LOADING');",
      "if (transition('LOADING', 'RESOLVE') !== 'SUCCESS') throw new Error('LOADING + RESOLVE should return SUCCESS');",
      "if (transition('SUCCESS', 'FETCH') !== 'SUCCESS') throw new Error('SUCCESS + FETCH should stay SUCCESS');",
      "if (transition('LOADING', 'FETCH') !== 'LOADING') throw new Error('Duplicate LOADING + FETCH should stay LOADING');",
      "if (transition('IDLE', 'RESOLVE') !== 'IDLE') throw new Error('Premature IDLE + RESOLVE should stay IDLE');",
      "if (transition('LOADING', 'UNKNOWN') !== 'LOADING') throw new Error('Unknown event should return current state unchanged');"
    ),
    aTitle: "Token Invalidation Guard",
    aDesc: "Write `shouldCommitResult(activeToken, incomingToken)` returning `true` only when `incomingToken === activeToken` (strict equality), otherwise `false`.",
    aStarter: lines("function shouldCommitResult(activeToken, incomingToken) {", "  // Return boolean guard", "  return false;", "}"),
    aHint: "return activeToken === incomingToken;",
    aTest: lines(
      "if (typeof shouldCommitResult !== 'function') throw new Error('shouldCommitResult not found');",
      "if (shouldCommitResult(5, 5) !== true) throw new Error('Matching token (5, 5) should return true');",
      "if (shouldCommitResult(12, 12) !== true) throw new Error('Matching token (12, 12) should return true');",
      "if (shouldCommitResult(5, 4) !== false) throw new Error('Stale older token (5, 4) should return false');",
      "if (shouldCommitResult(5, 6) !== false) throw new Error('Mismatched higher token (5, 6) should return false');",
      "if (shouldCommitResult(5, '5') !== false) throw new Error('Strict equality must reject string token');"
    )
  },
  {
    title: "Milestone 6: PinIT 10,000-Row Concurrent Data Grid, Virtual Windowing & 60 FPS Audit",
    desc: "Unite Block 7's Fiber slicing, useTransition, useDeferredValue, and 5-state FSM into PinIT's 10,000-row HyperGrid, compute visible DOM slices with getVirtualSlice(), and verify 60 FPS frame budgets deterministically with auditLatency().",
    syllabus: [
      "Decoupling urgent search typing from queued 10,000-row filtering in PinIT HyperGrid.",
      "Governing idle, filtering, sorting, and error cleanly via a pure status-first FSM with monotonic tokens.",
      "Implementing interruptible chunked filtering with mid-flight activeJobId preemption.",
      "Calculating visible DOM windows with getVirtualSlice(scrollTop, rowHeight, viewportHeight, overscan).",
      "Auditing strict < 16.6ms 60 FPS frame budgets deterministically with auditLatency(elapsedMs)."
    ],
    eTitle: "Virtual Viewport Calculator",
    eDesc: "Write `getVirtualSlice(scrollTop, rowHeight, viewportHeight, overscan)` returning `{ startIndex, endIndex }` where `startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan)` and `endIndex = Math.floor((scrollTop + viewportHeight) / rowHeight) + overscan`.",
    eStarter: lines("function getVirtualSlice(scrollTop, rowHeight, viewportHeight, overscan) {", "  // Return startIndex and endIndex", "  return {};", "}"),
    eHint: "const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan); const end = Math.floor((scrollTop + viewportHeight) / rowHeight) + overscan; return { startIndex: start, endIndex: end };",
    eTest: lines(
      "if (typeof getVirtualSlice !== 'function') throw new Error('getVirtualSlice not found');",
      "const s1 = getVirtualSlice(400, 40, 200, 2);",
      "if (!s1 || s1.startIndex !== 8 || s1.endIndex !== 17) throw new Error('Standard scroll (400,40,200,2) should return 8..17');",
      "const s2 = getVirtualSlice(0, 40, 100, 2);",
      "if (!s2 || s2.startIndex !== 0 || s2.endIndex !== 4) throw new Error('Top-of-list (0,40,100,2) should return 0..4');",
      "const s3 = getVirtualSlice(415, 40, 200, 2);",
      "if (!s3 || s3.startIndex !== 8 || s3.endIndex !== 17) throw new Error('Partial pixel scroll must use Math.floor, not Math.round');",
      "const s4 = getVirtualSlice(250, 50, 300, 0);",
      "if (!s4 || s4.startIndex !== 5 || s4.endIndex !== 11) throw new Error('Varied rowHeight=50 & overscan=0 should return 5..11');",
      "const s5 = getVirtualSlice(40, 40, 200, 3);",
      "if (!s5 || s5.startIndex !== 0 || s5.endIndex !== 9) throw new Error('Near-top overscan should clamp startIndex to 0');"
    ),
    aTitle: "Frame Budget Latency Auditor",
    aDesc: "Write `auditLatency(elapsedMs)` returning `'pass'` if `elapsedMs < 16.6` (strict less-than), otherwise `'jank'`.",
    aStarter: lines("function auditLatency(elapsedMs) {", "  // Audit 60 FPS budget", "  return '';", "}"),
    aHint: "return elapsedMs < 16.6 ? 'pass' : 'jank';",
    aTest: lines(
      "if (typeof auditLatency !== 'function') throw new Error('auditLatency not found');",
      "if (auditLatency(0) !== 'pass') throw new Error('0ms should pass');",
      "if (auditLatency(4.2) !== 'pass') throw new Error('4.2ms should pass');",
      "if (auditLatency(16.5) !== 'pass') throw new Error('16.5ms should pass');",
      "if (auditLatency(16.6) !== 'jank') throw new Error('Exact 16.6ms boundary must return jank');",
      "if (auditLatency(42.5) !== 'jank') throw new Error('42.5ms should be jank');"
    )
  },
  // ── BLOCK 8 (MONTH 2): Frame Budget, Lane Scheduling & 10,000-Node Visual Graph Filter (Days 36–40) ──
  {
    title: "The 16.66ms Frame Budget: Cooperative Yielding, MessageChannel & 5ms Time Slicing",
    desc: "Measure 60 FPS frame headroom with auditFrameBudget(durationMs), understand why nested setTimeout 4ms clamping and microtasks hurt smooth rendering, yield cleanly via MessageChannel macro-tasks, and enforce 5ms cooperative slices with shouldYieldSlice().",
    syllabus: [
      "Auditing 16.66ms 60 FPS frame headroom cleanly with auditFrameBudget(durationMs).",
      "Understanding why Promise microtasks starve paint and nested setTimeout (> 5 levels) incurs 4ms clamping.",
      "Scheduling zero-clamp macro-task yields using MessageChannel (port1 & port2).",
      "Enforcing ~5ms cooperative slices across 60Hz and 120Hz screens with shouldYieldSlice(startTimeMs, currentTimeMs, sliceLimitMs).",
      "Uniting MessageChannel yielding, slice guards, and frame auditing in PinIT's Cooperative Task Scheduler."
    ],
    eTitle: "Frame Deadline Auditor",
    eDesc: "Write `auditFrameBudget(durationMs)` returning `{ isJank: durationMs > 16.66, headroom: Math.max(0, +(16.66 - durationMs).toFixed(2)) }` (numeric `headroom` rounded to 2 decimals).",
    eStarter: lines("function auditFrameBudget(durationMs) {", "  // Return frame budget status", "  return {};", "}"),
    eHint: "const isJank = durationMs > 16.66; const headroom = Math.max(0, +(16.66 - durationMs).toFixed(2)); return { isJank: isJank, headroom: headroom };",
    eTest: lines(
      "if (typeof auditFrameBudget !== 'function') throw new Error('auditFrameBudget not found');",
      "const a0 = auditFrameBudget(0);",
      "if (!a0 || a0.isJank !== false || a0.headroom !== 16.66) throw new Error('0ms should return isJank: false, headroom: 16.66');",
      "const a1 = auditFrameBudget(5.0);",
      "if (!a1 || a1.isJank !== false || a1.headroom !== 11.66) throw new Error('5ms should return isJank: false, headroom: 11.66');",
      "const aFloat = auditFrameBudget(10.1);",
      "if (!aFloat || aFloat.isJank !== false || typeof aFloat.headroom !== 'number' || aFloat.headroom !== 6.56) throw new Error('10.1ms must return clean numeric headroom 6.56');",
      "const aEdge = auditFrameBudget(16.66);",
      "if (!aEdge || aEdge.isJank !== false || aEdge.headroom !== 0) throw new Error('Exact 16.66ms boundary should return isJank: false, headroom: 0');",
      "const aOver = auditFrameBudget(16.67);",
      "if (!aOver || aOver.isJank !== true || aOver.headroom !== 0) throw new Error('16.67ms should return isJank: true, headroom: 0');",
      "const a2 = auditFrameBudget(20.0);",
      "if (!a2 || a2.isJank !== true || a2.headroom !== 0) throw new Error('20ms check failed');"
    ),
    aTitle: "Time Slice Yield Guard",
    aDesc: "Write `shouldYieldSlice(startTimeMs, currentTimeMs, sliceLimitMs)` returning `(currentTimeMs - startTimeMs) >= sliceLimitMs`.",
    aStarter: lines("function shouldYieldSlice(startTimeMs, currentTimeMs, sliceLimitMs) {", "  // Return boolean yield decision", "  return false;", "}"),
    aHint: "return (currentTimeMs - startTimeMs) >= sliceLimitMs;",
    aTest: lines(
      "if (typeof shouldYieldSlice !== 'function') throw new Error('shouldYieldSlice not found');",
      "if (shouldYieldSlice(100, 104, 5) !== false) throw new Error('4ms elapsed (limit 5) should not yield');",
      "if (shouldYieldSlice(100, 105, 5) !== true) throw new Error('Exact 5ms elapsed (limit 5) should yield');",
      "if (shouldYieldSlice(100, 108, 5) !== true) throw new Error('8ms elapsed (limit 5) should yield');",
      "if (shouldYieldSlice(500, 507, 8) !== false) throw new Error('7ms elapsed (start 500, limit 8) should not yield');",
      "if (shouldYieldSlice(500, 508, 8) !== true) throw new Error('8ms elapsed (start 500, limit 8) should yield');",
      "if (shouldYieldSlice(200, 200, 5) !== false) throw new Error('0ms elapsed should not yield');"
    )
  },
  {
    title: "Lane Priority Architecture: Bitmask Priority Scheduling (Sync, Continuous, Default, Idle Lanes)",
    desc: "Master React's 31-bit Lane priority model: explore the mathematical transition from numeric priorities to bitwise bitmasks, understand least-significant bit extraction (lanes & -lanes), lane merging, and priority starvation escalation.",
    syllabus: [
      "31-bit integer bitmasks vs scalar priorities.",
      "Two's complement least-significant bit extraction (lanes & -lanes).",
      "Lane starvation detection and synchronous promotion."
    ],
    eTitle: "Highest Priority Lane Isolator",
    eDesc: "Write `isolateHighestPriorityLane(lanes)` that extracts only the single highest-priority (lowest-valued, rightmost) active bit from a lane bitmask using two's complement bitwise AND, returning `0` when `lanes === 0`.",
    eStarter: lines("function isolateHighestPriorityLane(lanes) {", "  // Return single highest priority bit", "  return 0;", "}"),
    eHint: "return lanes & -lanes;",
    eTest: lines(
      "if (typeof isolateHighestPriorityLane !== 'function') throw new Error('isolateHighestPriorityLane not found');",
      "if (isolateHighestPriorityLane(12) !== 4) throw new Error('12 (0b1100) should isolate 4');",
      "if (isolateHighestPriorityLane(5) !== 1) throw new Error('5 (0b0101) should isolate 1');",
      "if (isolateHighestPriorityLane(16) !== 16) throw new Error('16 (0b10000) should isolate 16');",
      "if (isolateHighestPriorityLane(0) !== 0) throw new Error('0 (NoLanes) should return 0');",
      "if (isolateHighestPriorityLane(0b1011000) !== 8) throw new Error('0b1011000 should isolate 8');",
      "if (isolateHighestPriorityLane(0b11000000) !== 64) throw new Error('0b11000000 should isolate 64');"
    ),
    aTitle: "Lane Membership Checker",
    aDesc: "Write `hasLane(pendingLanes, targetLane)` returning a strict boolean (`true` or `false`) indicating whether any bit in `targetLane` is active inside `pendingLanes`.",
    aStarter: lines("function hasLane(pendingLanes, targetLane) {", "  // Test bitmask membership", "  return false;", "}"),
    aHint: "return (pendingLanes & targetLane) !== 0;",
    aTest: lines(
      "if (typeof hasLane !== 'function') throw new Error('hasLane not found');",
      "if (hasLane(0b0110, 0b0010) !== true) throw new Error('0b0010 should exist in 0b0110');",
      "if (hasLane(0b0110, 0b0001) !== false) throw new Error('0b0001 should not exist in 0b0110');",
      "if (hasLane(0b1111, 0b1000) !== true) throw new Error('0b1000 should exist in 0b1111');",
      "if (hasLane(0b0010, 0b1000) !== false) throw new Error('0b1000 should not exist in 0b0010');",
      "if (hasLane(0, 0b0010) !== false) throw new Error('NoLanes (0) should return false');",
      "if (hasLane(0b1111, 0) !== false) throw new Error('targetLane 0 should return false');",
      "if (hasLane(0b1010, 0b1100) !== true) throw new Error('overlapping multi-bit mask should return true');"
    )
  },
  {
    title: "Non-Urgent Updates with useTransition: Preventing UI Freezes on Heavy State Computations",
    desc: "Master React's useTransition hook: differentiate urgent vs transition updates, leverage isPending for seamless optimistic visual feedback, observe interruptible rendering under high-frequency typing, and implement a production-grade transition scheduler in JavaScript.",
    syllabus: [
      "Urgent SyncLane vs non-urgent TransitionLane execution.",
      "isPending optimistic feedback and visual continuity.",
      "Preempting and discarding stale in-flight transitions."
    ],
    eTitle: "Optimistic Visual Styler",
    eDesc: "Write `getOptimisticStyle(isPending)` returning a fresh style object `{ opacity, cursor, isUpdating }`: when pending (`true`), return `{ opacity: 0.6, cursor: 'progress', isUpdating: true }`; when idle (`false`), return `{ opacity: 1.0, cursor: 'default', isUpdating: false }`.",
    eStarter: lines("function getOptimisticStyle(isPending) {", "  // Return style object based on isPending", "  return {};", "}"),
    eHint: "return { opacity: isPending ? 0.6 : 1.0, cursor: isPending ? 'progress' : 'default', isUpdating: isPending };",
    eTest: lines(
      "if (typeof getOptimisticStyle !== 'function') throw new Error('getOptimisticStyle not found');",
      "const s1 = getOptimisticStyle(true);",
      "const s2 = getOptimisticStyle(false);",
      "if (!s1 || typeof s1 !== 'object' || !s2 || typeof s2 !== 'object') throw new Error('Must return style objects');",
      "if (s1 === s2) throw new Error('Must return fresh object instances per call');",
      "if (s1.opacity !== 0.6 || s1.cursor !== 'progress' || s1.isUpdating !== true) throw new Error('Pending style failed');",
      "if (s2.opacity !== 1.0 || s2.cursor !== 'default' || s2.isUpdating !== false) throw new Error('Idle style failed');"
    ),
    aTitle: "In-Flight Preemption Guard",
    aDesc: "Write `auditPreemption(activeTask, incomingUrgentQuery)` where `activeTask` is `null` or `{ query, total, done }`. Return `{ shouldAbort, savedUnits }`: abort only when `activeTask !== null` and its `query` differs from `incomingUrgentQuery`, computing `savedUnits = total - done` (or `0` when not aborting).",
    aStarter: lines("function auditPreemption(activeTask, incomingUrgentQuery) {", "  // Determine if in-flight task must be aborted", "  return {};", "}"),
    aHint: "const shouldAbort = activeTask !== null && activeTask.query !== incomingUrgentQuery; const savedUnits = shouldAbort ? (activeTask.total - activeTask.done) : 0; return { shouldAbort: shouldAbort, savedUnits: savedUnits };",
    aTest: lines(
      "if (typeof auditPreemption !== 'function') throw new Error('auditPreemption not found');",
      "const res1 = auditPreemption({ query: 'A', total: 100, done: 30 }, 'AB');",
      "if (!res1 || res1.shouldAbort !== true || res1.savedUnits !== 70) throw new Error('Preemption abort (A -> AB) failed');",
      "const res2 = auditPreemption({ query: 'React', total: 250, done: 50 }, 'ReactJS');",
      "if (!res2 || res2.shouldAbort !== true || res2.savedUnits !== 200) throw new Error('Preemption abort (React -> ReactJS) failed');",
      "const res3 = auditPreemption({ query: 'AB', total: 100, done: 40 }, 'AB');",
      "if (!res3 || res3.shouldAbort !== false || res3.savedUnits !== 0) throw new Error('Identical query must not abort');",
      "const res4 = auditPreemption(null, 'A');",
      "if (!res4 || res4.shouldAbort !== false || res4.savedUnits !== 0) throw new Error('Null activeTask check failed');",
      "const res5 = auditPreemption({ query: 'X', total: 80, done: 80 }, 'XY');",
      "if (!res5 || res5.shouldAbort !== true || res5.savedUnits !== 0) throw new Error('Done===total edge case failed');"
    )
  },
  {
    title: "Responsive Search with useDeferredValue: Debouncing vs Deferred Rendering Benchmarks",
    desc: "Master React's useDeferredValue hook: explore the dual-render lifecycle, benchmark deferred rendering against fixed timer debouncing, implement visual staleness signaling (query !== deferredQuery), and combine deferred values with React.memo bailouts.",
    syllabus: [
      "Two-phase rendering: Phase 1 urgent vs Phase 2 deferred.",
      "Visual staleness signaling (query !== deferredQuery).",
      "React.memo bailout optimization for child trees."
    ],
    eTitle: "Deferred Staleness Evaluator",
    eDesc: "Write `evaluateStaleness(rawQuery, deferredQuery)` returning a fresh object `{ isStale, badge }`: use strict inequality (`!==`) so `isStale` is `true` whenever `rawQuery` differs from `deferredQuery` (with `badge: 'Updating...'`), or `false` when equal (with `badge: 'Synced'`).",
    eStarter: lines("function evaluateStaleness(rawQuery, deferredQuery) {", "  // Return staleness evaluation", "  return {};", "}"),
    eHint: "const isStale = rawQuery !== deferredQuery; return { isStale: isStale, badge: isStale ? 'Updating...' : 'Synced' };",
    eTest: lines(
      "if (typeof evaluateStaleness !== 'function') throw new Error('evaluateStaleness not found');",
      "const s1 = evaluateStaleness('React', 'Rea');",
      "const s2 = evaluateStaleness('React', 'React');",
      "if (!s1 || !s2 || s1 === s2) throw new Error('Must return fresh evaluation objects');",
      "if (s1.isStale !== true || s1.badge !== 'Updating...') throw new Error('Stale evaluation failed');",
      "if (s2.isStale !== false || s2.badge !== 'Synced') throw new Error('Synced evaluation failed');",
      "const s3 = evaluateStaleness('React', 'Redux');",
      "if (!s3 || s3.isStale !== true || s3.badge !== 'Updating...') throw new Error('Same-length differing strings must be stale');",
      "const s4 = evaluateStaleness('', '');",
      "if (!s4 || s4.isStale !== false || s4.badge !== 'Synced') throw new Error('Empty strings should be synced');",
      "const s5 = evaluateStaleness('R', '');",
      "if (!s5 || s5.isStale !== true || s5.badge !== 'Updating...') throw new Error('Non-empty vs empty should be stale');",
      "const s6 = evaluateStaleness('1', 1);",
      "if (!s6 || s6.isStale !== true || s6.badge !== 'Updating...') throw new Error('Strict inequality required for type mismatches');"
    ),
    aTitle: "React.memo Prop Bailout Guard",
    aDesc: "Write `shouldMemoBailout(prevProp, nextProp)` returning a strict boolean (`true` or `false`) indicating whether `prevProp` and `nextProp` are strictly identical (`===`), supporting primitives and object references.",
    aStarter: lines("function shouldMemoBailout(prevProp, nextProp) {", "  // Return boolean bailout decision", "  return false;", "}"),
    aHint: "return prevProp === nextProp;",
    aTest: lines(
      "if (typeof shouldMemoBailout !== 'function') throw new Error('shouldMemoBailout not found');",
      "if (shouldMemoBailout('Rea', 'Rea') !== true) throw new Error('Identical props should bailout');",
      "if (shouldMemoBailout('Rea', 'React') !== false) throw new Error('Changed props should re-render');",
      "if (shouldMemoBailout('Rea', 'Vue') !== false) throw new Error('Same-length differing strings should re-render');",
      "if (shouldMemoBailout('', '') !== true) throw new Error('Identical empty strings should bailout');",
      "if (shouldMemoBailout(1, '1') !== false) throw new Error('Strict equality required for 1 vs \"1\"');",
      "if (shouldMemoBailout(0, false) !== false) throw new Error('Strict equality required for 0 vs false');",
      "if (shouldMemoBailout(null, undefined) !== false) throw new Error('Strict equality required for null vs undefined');",
      "const ref = { q: 'a' };",
      "if (shouldMemoBailout(ref, ref) !== true) throw new Error('Same object reference should bailout');",
      "if (shouldMemoBailout({ q: 'a' }, { q: 'a' }) !== false) throw new Error('Distinct object references should not bailout');"
    )
  },
  {
    title: "Milestone 7: Low-Latency 10,000-Node Visual Graph Filter with useTransition & Time Slicing",
    desc: "Architect an enterprise-grade 10,000-node interactive visual graph filtering engine. Synthesize the 16.66ms frame budget, 31-bit Lane priority bitmasks, useTransition interruptibility, useDeferredValue staleness cues, and spatial viewport culling to achieve an unyielding 60 FPS responsive UI.",
    syllabus: [
      "10,000-node flat uniform graph dataset architecture.",
      "Dual-priority search input and cooperative 5ms slicing.",
      "Bounding-box spatial viewport culling for visible nodes.",
      "Automated 16.66ms frame budget and zero TBT verification."
    ],
    eTitle: "Spatial Bounding-Box Culler",
    eDesc: "Write `isNodeInViewport(node, minX, minY, maxX, maxY)` returning `true` when `node.x` falls inclusively within `[minX, maxX]` AND `node.y` falls inclusively within `[minY, maxY]`, and `false` otherwise.",
    eStarter: lines("function isNodeInViewport(node, minX, minY, maxX, maxY) {", "  // Return true if node is within viewport bounds", "  return false;", "}"),
    eHint: "return node.x >= minX && node.x <= maxX && node.y >= minY && node.y <= maxY;",
    eTest: lines(
      "if (typeof isNodeInViewport !== 'function') throw new Error('isNodeInViewport not found');",
      "if (isNodeInViewport({ x: 400, y: 300 }, 0, 0, 800, 600) !== true) throw new Error('Inside node check failed');",
      "if (isNodeInViewport({ x: 900, y: 300 }, 0, 0, 800, 600) !== false) throw new Error('Outside maxX check failed');",
      "if (isNodeInViewport({ x: 400, y: 700 }, 0, 0, 800, 600) !== false) throw new Error('Outside maxY check failed');",
      "if (isNodeInViewport({ x: -1, y: 300 }, 0, 0, 800, 600) !== false) throw new Error('Outside minX check failed');",
      "if (isNodeInViewport({ x: 400, y: -1 }, 0, 0, 800, 600) !== false) throw new Error('Outside minY check failed');",
      "if (isNodeInViewport({ x: 0, y: 0 }, 0, 0, 800, 600) !== true) throw new Error('Inclusive min corner (0,0) must pass');",
      "if (isNodeInViewport({ x: 800, y: 600 }, 0, 0, 800, 600) !== true) throw new Error('Inclusive max corner (800,600) must pass');",
      "if (isNodeInViewport({ x: 650, y: 700 }, 600, 600, 1400, 1200) !== true) throw new Error('Panned camera inside node must pass');",
      "if (isNodeInViewport({ x: 550, y: 700 }, 600, 600, 1400, 1200) !== false) throw new Error('Panned camera left-out node must fail');"
    ),
    aTitle: "60 FPS Frame Budget Latency Verifier",
    aDesc: "Write `verifyFrameCompliance(maxSliceMs, tbtMs)` returning `{ isCompliant, status }`: compliant ONLY when `maxSliceMs <= 16.66` AND `tbtMs === 0` (`status: '60 FPS PASS'`), otherwise `{ isCompliant: false, status: 'JANK FAIL' }`.",
    aStarter: lines("function verifyFrameCompliance(maxSliceMs, tbtMs) {", "  // Verify 60 FPS compliance", "  return {};", "}"),
    aHint: "const isCompliant = maxSliceMs <= 16.66 && tbtMs === 0; return { isCompliant: isCompliant, status: isCompliant ? '60 FPS PASS' : 'JANK FAIL' };",
    aTest: lines(
      "if (typeof verifyFrameCompliance !== 'function') throw new Error('verifyFrameCompliance not found');",
      "const r1 = verifyFrameCompliance(5.0, 0);",
      "if (!r1 || r1.isCompliant !== true || r1.status !== '60 FPS PASS') throw new Error('5ms check failed');",
      "const r2 = verifyFrameCompliance(16.66, 0);",
      "if (!r2 || r2.isCompliant !== true || r2.status !== '60 FPS PASS') throw new Error('Exact 16.66ms boundary should pass');",
      "const r3 = verifyFrameCompliance(16.67, 0);",
      "if (!r3 || r3.isCompliant !== false || r3.status !== 'JANK FAIL') throw new Error('16.67ms should fail');",
      "const r4 = verifyFrameCompliance(10.0, 2.5);",
      "if (!r4 || r4.isCompliant !== false || r4.status !== 'JANK FAIL') throw new Error('Non-zero TBT with short slice must fail');",
      "const r5 = verifyFrameCompliance(18.0, 0);",
      "if (!r5 || r5.isCompliant !== false || r5.status !== 'JANK FAIL') throw new Error('Over-budget slice with zero TBT must fail');",
      "const r6 = verifyFrameCompliance(20.0, 3.34);",
      "if (!r6 || r6.isCompliant !== false || r6.status !== 'JANK FAIL') throw new Error('Jank check failed');"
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
    eTitle: "RSC Boundary Prop Validator",
    eDesc: "Write `isSerializableRSCProp(value)` returning `true` for serializable primitive values (`string`, `number`, `boolean`, `null`, or `undefined`) and `false` for non-serializable values (`function`, `symbol`, or live object/class instances like `new Map()`).",
    eStarter: lines("function isSerializableRSCProp(value) {", "  // Return boolean serialization safety", "  return false;", "}"),
    eHint: "const t = typeof value; return t === 'string' || t === 'number' || t === 'boolean' || value === null || value === undefined;",
    eTest: lines(
      "if (typeof isSerializableRSCProp !== 'function') throw new Error('isSerializableRSCProp not found');",
      "if (isSerializableRSCProp('hello') !== true) throw new Error('String check failed');",
      "if (isSerializableRSCProp(42) !== true) throw new Error('Number check failed');",
      "if (isSerializableRSCProp(true) !== true) throw new Error('Boolean true check failed');",
      "if (isSerializableRSCProp(false) !== true) throw new Error('Boolean false check failed');",
      "if (isSerializableRSCProp(null) !== true) throw new Error('Null check failed');",
      "if (isSerializableRSCProp(undefined) !== true) throw new Error('Undefined check failed');",
      "if (isSerializableRSCProp(() => {}) !== false) throw new Error('Function check failed');",
      "if (isSerializableRSCProp(Symbol('react')) !== false) throw new Error('Symbol check failed');",
      "if (isSerializableRSCProp(new Map()) !== false) throw new Error('Non-primitive Map instance must return false');"
    ),
    aTitle: "RSC Client Bundle Reducer",
    aDesc: "Write `calculateBundleSavings(traditionalKb, serverOnlyKb)` returning `{ savedKb, percentage }` where `savedKb` is `serverOnlyKb` and `percentage` is `(serverOnlyKb / traditionalKb) * 100` rounded to 1 decimal place as a number.",
    aStarter: lines("function calculateBundleSavings(traditionalKb, serverOnlyKb) {", "  // Return savings object", "  return {};", "}"),
    aHint: "const pct = +((serverOnlyKb / traditionalKb) * 100).toFixed(1); return { savedKb: serverOnlyKb, percentage: pct };",
    aTest: lines(
      "if (typeof calculateBundleSavings !== 'function') throw new Error('calculateBundleSavings not found');",
      "const r1 = calculateBundleSavings(1000, 700);",
      "if (!r1 || r1.savedKb !== 700 || r1.percentage !== 70.0 || typeof r1.percentage !== 'number') throw new Error('Bundle savings (1000,700) failed');",
      "const r2 = calculateBundleSavings(300, 100);",
      "if (!r2 || r2.savedKb !== 100 || r2.percentage !== 33.3 || typeof r2.percentage !== 'number') throw new Error('Fractional rounding (300,100 -> 33.3) failed');",
      "const r3 = calculateBundleSavings(723.3, 701.1);",
      "if (!r3 || r3.savedKb !== 701.1 || r3.percentage !== 96.9) throw new Error('Decimal ratio (723.3,701.1 -> 96.9) failed');",
      "const r4 = calculateBundleSavings(500, 0);",
      "if (!r4 || r4.savedKb !== 0 || r4.percentage !== 0) throw new Error('Zero savings check failed');",
      "const r5 = calculateBundleSavings(400, 400);",
      "if (!r5 || r5.savedKb !== 400 || r5.percentage !== 100) throw new Error('100% savings check failed');"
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
    eTitle: "Suspense Template Placeholder Builder",
    eDesc: "Write `buildSuspenseSlot(id, fallbackText)` returning the exact Suspense placeholder HTML string `<!--$?--><template id=\"B:${id}\"></template><div class=\"fallback\">${fallbackText}</div><!--/$-->`.",
    eStarter: lines("function buildSuspenseSlot(id, fallbackText) {", "  // Return Suspense placeholder HTML", "  return '';", "}"),
    eHint: "return '<!--$?--><template id=\"B:' + id + '\"></template><div class=\"fallback\">' + fallbackText + '</div><!--/$-->';",
    eTest: lines(
      "if (typeof buildSuspenseSlot !== 'function') throw new Error('buildSuspenseSlot not found');",
      "const s1 = buildSuspenseSlot(0, 'Loading...');",
      "if (s1 !== '<!--$?--><template id=\"B:0\"></template><div class=\"fallback\">Loading...</div><!--/$-->') throw new Error('Slot 0 exact HTML mismatch');",
      "const s2 = buildSuspenseSlot(2, 'Loading reviews...');",
      "if (s2 !== '<!--$?--><template id=\"B:2\"></template><div class=\"fallback\">Loading reviews...</div><!--/$-->') throw new Error('Slot 2 exact HTML mismatch');",
      "const s3 = buildSuspenseSlot('salary', 'Fetching market data...');",
      "if (s3 !== '<!--$?--><template id=\"B:salary\"></template><div class=\"fallback\">Fetching market data...</div><!--/$-->') throw new Error('String slot ID mismatch');",
      "const s4 = buildSuspenseSlot(5, '');",
      "if (s4 !== '<!--$?--><template id=\"B:5\"></template><div class=\"fallback\"></div><!--/$-->') throw new Error('Empty fallbackText check failed');"
    ),
    aTitle: "Out-of-Order Replacement Script Generator",
    aDesc: "Write `generateRcScript(boundaryId, contentId)` returning the exact inline replacement script tag `<script>$RC(\"B:${boundaryId}\",\"S:${contentId}\")</script>`.",
    aStarter: lines("function generateRcScript(boundaryId, contentId) {", "  // Return $RC replacement script tag", "  return '';", "}"),
    aHint: "return '<script>$RC(\"B:' + boundaryId + '\",\"S:' + contentId + '\")</script>';",
    aTest: lines(
      "if (typeof generateRcScript !== 'function') throw new Error('generateRcScript not found');",
      "if (generateRcScript(0, 0) !== '<script>$RC(\"B:0\",\"S:0\")</script>') throw new Error('$RC(0,0) check failed');",
      "if (generateRcScript(2, 5) !== '<script>$RC(\"B:2\",\"S:5\")</script>') throw new Error('$RC(2,5) distinct ID order check failed');",
      "if (generateRcScript('reviews', 'data-1') !== '<script>$RC(\"B:reviews\",\"S:data-1\")</script>') throw new Error('$RC string ID check failed');",
      "if (generateRcScript(7, 1) !== '<script>$RC(\"B:7\",\"S:1\")</script>') throw new Error('$RC(7,1) check failed');"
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
    eTitle: "Total Blocking Time Calculator",
    eDesc: "Write `calculateTbt(taskDurationMs)` returning the Web Vitals Total Blocking Time penalty for a main-thread task: any milliseconds strictly exceeding the `50ms` Long Task threshold (`taskDurationMs - 50`), or `0` when `taskDurationMs <= 50`.",
    eStarter: lines("function calculateTbt(taskDurationMs) {", "  // Return TBT penalty", "  return 0;", "}"),
    eHint: "return taskDurationMs > 50 ? taskDurationMs - 50 : 0;",
    eTest: lines(
      "if (typeof calculateTbt !== 'function') throw new Error('calculateTbt not found');",
      "if (calculateTbt(120) !== 70) throw new Error('120ms TBT check failed');",
      "if (calculateTbt(200) !== 150) throw new Error('200ms TBT check failed');",
      "if (calculateTbt(51) !== 1) throw new Error('51ms boundary check failed');",
      "if (calculateTbt(50) !== 0) throw new Error('Exact 50ms boundary should return 0');",
      "if (calculateTbt(49) !== 0) throw new Error('49ms check failed');",
      "if (calculateTbt(30) !== 0) throw new Error('30ms TBT check failed');",
      "if (calculateTbt(0) !== 0) throw new Error('0ms check failed');",
      "if (calculateTbt(-10) !== 0) throw new Error('Negative duration should return 0');"
    ),
    aTitle: "Hydration Priority Promoter",
    aDesc: "Write `promoteIslandPriority(island, isClicked)` returning a fresh shallow copy of `island` preserving all existing properties while updating `priority` to `'URGENT_SYNC_LANE'` when `isClicked` is `true` (or preserving `island.priority` when `false`), without mutating the original object.",
    aStarter: lines("function promoteIslandPriority(island, isClicked) {", "  // Return promoted island object", "  return {};", "}"),
    aHint: "return { ...island, priority: isClicked ? 'URGENT_SYNC_LANE' : island.priority };",
    aTest: lines(
      "if (typeof promoteIslandPriority !== 'function') throw new Error('promoteIslandPriority not found');",
      "const orig = { id: 'btn', name: 'ApplyButton', priority: 'IDLE' };",
      "const promoted = promoteIslandPriority(orig, true);",
      "if (!promoted || promoted === orig) throw new Error('Must return a fresh immutable object');",
      "if (orig.priority !== 'IDLE') throw new Error('Must not mutate original island object');",
      "if (promoted.priority !== 'URGENT_SYNC_LANE' || promoted.id !== 'btn' || promoted.name !== 'ApplyButton') throw new Error('Clicked promotion or property preservation failed');",
      "const unclickedIdle = promoteIslandPriority(orig, false);",
      "if (!unclickedIdle || unclickedIdle.priority !== 'IDLE' || unclickedIdle.id !== 'btn') throw new Error('Unclicked IDLE preservation failed');",
      "const unclickedDefault = promoteIslandPriority({ id: 'reviews', priority: 'DEFAULT' }, false);",
      "if (!unclickedDefault || unclickedDefault.priority !== 'DEFAULT' || unclickedDefault.id !== 'reviews') throw new Error('Unclicked DEFAULT preservation failed');"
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
    eTitle: "Optimistic State Projector",
    eDesc: "Write `applyOptimisticDelta(currentCount, delta)` returning the new optimistic count `currentCount + delta` floored at `0` so negative underflows never produce negative counts.",
    eStarter: lines("function applyOptimisticDelta(currentCount, delta) {", "  // Return optimistic count", "  return 0;", "}"),
    eHint: "return Math.max(0, currentCount + delta);",
    eTest: lines(
      "if (typeof applyOptimisticDelta !== 'function') throw new Error('applyOptimisticDelta not found');",
      "if (applyOptimisticDelta(5, 2) !== 7) throw new Error('Positive delta (5,2) failed');",
      "if (applyOptimisticDelta(2, -5) !== 0) throw new Error('Floor 0 clamp (2,-5) failed');",
      "if (applyOptimisticDelta(10, -3) !== 7) throw new Error('Partial decrement (10,-3 -> 7) failed');",
      "if (applyOptimisticDelta(4, 0) !== 4) throw new Error('Zero delta (4,0) failed');",
      "if (applyOptimisticDelta(5, -5) !== 0) throw new Error('Exact zero boundary (5,-5) failed');",
      "if (applyOptimisticDelta(0, 3) !== 3) throw new Error('Starting from 0 (0,3) failed');",
      "if (applyOptimisticDelta(0, -1) !== 0) throw new Error('Zero underflow (0,-1) failed');"
    ),
    aTitle: "Server Action Rollback Guard",
    aDesc: "Write `auditActionRollback(serverSuccess, optimisticVal, serverAuthoritativeVal)` returning `optimisticVal` when `serverSuccess` is `true` (preserving valid falsy values like `0` or `''`) and rolling back to `serverAuthoritativeVal` when `serverSuccess` is `false`.",
    aStarter: lines("function auditActionRollback(serverSuccess, optimisticVal, serverAuthoritativeVal) {", "  // Return resolved authoritative state", "  return 0;", "}"),
    aHint: "return serverSuccess ? optimisticVal : serverAuthoritativeVal;",
    aTest: lines(
      "if (typeof auditActionRollback !== 'function') throw new Error('auditActionRollback not found');",
      "if (auditActionRollback(true, 10, 5) !== 10) throw new Error('Success branch (10,5) failed');",
      "if (auditActionRollback(false, 10, 5) !== 5) throw new Error('Rollback branch (10,5) failed');",
      "if (auditActionRollback(true, 0, 5) !== 0) throw new Error('Falsy 0 must be preserved on success');",
      "if (auditActionRollback(true, '', 'old') !== '') throw new Error('Falsy empty string must be preserved on success');",
      "if (auditActionRollback(true, 3, 8) !== 3) throw new Error('Decrement success (3,8) failed');",
      "if (auditActionRollback(false, 3, 8) !== 8) throw new Error('Decrement rollback (3,8) failed');",
      "const o = { ok: 1 }; const s = { ok: 0 };",
      "if (auditActionRollback(true, o, s) !== o || auditActionRollback(false, o, s) !== s) throw new Error('Object reference preservation failed');"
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
    eTitle: "Enterprise Topology Auditor",
    eDesc: "Write `isHybridTopologyValid(serverRootsCount, clientIslandsCount, streamingBoundariesCount)` returning `true` when the hybrid architecture includes at least 2 Server Roots, at least 2 Client Islands, and at least 1 Streaming Suspense Boundary, or `false` otherwise.",
    eStarter: lines("function isHybridTopologyValid(serverRootsCount, clientIslandsCount, streamingBoundariesCount) {", "  // Return boolean compliance decision", "  return false;", "}"),
    eHint: "return serverRootsCount >= 2 && clientIslandsCount >= 2 && streamingBoundariesCount >= 1;",
    eTest: lines(
      "if (typeof isHybridTopologyValid !== 'function') throw new Error('isHybridTopologyValid not found');",
      "if (isHybridTopologyValid(2, 2, 1) !== true) throw new Error('Exact minimum valid topology failed');",
      "if (isHybridTopologyValid(3, 4, 2) !== true) throw new Error('Scaled valid topology failed');",
      "if (isHybridTopologyValid(1, 2, 1) !== false) throw new Error('Too few server roots must return false');",
      "if (isHybridTopologyValid(2, 1, 1) !== false) throw new Error('Too few client islands must return false');",
      "if (isHybridTopologyValid(2, 2, 0) !== false) throw new Error('Zero streaming boundaries must return false');",
      "if (isHybridTopologyValid(0, 0, 0) !== false) throw new Error('Empty topology must return false');"
    ),
    aTitle: "Milestone 8 Performance Auditor",
    aDesc: "Write `auditMilestone8Compliance(tbtMs, ttfbMs, clientBundleLeakedKb)` returning `{ isCompliant, grade }` where `isCompliant` is `true` only when `tbtMs === 0`, `ttfbMs <= 50`, and `clientBundleLeakedKb === 0`, and `grade` is `'GRADE A+ PRODUCTION READY'` when compliant or `'NON-COMPLIANT'` otherwise.",
    aStarter: lines("function auditMilestone8Compliance(tbtMs, ttfbMs, clientBundleLeakedKb) {", "  // Return audit report", "  return {};", "}"),
    aHint: "const ok = tbtMs === 0 && ttfbMs <= 50 && clientBundleLeakedKb === 0; return { isCompliant: ok, grade: ok ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT' };",
    aTest: lines(
      "if (typeof auditMilestone8Compliance !== 'function') throw new Error('auditMilestone8Compliance not found');",
      "const r1 = auditMilestone8Compliance(0, 38, 0);",
      "if (r1.isCompliant !== true || r1.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Nominal compliant check failed');",
      "const r2 = auditMilestone8Compliance(0, 50, 0);",
      "if (r2.isCompliant !== true || r2.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Exact 50ms TTFB boundary must pass');",
      "const r3 = auditMilestone8Compliance(0, 51, 0);",
      "if (r3.isCompliant !== false || r3.grade !== 'NON-COMPLIANT') throw new Error('51ms TTFB must fail compliance');",
      "const r4 = auditMilestone8Compliance(50, 38, 0);",
      "if (r4.isCompliant !== false || r4.grade !== 'NON-COMPLIANT') throw new Error('Non-zero TBT must fail compliance');",
      "const r5 = auditMilestone8Compliance(0, 38, 12);",
      "if (r5.isCompliant !== false || r5.grade !== 'NON-COMPLIANT') throw new Error('Client bundle leak must fail compliance');",
      "const r6 = auditMilestone8Compliance(0, 0, 0);",
      "if (r6.isCompliant !== true || r6.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Zero latency compliant check failed');",
      "const r7 = auditMilestone8Compliance(1, 50, 0);",
      "if (r7.isCompliant !== false || r7.grade !== 'NON-COMPLIANT') throw new Error('1ms TBT must fail compliance');"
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
    eTitle: "Pre-Commit Snapshot Guard",
    eDesc: "Write `isSnapshotTorn(startSnapshot, commitSnapshot)` returning `true` when the commit-time snapshot differs strictly (`!==`) from the render-start snapshot (indicating tearing), or `false` when they match identically.",
    eStarter: lines("function isSnapshotTorn(startSnapshot, commitSnapshot) {", "  // Return boolean tearing status", "  return false;", "}"),
    eHint: "return startSnapshot !== commitSnapshot;",
    eTest: lines(
      "if (typeof isSnapshotTorn !== 'function') throw new Error('isSnapshotTorn not found');",
      "if (isSnapshotTorn('150', '155') !== true) throw new Error('String mismatch must report torn');",
      "if (isSnapshotTorn('150', '150') !== false) throw new Error('Identical strings must report clean');",
      "if (isSnapshotTorn(0, 0) !== false) throw new Error('Identical zero snapshots must report clean');",
      "if (isSnapshotTorn(0, '0') !== true) throw new Error('Strict !== must catch type difference');",
      "const ref = { price: 150 };",
      "if (isSnapshotTorn(ref, ref) !== false) throw new Error('Same object reference must report clean');",
      "if (isSnapshotTorn(ref, { price: 150 }) !== true) throw new Error('Distinct object reference must report torn');",
      "if (isSnapshotTorn(null, undefined) !== true) throw new Error('null vs undefined must report torn');",
      "if (isSnapshotTorn(false, false) !== false) throw new Error('Identical booleans must report clean');"
    ),
    aTitle: "Selector Memoization Cache",
    aDesc: "Write `memoizeSliceSelector(prevSlice, nextSlice)` returning the existing `prevSlice` object reference when `prevSlice` is truthy and `prevSlice.val === nextSlice.val` (preserving referential identity for React's snapshot check), or returning `nextSlice` otherwise.",
    aStarter: lines("function memoizeSliceSelector(prevSlice, nextSlice) {", "  // Return stable slice reference", "  return {};", "}"),
    aHint: "return prevSlice && prevSlice.val === nextSlice.val ? prevSlice : nextSlice;",
    aTest: lines(
      "if (typeof memoizeSliceSelector !== 'function') throw new Error('memoizeSliceSelector not found');",
      "const s1 = { val: 42 };",
      "const s2 = { val: 42 };",
      "if (memoizeSliceSelector(s1, s2) !== s1) throw new Error('Stable reference check failed');",
      "const s3 = { val: 99 };",
      "if (memoizeSliceSelector(s1, s3) !== s3) throw new Error('Mutated reference check failed');",
      "const z1 = { val: 0 }; const z2 = { val: 0 };",
      "if (memoizeSliceSelector(z1, z2) !== z1) throw new Error('Falsy 0 value must preserve prevSlice reference');",
      "const e1 = { val: '' }; const e2 = { val: '' };",
      "if (memoizeSliceSelector(e1, e2) !== e1) throw new Error('Empty string value must preserve prevSlice reference');",
      "const f1 = { val: false }; const f2 = { val: false };",
      "if (memoizeSliceSelector(f1, f2) !== f1) throw new Error('Boolean false value must preserve prevSlice reference');",
      "if (memoizeSliceSelector(null, s2) !== s2) throw new Error('Null prevSlice must return nextSlice');",
      "if (memoizeSliceSelector(undefined, s2) !== s2) throw new Error('Undefined prevSlice must return nextSlice');",
      "const strZero = { val: '0' };",
      "if (memoizeSliceSelector(z1, strZero) !== strZero) throw new Error('Strict === must reject 0 vs \"0\"');"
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
    eTitle: "Transition Guard Validator",
    eDesc: "Write `canTransition(currentState, event, guardPassed)` returning `true` strictly when `currentState === 'IDLE'`, `event === 'SUBMIT'`, and `guardPassed === true` (strict boolean equality so non-boolean truthy inputs return `false`), or `false` otherwise.",
    eStarter: lines("function canTransition(currentState, event, guardPassed) {", "  // Return boolean transition permission", "  return false;", "}"),
    eHint: "return currentState === 'IDLE' && event === 'SUBMIT' && guardPassed === true;",
    eTest: lines(
      "if (typeof canTransition !== 'function') throw new Error('canTransition not found');",
      "if (canTransition('IDLE', 'SUBMIT', true) !== true) throw new Error('Valid transition check failed');",
      "if (canTransition('IDLE', 'SUBMIT', false) !== false) throw new Error('Blocked guard check failed');",
      "if (canTransition('LOADING', 'SUBMIT', true) !== false) throw new Error('Invalid state check failed');",
      "if (canTransition('IDLE', 'CANCEL', true) !== false) throw new Error('Wrong event must return false');",
      "if (canTransition('IDLE', 'SUBMIT', 1) !== false || canTransition('IDLE', 'SUBMIT', 'true') !== false) throw new Error('Strict boolean guardPassed === true required');",
      "if (canTransition('IDLE', 'SUBMIT', 0) !== false || canTransition('IDLE', 'SUBMIT', null) !== false || canTransition('IDLE', 'SUBMIT', undefined) !== false) throw new Error('Falsy non-boolean guardPassed must return false');",
      "if (canTransition('idle', 'SUBMIT', true) !== false || canTransition('IDLE', 'submit', true) !== false) throw new Error('Case-sensitive state and event matching required');"
    ),
    aTitle: "Actor Message Mailbox",
    aDesc: "Write `enqueueActorMessage(mailbox, msg)` returning a brand-new immutable array containing all existing `mailbox` entries followed by a new copy of `msg` stamped with deterministic `timestamp: 1700000000000` (overriding any stale `msg.timestamp` without mutating `mailbox` or `msg`).",
    aStarter: lines("function enqueueActorMessage(mailbox, msg) {", "  // Return updated mailbox array", "  return [];", "}"),
    aHint: "return [...mailbox, { ...msg, timestamp: 1700000000000 }];",
    aTest: lines(
      "if (typeof enqueueActorMessage !== 'function') throw new Error('enqueueActorMessage not found');",
      "const origBox = [{ type: 'PING' }];",
      "const origMsg = { type: 'TICK', retries: 0, ok: false, tag: '' };",
      "const res = enqueueActorMessage(origBox, origMsg);",
      "if (!Array.isArray(res) || res.length !== 2 || res[0].type !== 'PING' || res[1].type !== 'TICK' || res[1].timestamp !== 1700000000000) throw new Error('Mailbox enqueue check failed');",
      "if (res === origBox || origBox.length !== 1) throw new Error('Mailbox array must not be mutated in place');",
      "if (res[1] === origMsg || 'timestamp' in origMsg) throw new Error('Incoming msg object must not be mutated in place');",
      "if (res[1].retries !== 0 || res[1].ok !== false || res[1].tag !== '') throw new Error('Falsy payload fields must be preserved');",
      "const overridden = enqueueActorMessage(res, { type: 'RETRY', timestamp: 999 });",
      "if (overridden.length !== 3 || overridden[2].timestamp !== 1700000000000) throw new Error('Canonical timestamp 1700000000000 must override stale msg.timestamp');",
      "const fromEmpty = enqueueActorMessage([], { type: 'BOOT' });",
      "if (fromEmpty.length !== 1 || fromEmpty[0].type !== 'BOOT' || fromEmpty[0].timestamp !== 1700000000000) throw new Error('Empty mailbox enqueue failed');"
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
    eTitle: "SemVer Singleton Negotiator",
    eDesc: "Write `resolveSharedSingleton(v1, v2)` returning the higher compatible version string (`v1 >= v2 ? v1 : v2`) so Host and Remote containers lock onto one shared React singleton version.",
    eStarter: lines("function resolveSharedSingleton(v1, v2) {", "  // Return highest compatible version", "  return '';", "}"),
    eHint: "return v1 >= v2 ? v1 : v2;",
    eTest: lines(
      "if (typeof resolveSharedSingleton !== 'function') throw new Error('resolveSharedSingleton not found');",
      "if (resolveSharedSingleton('18.3.1', '18.2.0') !== '18.3.1') throw new Error('Highest first version check failed');",
      "if (resolveSharedSingleton('18.1.0', '18.2.0') !== '18.2.0') throw new Error('Highest second version check failed');",
      "if (resolveSharedSingleton('18.3.1', '18.3.1') !== '18.3.1') throw new Error('Equal version tie check failed');",
      "if (resolveSharedSingleton('19.0.0', '18.9.9') !== '19.0.0' || resolveSharedSingleton('17.0.2', '18.0.0') !== '18.0.0') throw new Error('Major version comparison failed');",
      "if (resolveSharedSingleton('18.3.1', '18.3.9') !== '18.3.9' || resolveSharedSingleton('18.4.0', '18.2.9') !== '18.4.0') throw new Error('Minor/patch version comparison failed');"
    ),
    aTitle: "Remote Timeout Guard",
    aDesc: "Write `shouldAbortRemoteLoad(latencyMs, maxTimeoutMs)` returning `true` strictly when `latencyMs > maxTimeoutMs` (exceeding the timeout budget), or `false` when within or equal to `maxTimeoutMs`.",
    aStarter: lines("function shouldAbortRemoteLoad(latencyMs, maxTimeoutMs) {", "  // Return boolean abort decision", "  return false;", "}"),
    aHint: "return latencyMs > maxTimeoutMs;",
    aTest: lines(
      "if (typeof shouldAbortRemoteLoad !== 'function') throw new Error('shouldAbortRemoteLoad not found');",
      "if (shouldAbortRemoteLoad(3500, 3000) !== true) throw new Error('Over-budget timeout check failed');",
      "if (shouldAbortRemoteLoad(1200, 3000) !== false) throw new Error('Within-budget check failed');",
      "if (shouldAbortRemoteLoad(3000, 3000) !== false) throw new Error('Exact boundary latency === maxTimeoutMs must return false');",
      "if (shouldAbortRemoteLoad(3001, 3000) !== true || shouldAbortRemoteLoad(2999, 3000) !== false) throw new Error('Off-by-one boundary check failed');",
      "if (shouldAbortRemoteLoad(51, 50) !== true || shouldAbortRemoteLoad(50, 50) !== false || shouldAbortRemoteLoad(1500, 1000) !== true) throw new Error('Dynamic maxTimeoutMs budget check failed');",
      "if (shouldAbortRemoteLoad(0, 0) !== false || shouldAbortRemoteLoad(1, 0) !== true || shouldAbortRemoteLoad(0, 500) !== false) throw new Error('Zero latency/budget edge cases failed');"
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
    eTitle: "Fiber Prop Diff Engine",
    eDesc: "Write `computePropDiff(oldProps, newProps)` returning `{ text: newProps.text }` when `oldProps.text !== newProps.text` (strict inequality preserving falsy values like `''`, `0`, `false`, `null`), or `null` when `.text` is unchanged.",
    eStarter: lines("function computePropDiff(oldProps, newProps) {", "  // Return prop diff payload", "  return null;", "}"),
    eHint: "return oldProps.text !== newProps.text ? { text: newProps.text } : null;",
    eTest: lines(
      "if (typeof computePropDiff !== 'function') throw new Error('computePropDiff not found');",
      "const diff = computePropDiff({ text: 'A' }, { text: 'B' });",
      "if (!diff || diff.text !== 'B' || Object.keys(diff).length !== 1) throw new Error('Prop diff check failed');",
      "if (computePropDiff({ text: 'A' }, { text: 'A' }) !== null) throw new Error('Unchanged diff check failed');",
      "const emptyDiff = computePropDiff({ text: 'ONLINE' }, { text: '' });",
      "if (!emptyDiff || emptyDiff.text !== '') throw new Error('Falsy empty string update must return { text: \"\" }');",
      "if (computePropDiff({ text: '' }, { text: '' }) !== null) throw new Error('Identical empty strings must return null');",
      "const strictZero = computePropDiff({ text: 0 }, { text: '' });",
      "if (!strictZero || strictZero.text !== '') throw new Error('Strict !== must catch 0 vs \"\"');",
      "const strictStr = computePropDiff({ text: '0' }, { text: 0 });",
      "if (!strictStr || strictStr.text !== 0) throw new Error('Strict !== must catch \"0\" vs 0');",
      "const oldObj = { text: 'IDLE', color: 'red' }; const newObj = { text: 'IDLE', color: 'blue' };",
      "if (computePropDiff(oldObj, newObj) !== null) throw new Error('Non-text prop changes must still return null');",
      "if (oldObj.text !== 'IDLE' || newObj.color !== 'blue') throw new Error('Input props must not be mutated');"
    ),
    aTitle: "Virtual Node Allocator",
    aDesc: "Write `createVirtualNode(type, props)` returning `{ type, props: { ...props }, children: [] }` with a shallow-cloned `props` object (isolating caller mutations and handling nullish `props` safely) and a fresh empty `children` array.",
    aStarter: lines("function createVirtualNode(type, props) {", "  // Return virtual node object", "  return {};", "}"),
    aHint: "return { type, props: { ...props }, children: [] };",
    aTest: lines(
      "if (typeof createVirtualNode !== 'function') throw new Error('createVirtualNode not found');",
      "const inputProps = { color: 'cyan', bold: false, count: 0, label: '' };",
      "const node = createVirtualNode('box', inputProps);",
      "if (node.type !== 'box' || node.props.color !== 'cyan' || !Array.isArray(node.children) || node.children.length !== 0) throw new Error('Virtual node allocation check failed');",
      "if (node.props === inputProps) throw new Error('node.props must be a shallow clone, not the original reference');",
      "inputProps.color = 'red';",
      "if (node.props.color !== 'cyan') throw new Error('Mutating inputProps must not affect node.props');",
      "if (node.props.bold !== false || node.props.count !== 0 || node.props.label !== '') throw new Error('Falsy prop values must be preserved');",
      "const node2 = createVirtualNode('panel', null);",
      "if (node2.type !== 'panel' || Object.keys(node2.props).length !== 0 || node2.children.length !== 0 || node2.children === node.children) throw new Error('Null props and independent children array check failed');",
      "const node3 = createVirtualNode('text', { text: 'OK' });",
      "if (node3.type !== 'text' || node3.props.text !== 'OK' || node3.children === node.children) throw new Error('Varied node type check failed');"
    )
  },
  {
    title: "Milestone 9: Micro-Frontend Real-Time Trading Desk with useSyncExternalStore & Federated Modules",
    desc: "Architect an enterprise-grade Micro-Frontend Real-Time Financial Trading Desk synthesizing all four Block 10 pillars: tear-free useSyncExternalStore market feeds, guarded immutable Statechart Actors, 3-remote Module Federation with an active event bus, and headless HostConfig diff rendering.",
    syllabus: [
      "Trading desk topology and micro-frontend boundaries.",
      "Tear-free 100-tick market feed with useSyncExternalStore.",
      "Guarded order execution statechart Actor & 5% price collar.",
      "3-remote federation, headless HostConfig telemetry & Grade A+ audit."
    ],
    eTitle: "Trading Desk Topology Auditor",
    eDesc: "Write `isTradingDeskTopologyValid(remotesCount, instrumentsCount, hasSharedSingleton)` returning `true` strictly when `remotesCount >= 3`, `instrumentsCount >= 5`, and `hasSharedSingleton === true` (strict boolean equality), or `false` otherwise.",
    eStarter: lines("function isTradingDeskTopologyValid(remotesCount, instrumentsCount, hasSharedSingleton) {", "  // Return boolean validation result", "  return false;", "}"),
    eHint: "return remotesCount >= 3 && instrumentsCount >= 5 && hasSharedSingleton === true;",
    eTest: lines(
      "if (typeof isTradingDeskTopologyValid !== 'function') throw new Error('isTradingDeskTopologyValid not found');",
      "if (isTradingDeskTopologyValid(3, 5, true) !== true) throw new Error('Exact minimum valid topology check failed');",
      "if (isTradingDeskTopologyValid(4, 10, true) !== true) throw new Error('Scaled valid topology check failed');",
      "if (isTradingDeskTopologyValid(2, 5, true) !== false) throw new Error('Insufficient remotes must return false');",
      "if (isTradingDeskTopologyValid(3, 4, true) !== false) throw new Error('Insufficient instruments must return false');",
      "if (isTradingDeskTopologyValid(3, 5, false) !== false) throw new Error('Missing shared singleton must return false');",
      "if (isTradingDeskTopologyValid(3, 5, 1) !== false || isTradingDeskTopologyValid(3, 5, 'true') !== false || isTradingDeskTopologyValid(3, 5, null) !== false) throw new Error('Strict boolean hasSharedSingleton === true required');",
      "if (isTradingDeskTopologyValid(0, 0, true) !== false) throw new Error('Zero counts must return false');"
    ),
    aTitle: "Milestone 9 Production Auditor",
    aDesc: "Write `auditMilestone9Compliance(tornFrames, renderLatencyMs, duplicateOrdersBlocked)` returning `{ isCompliant, grade }` where `isCompliant` is `true` strictly when `tornFrames === 0`, `renderLatencyMs <= 5`, and `duplicateOrdersBlocked === true`, and `grade` is `'GRADE A+ PRODUCTION READY'` when compliant or `'NON-COMPLIANT'` otherwise.",
    aStarter: lines("function auditMilestone9Compliance(tornFrames, renderLatencyMs, duplicateOrdersBlocked) {", "  // Return production audit report", "  return {};", "}"),
    aHint: "const ok = tornFrames === 0 && renderLatencyMs <= 5 && duplicateOrdersBlocked === true; return { isCompliant: ok, grade: ok ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT' };",
    aTest: lines(
      "if (typeof auditMilestone9Compliance !== 'function') throw new Error('auditMilestone9Compliance not found');",
      "const r1 = auditMilestone9Compliance(0, 3.2, true);",
      "if (r1.isCompliant !== true || r1.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Nominal compliant check failed');",
      "const r2 = auditMilestone9Compliance(0, 5, true);",
      "if (r2.isCompliant !== true || r2.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Exact 5ms inclusive boundary must pass');",
      "const r3 = auditMilestone9Compliance(0, 0, true);",
      "if (r3.isCompliant !== true || r3.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Zero latency must pass');",
      "const r4 = auditMilestone9Compliance(0, 5.1, true);",
      "if (r4.isCompliant !== false || r4.grade !== 'NON-COMPLIANT') throw new Error('Over 5ms latency must fail');",
      "const r5 = auditMilestone9Compliance(1, 5, true);",
      "if (r5.isCompliant !== false || r5.grade !== 'NON-COMPLIANT') throw new Error('Even 1 torn frame must fail');",
      "const r6 = auditMilestone9Compliance(0, 3.2, false);",
      "if (r6.isCompliant !== false || r6.grade !== 'NON-COMPLIANT') throw new Error('Unblocked duplicate orders must fail');",
      "const r7 = auditMilestone9Compliance(0, 3.2, 1);",
      "if (r7.isCompliant !== false || r7.grade !== 'NON-COMPLIANT') throw new Error('Strict boolean duplicateOrdersBlocked === true required');"
    )
  }

,
// ── WEEK 11 (Days 51–55): Next.js App Router, Edge Runtime, PPR & SDUI ───────
  {
    title: "Next.js App Router Internals: Nested Layouts, Route Groups, Parallel Routes & Intercepting Routes",
    desc: "Master Next.js App Router internals: preserve nested layout state via Lowest Common Ancestor (LCA) diffing, strip Route Groups accurately with resolveAppRouterPath and classifyRouteSegments, stream independent Parallel Route (@slot) panes with mandatory default.tsx fallbacks, and build dual-mode @modal Intercepting Routes cleanly.",
    syllabus: [
      "Nested layout trees, Lowest Common Ancestor (LCA) & template.tsx.",
      "Route Groups ((group)), multi-root layouts & segment classification.",
      "Parallel Routes (@slots), independent boundaries & mandatory default.tsx.",
      "Intercepting Routes (@modal/(.)photo/[id]) for dual-mode navigation."
    ],
    eTitle: "App Router Segment Resolver",
    eDesc: "Write `resolveAppRouterPath(segments)` returning a normalized URL path starting with `'/'`, stripping ONLY Route Group segments fully wrapped in parentheses (`s.startsWith('(') && s.endsWith(')')`) while preserving regular and intercepting segments (e.g. `['(marketing)', 'about'] -> '/about'`, `[] -> '/'`) without mutating `segments`.",
    eStarter: lines("function resolveAppRouterPath(segments) {", "  // Return normalized route path", "  return '';", "}"),
    eHint: "const clean = segments.filter(s => !(s.startsWith('(') && s.endsWith(')'))); return '/' + clean.join('/');",
    eTest: lines(
      "if (typeof resolveAppRouterPath !== 'function') throw new Error('resolveAppRouterPath not found');",
      "const orig = ['(marketing)', 'about'];",
      "if (resolveAppRouterPath(orig) !== '/about') throw new Error('Marketing route resolution failed');",
      "if (orig.length !== 2 || orig[0] !== '(marketing)') throw new Error('Input segments array must not be mutated');",
      "if (resolveAppRouterPath(['(dashboard)', 'analytics', 'realtime']) !== '/analytics/realtime') throw new Error('Dashboard route resolution failed');",
      "if (resolveAppRouterPath([]) !== '/') throw new Error('Empty root path resolution failed');",
      "if (resolveAppRouterPath(['(marketing)']) !== '/' || resolveAppRouterPath(['(a)', '(b)']) !== '/') throw new Error('All-group segments must resolve to /');",
      "if (resolveAppRouterPath(['shop', '(seasonal)', 'deals']) !== '/shop/deals') throw new Error('Mid-path route group stripping failed');",
      "if (resolveAppRouterPath(['feed', '(.)photo', '12']) !== '/feed/(.)photo/12') throw new Error('Partial-paren intercepting segment must NOT be stripped');",
      "if (resolveAppRouterPath(['blog', 'post-1']) !== '/blog/post-1') throw new Error('Standard ungrouped route failed');"
    ),
    aTitle: "Route Group Classifier",
    aDesc: "Write `classifyRouteSegments(segments)` returning `{ isRouteGroup: boolean, publicSegments: string[] }` where `isRouteGroup` is `true` only if at least one segment is fully wrapped in parentheses (`startsWith('(') && endsWith(')')`), and `publicSegments` is a fresh array preserving all non-group segments in order.",
    aStarter: lines("function classifyRouteSegments(segments) {", "  // Return route classification object", "  return {};", "}"),
    aHint: "const hasGroup = segments.some(s => s.startsWith('(') && s.endsWith(')')); const pub = segments.filter(s => !(s.startsWith('(') && s.endsWith(')'))); return { isRouteGroup: hasGroup, publicSegments: pub };",
    aTest: lines(
      "if (typeof classifyRouteSegments !== 'function') throw new Error('classifyRouteSegments not found');",
      "const in1 = ['(marketing)', 'pricing'];",
      "const r1 = classifyRouteSegments(in1);",
      "if (r1.isRouteGroup !== true || !Array.isArray(r1.publicSegments) || r1.publicSegments.length !== 1 || r1.publicSegments[0] !== 'pricing') throw new Error('Route group classification failed');",
      "if (r1.publicSegments === in1 || in1.length !== 2) throw new Error('Must not mutate or alias input array');",
      "const r2 = classifyRouteSegments(['api', 'health']);",
      "if (r2.isRouteGroup !== false || r2.publicSegments.length !== 2 || r2.publicSegments[0] !== 'api' || r2.publicSegments[1] !== 'health') throw new Error('Standard route classification failed');",
      "const r3 = classifyRouteSegments([]);",
      "if (r3.isRouteGroup !== false || !Array.isArray(r3.publicSegments) || r3.publicSegments.length !== 0) throw new Error('Empty input classification failed');",
      "const r4 = classifyRouteSegments(['(marketing)', '(promo)']);",
      "if (r4.isRouteGroup !== true || r4.publicSegments.length !== 0) throw new Error('All-group classification failed');",
      "const r5 = classifyRouteSegments(['dashboard', '(billing)', 'invoices', '(v2)', '42']);",
      "if (r5.isRouteGroup !== true || r5.publicSegments.length !== 3 || r5.publicSegments.join('/') !== 'dashboard/invoices/42') throw new Error('Mid-path multiple groups check failed');",
      "const r6 = classifyRouteSegments(['feed', '(.)photo', '9']);",
      "if (r6.isRouteGroup !== false || r6.publicSegments.length !== 3 || r6.publicSegments[1] !== '(.)photo') throw new Error('Partial-paren segment must not set isRouteGroup true');"
    )
  },
  {
    title: "Edge Runtime & Middleware Pipelines: Geo-Distributed Routing, Edge Caching, JWT Verification & Rate Limiting",
    desc: "Architect low-latency global Edge Middleware pipelines using V8 isolates and Edge Caching: wire async Next.js 15 auth-before-rewrite pipelines with GeoIP headers, verify signed JWTs with Web Crypto and formatEdgeAuthHeader, and enforce inclusive edge rate limits with evaluateEdgeRateLimit.",
    syllabus: [
      "Edge Runtime V8 isolates, Edge Caching & regional latency modeling.",
      "Async Next.js 15 middleware: auth-before-rewrite & cloned header forwarding.",
      "Signed JWT verification (HS256 vs Ed25519/ES256) & formatEdgeAuthHeader.",
      "Atomic edge rate limiting (Upstash Redis / Durable Objects) & Fail-Open/Closed resilience."
    ],
    eTitle: "Edge Rate Limit Gate",
    eDesc: "Write `evaluateEdgeRateLimit(requestCount, maxAllowed)` returning `{ allowed, remaining }` where `allowed` is `true` when `requestCount <= maxAllowed` (inclusive boundary) and `remaining` is `Math.max(0, maxAllowed - requestCount)` (clamped at `0`).",
    eStarter: lines("function evaluateEdgeRateLimit(requestCount, maxAllowed) {", "  // Return rate limit evaluation", "  return {};", "}"),
    eHint: "return { allowed: requestCount <= maxAllowed, remaining: Math.max(0, maxAllowed - requestCount) };",
    eTest: lines(
      "if (typeof evaluateEdgeRateLimit !== 'function') throw new Error('evaluateEdgeRateLimit not found');",
      "const r1 = evaluateEdgeRateLimit(3, 5);",
      "if (r1.allowed !== true || r1.remaining !== 2 || Object.keys(r1).length !== 2) throw new Error('Allowed rate limit check failed');",
      "const r2 = evaluateEdgeRateLimit(5, 5);",
      "if (r2.allowed !== true || r2.remaining !== 0) throw new Error('Exact inclusive boundary (5, 5) must return allowed=true, remaining=0');",
      "const r3 = evaluateEdgeRateLimit(6, 5);",
      "if (r3.allowed !== false || r3.remaining !== 0) throw new Error('Exceeded rate limit check failed');",
      "const r4 = evaluateEdgeRateLimit(0, 5);",
      "if (r4.allowed !== true || r4.remaining !== 5) throw new Error('Zero request count check failed');",
      "const r5 = evaluateEdgeRateLimit(0, 0);",
      "if (r5.allowed !== true || r5.remaining !== 0) throw new Error('Zero-on-zero boundary check failed');",
      "const r6 = evaluateEdgeRateLimit(1, 0);",
      "if (r6.allowed !== false || r6.remaining !== 0) throw new Error('Zero quota rejection check failed');",
      "const r7 = evaluateEdgeRateLimit(100, 10);",
      "if (r7.allowed !== false || r7.remaining !== 0) throw new Error('Large overshoot must clamp remaining at 0');"
    ),
    aTitle: "Edge JWT Header Formatter",
    aDesc: "Write `formatEdgeAuthHeader(userId, role, geoRegion)` returning a fresh 4-key header object `{ 'x-edge-user': userId, 'x-edge-role': role, 'x-edge-geo': geoRegion, 'x-edge-verified': 'true' }` (note `'x-edge-verified'` MUST be the string `'true'`).",
    aStarter: lines("function formatEdgeAuthHeader(userId, role, geoRegion) {", "  // Return injected edge headers", "  return {};", "}"),
    aHint: "return { 'x-edge-user': userId, 'x-edge-role': role, 'x-edge-geo': geoRegion, 'x-edge-verified': 'true' };",
    aTest: lines(
      "if (typeof formatEdgeAuthHeader !== 'function') throw new Error('formatEdgeAuthHeader not found');",
      "const h1 = formatEdgeAuthHeader('u_101', 'TRADER', 'US-NYC');",
      "if (h1['x-edge-user'] !== 'u_101' || h1['x-edge-role'] !== 'TRADER' || h1['x-edge-geo'] !== 'US-NYC' || h1['x-edge-verified'] !== 'true' || Object.keys(h1).length !== 4) throw new Error('Edge auth header formatting failed');",
      "const h2 = formatEdgeAuthHeader('usr_9921', 'ADMIN', 'EU-FRA');",
      "if (h2['x-edge-user'] !== 'usr_9921' || h2['x-edge-role'] !== 'ADMIN' || h2['x-edge-geo'] !== 'EU-FRA' || h2['x-edge-verified'] !== 'true') throw new Error('Varied user header formatting failed');",
      "if (h1 === h2) throw new Error('Must return a fresh header object per call');",
      "const h3 = formatEdgeAuthHeader('', 'GUEST', '');",
      "if (h3['x-edge-user'] !== '' || h3['x-edge-role'] !== 'GUEST' || h3['x-edge-geo'] !== '' || h3['x-edge-verified'] !== 'true') throw new Error('Empty string values must be preserved cleanly');"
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
    eTitle: "PPR TTFB Optimizer",
    eDesc: "Write `evaluatePprPerformance(staticShellTtfbMs, totalStreamMs)` returning `{ isOptimal: staticShellTtfbMs <= 35 && totalStreamMs <= 100, ttfbGrade: staticShellTtfbMs <= 35 ? 'A+' : 'NEEDS_WORK' }`.",
    eStarter: lines("function evaluatePprPerformance(staticShellTtfbMs, totalStreamMs) {", "  // Return PPR performance report", "  return {};", "}"),
    eHint: "const opt = staticShellTtfbMs <= 35 && totalStreamMs <= 100; return { isOptimal: opt, ttfbGrade: staticShellTtfbMs <= 35 ? 'A+' : 'NEEDS_WORK' };",
    eTest: lines(
      "if (typeof evaluatePprPerformance !== 'function') throw new Error('evaluatePprPerformance not found');",
      "const rep1 = evaluatePprPerformance(18, 45);",
      "if (rep1.isOptimal !== true || rep1.ttfbGrade !== 'A+' || Object.keys(rep1).length !== 2) throw new Error('Optimal PPR performance check failed');",
      "const rep2 = evaluatePprPerformance(50, 120);",
      "if (rep2.isOptimal !== false || rep2.ttfbGrade !== 'NEEDS_WORK') throw new Error('Sub-optimal PPR performance check failed');",
      "const repSplitA = evaluatePprPerformance(20, 150);",
      "if (repSplitA.isOptimal !== false || repSplitA.ttfbGrade !== 'A+') throw new Error('Fast shell + slow stream must be A+ but not optimal');",
      "const repSplitB = evaluatePprPerformance(36, 50);",
      "if (repSplitB.isOptimal !== false || repSplitB.ttfbGrade !== 'NEEDS_WORK') throw new Error('Slow shell + fast stream must fail both');",
      "const repEdge = evaluatePprPerformance(35, 100);",
      "if (repEdge.isOptimal !== true || repEdge.ttfbGrade !== 'A+') throw new Error('Exact inclusive boundary (35, 100) must be optimal A+');",
      "const repOverStream = evaluatePprPerformance(35, 101);",
      "if (repOverStream.isOptimal !== false || repOverStream.ttfbGrade !== 'A+') throw new Error('Stream 101ms must not be optimal');",
      "const repZero = evaluatePprPerformance(0, 0);",
      "if (repZero.isOptimal !== true || repZero.ttfbGrade !== 'A+' || repZero === rep1) throw new Error('Zero boundary and fresh object check failed');"
    ),
    aTitle: "Cache Tag Purge Inspector",
    aDesc: "Write `filterCacheEntriesByTag(cacheEntries, targetTag)` returning an array of entry IDs whose tags array includes targetTag.",
    aStarter: lines("function filterCacheEntriesByTag(cacheEntries, targetTag) {", "  // Return matching entry IDs", "  return [];", "}"),
    aHint: "return cacheEntries.filter(e => Array.isArray(e.tags) && e.tags.includes(targetTag)).map(e => e.id);",
    aTest: lines(
      "if (typeof filterCacheEntriesByTag !== 'function') throw new Error('filterCacheEntriesByTag not found');",
      "const entries = [{ id: 'p1', tags: ['catalog', 'electronics'] }, { id: 'p2', tags: ['catalog', 'clothing'] }, { id: 'p3', tags: ['pricing'] }, { id: 'p4' }, { id: 'p5', tags: [] }, { id: 'p6', tags: ['catalog-v2'] }];",
      "const matches = filterCacheEntriesByTag(entries, 'electronics');",
      "if (matches.length !== 1 || matches[0] !== 'p1') throw new Error('Single tag filtering failed');",
      "const catalogMatches = filterCacheEntriesByTag(entries, 'catalog');",
      "if (catalogMatches.length !== 2 || catalogMatches[0] !== 'p1' || catalogMatches[1] !== 'p2') throw new Error('Multi-tag exact matching failed (check substring guard)');",
      "if (filterCacheEntriesByTag(entries, 'missing').length !== 0) throw new Error('Unknown tag must return empty array');",
      "if (filterCacheEntriesByTag([], 'catalog').length !== 0) throw new Error('Empty entries array must return empty array');",
      "const falsyEntries = [{ id: 0, tags: ['hot'] }, { id: '', tags: ['hot'] }, { id: 'p9', tags: ['cold'] }];",
      "const hotMatches = filterCacheEntriesByTag(falsyEntries, 'hot');",
      "if (hotMatches.length !== 2 || hotMatches[0] !== 0 || hotMatches[1] !== '') throw new Error('Falsy IDs (0 and empty string) must be preserved');",
      "if (entries.length !== 6) throw new Error('Input cacheEntries must not be mutated');"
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
    eTitle: "SDUI Node Counter",
    eDesc: "Write `countSduiNodes(node)` recursively calculating the total number of nodes in an SDUI tree (root + all descendants in node.children).",
    eStarter: lines("function countSduiNodes(node) {", "  // Return total node count", "  return 0;", "}"),
    eHint: "if (!node || typeof node !== 'object') return 0; let count = 1; if (Array.isArray(node.children)) { for (const c of node.children) count += countSduiNodes(c); } return count;",
    eTest: lines(
      "if (typeof countSduiNodes !== 'function') throw new Error('countSduiNodes not found');",
      "const tree = { type: 'Page', children: [{ type: 'Hero' }, { type: 'Grid', children: [{ type: 'Card' }, { type: 'Card' }] }] };",
      "if (countSduiNodes(tree) !== 5) throw new Error('SDUI node count mismatch: expected 5');",
      "if (countSduiNodes({ type: 'Leaf' }) !== 1) throw new Error('Single leaf node count failed');",
      "if (countSduiNodes({ type: 'Box', children: [] }) !== 1) throw new Error('Empty children array must count as 1');",
      "if (countSduiNodes(null) !== 0 || countSduiNodes(undefined) !== 0) throw new Error('Null/undefined node must return 0');",
      "if (countSduiNodes({ type: 'Row', children: [null, { type: 'Badge' }] }) !== 2) throw new Error('Null children must be ignored safely');",
      "const deep = { type: 'Screen', children: [{ type: 'Header' }, { type: 'Section', children: [{ type: 'Stack', children: [{ type: 'Row', children: [{ type: 'Text' }, { type: 'Button' }] }] }] }] };",
      "if (countSduiNodes(deep) !== 7) throw new Error('Deep 4-level tree must return 7');",
      "if (tree.children.length !== 2) throw new Error('Input SDUI tree must not be mutated');"
    ),
    aTitle: "Safe Expression Evaluator",
    aDesc: "Write `evaluateSimplePredicate(valA, op, valB)` supporting '===', '!==', '>', '<' without using eval().",
    aStarter: lines("function evaluateSimplePredicate(valA, op, valB) {", "  // Return evaluated boolean", "  return false;", "}"),
    aHint: "switch(op) { case '===': return valA === valB; case '!==': return valA !== valB; case '>': return Number(valA) > Number(valB); case '<': return Number(valA) < Number(valB); default: return false; }",
    aTest: lines(
      "if (typeof evaluateSimplePredicate !== 'function') throw new Error('evaluateSimplePredicate not found');",
      "if (/\\beval\\b|\\bFunction\\b/.test(evaluateSimplePredicate.toString())) throw new Error('eval/Function is strictly forbidden');",
      "if (evaluateSimplePredicate('VIP', '===', 'VIP') !== true || evaluateSimplePredicate('VIP', '===', 'FREE') !== false) throw new Error('Strict equality test failed');",
      "if (evaluateSimplePredicate(0, '===', false) !== false) throw new Error('Strict === must not coerce 0 to false');",
      "if (evaluateSimplePredicate('VIP', '!==', 'FREE') !== true || evaluateSimplePredicate('VIP', '!==', 'VIP') !== false) throw new Error('Strict inequality test failed');",
      "if (evaluateSimplePredicate(500, '>', 1000) !== false || evaluateSimplePredicate(1500, '>', 1000) !== true || evaluateSimplePredicate(1000, '>', 1000) !== false) throw new Error('Greater-than test failed');",
      "if (evaluateSimplePredicate(5, '<', 10) !== true || evaluateSimplePredicate(10, '<', 10) !== false || evaluateSimplePredicate('9', '<', '10') !== true) throw new Error('Less-than numeric comparison failed');",
      "if (evaluateSimplePredicate(1, '==', '1') !== false || evaluateSimplePredicate(1, '&& true', 1) !== false || evaluateSimplePredicate(1, 'unknown', 1) !== false) throw new Error('Unknown or unsafe operators must return false');"
    )
  },
  {
    title: "Milestone 10: Enterprise Edge-Native Streaming Portal with Partial Prerendering (PPR), Edge Middleware & Server-Driven UI",
    desc: "The architectural capstone of Month 2 Block 11: assemble, optimize, and certify PinIT's enterprise streaming portal synthesizing Next.js App Router nested layouts, sliding-window Edge Middleware, Partial Prerendering with React.cache() and tag revalidation, and secure Server-Driven UI into a Grade A+ certified platform.",
    syllabus: [
      "App Router nested layouts, (portal) route groups, and auditPortalReadiness() health checks.",
      "Sliding-window Edge Middleware rate limits, expiry-checked JWT auth, and x-edge-* headers.",
      "Sorted Partial Prerendering streaming over HTTP/2+ DATA frames, React.cache(), and zero CLS.",
      "Secure Map-registry SDUI, zero-eval predicates, URL allowlists, and certifyMilestone10SLA()."
    ],
    eTitle: "Streaming Portal Health Auditor",
    eDesc: "Write `auditPortalReadiness(edgeActive, pprActive, sduiActive, cacheActive)` returning `{ ready: Boolean(edgeActive && pprActive && sduiActive && cacheActive), activeSubsystems: [edgeActive, pprActive, sduiActive, cacheActive].filter(Boolean).length }`.",
    eStarter: lines("function auditPortalReadiness(edgeActive, pprActive, sduiActive, cacheActive) {", "  // Return health audit report", "  return {};", "}"),
    eHint: "const ready = Boolean(edgeActive && pprActive && sduiActive && cacheActive); const count = [edgeActive, pprActive, sduiActive, cacheActive].filter(Boolean).length; return { ready, activeSubsystems: count };",
    eTest: lines(
      "if (typeof auditPortalReadiness !== 'function') throw new Error('auditPortalReadiness not found');",
      "const r1 = auditPortalReadiness(true, true, true, true);",
      "if (r1.ready !== true || r1.activeSubsystems !== 4 || Object.keys(r1).length !== 2) throw new Error('Healthy portal audit failed');",
      "const r2 = auditPortalReadiness(true, false, true, true);",
      "if (r2.ready !== false || r2.activeSubsystems !== 3) throw new Error('Degraded PPR audit failed');",
      "const r3 = auditPortalReadiness(false, true, true, true);",
      "if (r3.ready !== false || r3.activeSubsystems !== 3) throw new Error('Degraded Edge audit failed');",
      "const r4 = auditPortalReadiness(true, true, false, true);",
      "if (r4.ready !== false || r4.activeSubsystems !== 3) throw new Error('Degraded SDUI audit failed');",
      "const r5 = auditPortalReadiness(true, true, true, false);",
      "if (r5.ready !== false || r5.activeSubsystems !== 3) throw new Error('Degraded Cache audit failed');",
      "const r6 = auditPortalReadiness(false, false, false, false);",
      "if (r6.ready !== false || r6.activeSubsystems !== 0 || r6 === r1) throw new Error('Offline portal and fresh object audit failed');",
      "const r7 = auditPortalReadiness(true, false, true, false);",
      "if (r7.ready !== false || r7.activeSubsystems !== 2) throw new Error('Half-degraded count audit failed');"
    ),
    aTitle: "Milestone 10 SLA Certifier",
    aDesc: "Write `certifyMilestone10SLA(ttfbMs, authLatencyMs, cls)` returning `{ certified: ttfbMs <= 35 && authLatencyMs <= 5 && cls <= 0.01, grade: (ttfbMs <= 35 && authLatencyMs <= 5 && cls <= 0.01) ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT' }`.",
    aStarter: lines("function certifyMilestone10SLA(ttfbMs, authLatencyMs, cls) {", "  // Return SLA certification report", "  return {};", "}"),
    aHint: "const pass = ttfbMs <= 35 && authLatencyMs <= 5 && cls <= 0.01; return { certified: pass, grade: pass ? 'GRADE A+ PRODUCTION READY' : 'NON-COMPLIANT' };",
    aTest: lines(
      "if (typeof certifyMilestone10SLA !== 'function') throw new Error('certifyMilestone10SLA not found');",
      "const cert1 = certifyMilestone10SLA(18.2, 2.4, 0.000);",
      "if (cert1.certified !== true || cert1.grade !== 'GRADE A+ PRODUCTION READY' || Object.keys(cert1).length !== 2) throw new Error('Certified SLA test failed');",
      "const certEdge = certifyMilestone10SLA(35, 5, 0.01);",
      "if (certEdge.certified !== true || certEdge.grade !== 'GRADE A+ PRODUCTION READY') throw new Error('Exact inclusive boundary (35, 5, 0.01) must pass');",
      "const cert2 = certifyMilestone10SLA(42.0, 2.4, 0.000);",
      "if (cert2.certified !== false || cert2.grade !== 'NON-COMPLIANT') throw new Error('TTFB SLA breach must fail');",
      "const cert3 = certifyMilestone10SLA(18.2, 5.01, 0.000);",
      "if (cert3.certified !== false || cert3.grade !== 'NON-COMPLIANT') throw new Error('Auth latency SLA breach must fail');",
      "const cert4 = certifyMilestone10SLA(18.2, 2.4, 0.011);",
      "if (cert4.certified !== false || cert4.grade !== 'NON-COMPLIANT') throw new Error('CLS SLA breach must fail');",
      "const cert5 = certifyMilestone10SLA(35.01, 5, 0.01);",
      "if (cert5.certified !== false || cert5.grade !== 'NON-COMPLIANT' || cert5 === cert1) throw new Error('Just-over-boundary and fresh object check failed');"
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
    eTitle: "Circular Ring Buffer Slot Indexer",
    eDesc: "Write `getRingBufferIndex(cursor, capacity)` returning `cursor % capacity` to map unbounded sequence IDs to fixed array slots.",
    eStarter: lines("function getRingBufferIndex(cursor, capacity) {", "  // Return mapped array index", "  return 0;", "}"),
    eHint: "return cursor % capacity;",
    eTest: lines(
      "if (typeof getRingBufferIndex !== 'function') throw new Error('getRingBufferIndex not found');",
      "if (getRingBufferIndex(0, 1024) !== 0) throw new Error('Zero cursor failed');",
      "if (getRingBufferIndex(1023, 1024) !== 1023) throw new Error('Last slot before wrap failed');",
      "if (getRingBufferIndex(1024, 1024) !== 0) throw new Error('Wrap around index failed');",
      "if (getRingBufferIndex(1025, 1024) !== 1) throw new Error('Next slot index failed');",
      "if (getRingBufferIndex(7, 10) !== 7 || getRingBufferIndex(13, 5) !== 3 || getRingBufferIndex(5003, 100) !== 3) throw new Error('Non-power-of-two capacity modulo failed');",
      "const idx = getRingBufferIndex(9999, 7);",
      "if (idx !== 3 || idx < 0 || idx >= 7) throw new Error('General range invariant failed');"
    ),
    aTitle: "Order Book Spread Calculator",
    aDesc: "Write `calculateOrderBookSpread(bestBid, bestAsk)` returning `{ spread: Number((bestAsk - bestBid).toFixed(4)), isCrossed: bestBid >= bestAsk }`.",
    aStarter: lines("function calculateOrderBookSpread(bestBid, bestAsk) {", "  // Return spread metrics", "  return {};", "}"),
    aHint: "return { spread: Number((bestAsk - bestBid).toFixed(4)), isCrossed: bestBid >= bestAsk };",
    aTest: lines(
      "if (typeof calculateOrderBookSpread !== 'function') throw new Error('calculateOrderBookSpread not found');",
      "const r1 = calculateOrderBookSpread(100.50, 100.55);",
      "if (r1.spread !== 0.05 || r1.isCrossed !== false || typeof r1.spread !== 'number' || Object.keys(r1).length !== 2) throw new Error('Normal spread calculation failed');",
      "const r2 = calculateOrderBookSpread(101.00, 100.80);",
      "if (r2.spread !== -0.2 || r2.isCrossed !== true) throw new Error('Crossed order book detection and negative spread failed');",
      "const rLock = calculateOrderBookSpread(100.50, 100.50);",
      "if (rLock.spread !== 0 || rLock.isCrossed !== true) throw new Error('Locked market (bestBid === bestAsk) must return spread 0 and isCrossed true');",
      "const rFloat = calculateOrderBookSpread(100.1, 100.2);",
      "if (rFloat.spread !== 0.1 || rFloat.isCrossed !== false) throw new Error('IEEE-754 float drift must round cleanly to 0.1');",
      "const rFine = calculateOrderBookSpread(10.0001, 10.0003);",
      "if (rFine.spread !== 0.0002 || rFine.isCrossed !== false || rFine === r1) throw new Error('4-decimal rounding and fresh object check failed');"
    )
  },
  {
    title: "Industrial Architecture Case Study 2: Global E-Commerce Streaming Architecture & PPR",
    desc: "Build resilient flash-sale e-commerce platforms: shield origin databases with token-bucket admission and RFC 5861 stale-if-error caching, stream Next.js PPR shells with strict zero CLS, purge SKUs via O(1) inverted tag indexes, compute penny-exact integer-cents previews, and dissect the 2018 Amazon Prime Day auto-scaling outage.",
    syllabus: [
      "Edge shielding (stale-while-revalidate + stale-if-error) and evaluateTokenBucket() admission.",
      "Single-response Next.js PPR streaming and IEEE-754-safe auditCumulativeLayoutShift() auditing.",
      "O(1) inverted-index tag meshes with realistic global CDN propagation (~150-300ms+).",
      "Integer-cents UX previews, server-authoritative checkout, and 2018 Prime Day launch forensics."
    ],
    eTitle: "Token Bucket Capacity Evaluator",
    eDesc: "Write `evaluateTokenBucket(currentTokens, cost, maxCapacity)` returning `{ allowed: currentTokens >= cost, newBalance: currentTokens >= cost ? currentTokens - cost : currentTokens }`.",
    eStarter: lines("function evaluateTokenBucket(currentTokens, cost, maxCapacity) {", "  // Return bucket evaluation", "  return {};", "}"),
    eHint: "const allowed = currentTokens >= cost; return { allowed, newBalance: allowed ? currentTokens - cost : currentTokens };",
    eTest: lines(
      "if (typeof evaluateTokenBucket !== 'function') throw new Error('evaluateTokenBucket not found');",
      "const b1 = evaluateTokenBucket(10, 2, 20);",
      "if (b1.allowed !== true || b1.newBalance !== 8 || Object.keys(b1).length !== 2) throw new Error('Allowed token deduction failed');",
      "const b2 = evaluateTokenBucket(1, 2, 20);",
      "if (b2.allowed !== false || b2.newBalance !== 1) throw new Error('Throttled bucket check failed');",
      "const bEdge = evaluateTokenBucket(5, 5, 20);",
      "if (bEdge.allowed !== true || bEdge.newBalance !== 0) throw new Error('Exact inclusive boundary (5, 5, 20) must allow with 0 balance');",
      "const bZeroCost = evaluateTokenBucket(7, 0, 20);",
      "if (bZeroCost.allowed !== true || bZeroCost.newBalance !== 7) throw new Error('Zero-cost request must pass untouched');",
      "const bZeroTok = evaluateTokenBucket(0, 1, 20);",
      "if (bZeroTok.allowed !== false || bZeroTok.newBalance !== 0) throw new Error('Empty bucket must deny cleanly');",
      "const bVar = evaluateTokenBucket(15, 4, 50);",
      "if (bVar.allowed !== true || bVar.newBalance !== 11 || bVar === b1) throw new Error('Varied capacity and fresh object check failed');"
    ),
    aTitle: "CLS Layout Stability Auditor",
    aDesc: "Write `auditCumulativeLayoutShift(shiftEntries)` returning `{ totalCls: Number(shiftEntries.reduce((acc, s) => acc + s, 0).toFixed(4)), passesSla: totalCls === 0 }`.",
    aStarter: lines("function auditCumulativeLayoutShift(shiftEntries) {", "  // Return CLS audit report", "  return {};", "}"),
    aHint: "const total = Number(shiftEntries.reduce((acc, s) => acc + s, 0).toFixed(4)); return { totalCls: total, passesSla: total === 0 };",
    aTest: lines(
      "if (typeof auditCumulativeLayoutShift !== 'function') throw new Error('auditCumulativeLayoutShift not found');",
      "const a1 = auditCumulativeLayoutShift([0, 0, 0]);",
      "if (a1.totalCls !== 0 || a1.passesSla !== true || Object.keys(a1).length !== 2) throw new Error('Zero CLS audit failed');",
      "const a2 = auditCumulativeLayoutShift([0.02, 0.01]);",
      "if (a2.totalCls !== 0.03 || typeof a2.totalCls !== 'number' || a2.passesSla !== false) throw new Error('Failing CLS sum and flag audit failed');",
      "const aFloat = auditCumulativeLayoutShift([0.1, 0.2]);",
      "if (aFloat.totalCls !== 0.3 || aFloat.passesSla !== false) throw new Error('IEEE-754 float sum must round cleanly to 0.3');",
      "const aRound = auditCumulativeLayoutShift([0.01234, 0.01234]);",
      "if (aRound.totalCls !== 0.0247 || aRound.passesSla !== false) throw new Error('4-decimal rounding failed');",
      "const lateInput = [0, 0, 0.005];",
      "const aLate = auditCumulativeLayoutShift(lateInput);",
      "if (aLate.totalCls !== 0.005 || aLate.passesSla !== false || lateInput.length !== 3) throw new Error('Late non-zero shift and immutability failed');",
      "const aEmpty = auditCumulativeLayoutShift([]);",
      "if (aEmpty.totalCls !== 0 || aEmpty.passesSla !== true || aEmpty === a1) throw new Error('Empty shift entries and fresh object check failed');"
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
    eTitle: "Normalized Block Finder",
    eDesc: "Write `findChildBlocks(recordMap, parentId)` returning an ordered array of existing child block objects corresponding to the parent block's content ID array.",
    eStarter: lines("function findChildBlocks(recordMap, parentId) {", "  // Return ordered child block objects", "  return [];", "}"),
    eHint: "const parent = recordMap && Object.hasOwn(recordMap, parentId) ? recordMap[parentId] : null; if (!parent || !Array.isArray(parent.content)) return []; return parent.content.map(id => (Object.hasOwn(recordMap, id) ? recordMap[id] : null)).filter(Boolean);",
    eTest: lines(
      "if (typeof findChildBlocks !== 'function') throw new Error('findChildBlocks not found');",
      "const map = { p1: { id: 'p1', content: ['c1', 'c2'] }, c1: { id: 'c1', type: 'text' }, c2: { id: 'c2', type: 'image' }, leaf: { id: 'leaf', type: 'text' }, empty: { id: 'empty', content: [] }, withGhost: { id: 'withGhost', content: ['c1', 'ghost', 'c2'] } };",
      "const kids = findChildBlocks(map, 'p1');",
      "if (kids.length !== 2 || kids[0].id !== 'c1' || kids[0].type !== 'text' || kids[1].id !== 'c2' || kids[1].type !== 'image') throw new Error('Child block resolution failed');",
      "if (findChildBlocks(map, 'nonexistent').length !== 0) throw new Error('Missing parent handling failed');",
      "if (findChildBlocks(map, 'leaf').length !== 0 || findChildBlocks(map, 'empty').length !== 0) throw new Error('Leaf and empty content handling failed');",
      "const filtered = findChildBlocks(map, 'withGhost');",
      "if (filtered.length !== 2 || filtered[0].id !== 'c1' || filtered[1].id !== 'c2') throw new Error('Dangling missing child IDs must be filtered out');",
      "const map2 = { root: { id: 'root', content: ['x', 'y', 'z'] }, x: { id: 'x', type: 'h1' }, y: { id: 'y', type: 'todo' }, z: { id: 'z', type: 'callout' } };",
      "const kids2 = findChildBlocks(map2, 'root');",
      "if (kids2.length !== 3 || kids2[0].id !== 'x' || kids2[1].type !== 'todo' || kids2[2].id !== 'z' || map.p1.content.length !== 2) throw new Error('Second map ordering and immutability check failed');"
    ),
    aTitle: "DAG Cycle Detector",
    aDesc: "Write `isAcyclicDependency(dependencies)` returning true if no cycle (self-loop, 2-node, or multi-node cycle) exists across key -> value dependency edges, and false if any cycle exists.",
    aStarter: lines("function isAcyclicDependency(dependencies) {", "  // Return true if acyclic", "  return true;", "}"),
    aHint: "for (const start of Object.keys(dependencies)) { const seen = new Set([start]); let curr = dependencies[start]; while (curr != null && Object.hasOwn(dependencies, curr)) { if (seen.has(curr)) return false; seen.add(curr); curr = dependencies[curr]; } if (curr != null && seen.has(curr)) return false; } return true;",
    aTest: lines(
      "if (typeof isAcyclicDependency !== 'function') throw new Error('isAcyclicDependency not found');",
      "if (isAcyclicDependency({ A: 'B', B: 'A' }) !== false) throw new Error('2-node cycle detection failed');",
      "if (isAcyclicDependency({ A: 'B', B: 'C', C: null }) !== true) throw new Error('Acyclic chain check failed');",
      "if (isAcyclicDependency({ A: 'A' }) !== false) throw new Error('Self-loop cycle detection failed');",
      "if (isAcyclicDependency({ A: 'B', B: 'C', C: 'A' }) !== false) throw new Error('3-node cycle detection failed');",
      "if (isAcyclicDependency({ X: 'A', A: 'B', B: 'C', C: 'A' }) !== false) throw new Error('Lasso cycle detection failed');",
      "if (isAcyclicDependency({}) !== true || isAcyclicDependency({ P: 'Q', R: 'S', S: null }) !== true) throw new Error('Empty and disconnected acyclic graphs must return true');"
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
    eTitle: "Latency Budget Auditor",
    eDesc: "Write `auditLatencyBudget(stageDurations, maxBudgetMs)` returning `{ totalDuration: Number(stageDurations.reduce((a, b) => a + b, 0).toFixed(2)), withinBudget: totalDuration <= maxBudgetMs }`.",
    eStarter: lines("function auditLatencyBudget(stageDurations, maxBudgetMs) {", "  // Return latency audit", "  return {};", "}"),
    eHint: "const total = Number(stageDurations.reduce((a, b) => a + b, 0).toFixed(2)); return { totalDuration: total, withinBudget: total <= maxBudgetMs };",
    eTest: lines(
      "if (typeof auditLatencyBudget !== 'function') throw new Error('auditLatencyBudget not found');",
      "const l1 = auditLatencyBudget([4.2, 1.8, 12.5, 22.0], 50.0);",
      "if (l1.withinBudget !== true || l1.totalDuration !== 40.5 || Object.keys(l1).length !== 2) throw new Error('Latency budget check failed');",
      "const l2 = auditLatencyBudget([25.0, 30.0], 50.0);",
      "if (l2.withinBudget !== false || l2.totalDuration !== 55) throw new Error('Exceeded latency budget sum and flag check failed');",
      "const lVar = auditLatencyBudget([10, 5], 12);",
      "if (lVar.withinBudget !== false || lVar.totalDuration !== 15) throw new Error('Dynamic maxBudgetMs check failed');",
      "const lEdge = auditLatencyBudget([25, 25], 50);",
      "if (lEdge.withinBudget !== true || lEdge.totalDuration !== 50) throw new Error('Exact inclusive boundary (total === maxBudgetMs) must pass');",
      "const lFloat = auditLatencyBudget([0.1, 0.2], 0.3);",
      "if (lFloat.withinBudget !== true || lFloat.totalDuration !== 0.3 || typeof lFloat.totalDuration !== 'number') throw new Error('IEEE-754 float sum must round cleanly to 0.3');",
      "const arr = [];",
      "const lEmpty = auditLatencyBudget(arr, 10);",
      "if (lEmpty.withinBudget !== true || lEmpty.totalDuration !== 0 || lEmpty === l1) throw new Error('Empty stageDurations and fresh object check failed');"
    ),
    aTitle: "Circuit Breaker State Machine",
    aDesc: "Write `evaluateCircuitState(currentFailures, threshold)` returning `{ state: currentFailures >= threshold ? 'OPEN' : 'CLOSED', canRoutePrimary: currentFailures < threshold }`.",
    aStarter: lines("function evaluateCircuitState(currentFailures, threshold) {", "  // Return circuit breaker state", "  return {};", "}"),
    aHint: "const open = currentFailures >= threshold; return { state: open ? 'OPEN' : 'CLOSED', canRoutePrimary: !open };",
    aTest: lines(
      "if (typeof evaluateCircuitState !== 'function') throw new Error('evaluateCircuitState not found');",
      "const c0 = evaluateCircuitState(0, 3);",
      "if (c0.state !== 'CLOSED' || c0.canRoutePrimary !== true || Object.keys(c0).length !== 2) throw new Error('Zero failure state check failed');",
      "const c1 = evaluateCircuitState(1, 3);",
      "if (c1.state !== 'CLOSED' || c1.canRoutePrimary !== true) throw new Error('Closed state check failed');",
      "const c2Pre = evaluateCircuitState(2, 3);",
      "if (c2Pre.state !== 'CLOSED' || c2Pre.canRoutePrimary !== true) throw new Error('Just-below-threshold check failed');",
      "const c2 = evaluateCircuitState(3, 3);",
      "if (c2.state !== 'OPEN' || c2.canRoutePrimary !== false) throw new Error('Exact threshold tripped state check failed');",
      "const cOver = evaluateCircuitState(5, 3);",
      "if (cOver.state !== 'OPEN' || cOver.canRoutePrimary !== false) throw new Error('Above-threshold check failed');",
      "const cLow = evaluateCircuitState(2, 2);",
      "const cHigh = evaluateCircuitState(4, 5);",
      "const cHighTrip = evaluateCircuitState(10, 5);",
      "if (cLow.state !== 'OPEN' || cHigh.state !== 'CLOSED' || cHighTrip.state !== 'OPEN' || cLow === c2) throw new Error('Dynamic threshold and fresh object check failed');"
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
    eTitle: "10-Vector SLA Scorecard",
    eDesc: "Write `scoreSlaVectors(resultsArray)` returning `{ score: 0, isCertified: false }` for an empty array, or `{ score: Number(((resultsArray.filter(Boolean).length / resultsArray.length) * 100).toFixed(2)), isCertified: resultsArray.every(Boolean) }` otherwise.",
    eStarter: lines("function scoreSlaVectors(resultsArray) {", "  // Return scorecard", "  return {};", "}"),
    eHint: "if (!resultsArray || resultsArray.length === 0) return { score: 0, isCertified: false }; const count = resultsArray.filter(Boolean).length; return { score: Number(((count / resultsArray.length) * 100).toFixed(2)), isCertified: count === resultsArray.length };",
    eTest: lines(
      "if (typeof scoreSlaVectors !== 'function') throw new Error('scoreSlaVectors not found');",
      "const s1 = scoreSlaVectors([true, true, true, true, true, true, true, true, true, true]);",
      "if (s1.score !== 100 || s1.isCertified !== true || Object.keys(s1).length !== 2) throw new Error('100% score certification failed');",
      "const s2 = scoreSlaVectors([true, false, true, true, true, true, true, true, true, true]);",
      "if (s2.score !== 90 || s2.isCertified !== false) throw new Error('Partial score check failed');",
      "const sFirst = scoreSlaVectors([false, true, true, true, true]);",
      "if (sFirst.score !== 80 || sFirst.isCertified !== false) throw new Error('First-element failure and 5-vector check failed');",
      "const sLast = scoreSlaVectors([true, true, false, false]);",
      "if (sLast.score !== 50 || sLast.isCertified !== false) throw new Error('4-vector 50% score check failed');",
      "const sNone = scoreSlaVectors([false, false, false, false]);",
      "if (sNone.score !== 0 || sNone.isCertified !== false) throw new Error('All-false 0% score check failed');",
      "const raw = [true, true, true];",
      "const sEmpty = scoreSlaVectors([]);",
      "if (sEmpty.score !== 0 || sEmpty.isCertified !== false || raw.length !== 3 || sEmpty === s1) throw new Error('Empty array and fresh object check failed');"
    ),
    aTitle: "Grand Master Curriculum Certifier",
    aDesc: "Write `certifyCourseCompletion(daysCompleted, milestonesDone)` returning `{ complete: daysCompleted === 60 && milestonesDone === 10, title: (daysCompleted === 60 && milestonesDone === 10) ? 'DISTINGUISHED_FULL_STACK_REACT_ARCHITECT' : 'IN_PROGRESS' }`.",
    aStarter: lines("function certifyCourseCompletion(daysCompleted, milestonesDone) {", "  // Return master certification", "  return {};", "}"),
    aHint: "const ok = daysCompleted === 60 && milestonesDone === 10; return { complete: ok, title: ok ? 'DISTINGUISHED_FULL_STACK_REACT_ARCHITECT' : 'IN_PROGRESS' };",
    aTest: lines(
      "if (typeof certifyCourseCompletion !== 'function') throw new Error('certifyCourseCompletion not found');",
      "const cert = certifyCourseCompletion(60, 10);",
      "if (cert.complete !== true || cert.title !== 'DISTINGUISHED_FULL_STACK_REACT_ARCHITECT' || Object.keys(cert).length !== 2) throw new Error('Grand master certification check failed');",
      "const inc = certifyCourseCompletion(59, 9);",
      "if (inc.complete !== false || inc.title !== 'IN_PROGRESS') throw new Error('Incomplete course check failed');",
      "const missMilestone = certifyCourseCompletion(60, 9);",
      "if (missMilestone.complete !== false || missMilestone.title !== 'IN_PROGRESS') throw new Error('60 days with 9 milestones must stay IN_PROGRESS');",
      "const missDay = certifyCourseCompletion(59, 10);",
      "if (missDay.complete !== false || missDay.title !== 'IN_PROGRESS') throw new Error('59 days with 10 milestones must stay IN_PROGRESS');",
      "const zero = certifyCourseCompletion(0, 0);",
      "const over = certifyCourseCompletion(61, 10);",
      "const strictStr = certifyCourseCompletion('60', 10);",
      "if (zero.complete !== false || over.complete !== false || strictStr.complete !== false || strictStr === cert) throw new Error('Boundary, strict equality, and fresh object check failed');"
    )
  }
];


export const REACT_30_DAYS_QUESTS = REACT_30_DAYS_CONFIGS.flatMap((cfg, i) =>
  buildEnrichedDayQuests('react-basics', i + 1, cfg)
);
