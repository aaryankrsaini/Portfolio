/* Every word and fact on the site lives here. Facts follow the résumé and the
   GitHub README (github.com/aaryankrsaini); tests/content.test.ts guards them. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aaryankrsaini.vercel.app").replace(/\/$/, "");

export const me = {
  name: "Aaryan Kumar Saini",
  short: "Aaryan Saini",
  role: "Junior quality engineer",
  company: { name: "Kayease", href: "https://kayease.com" },
  city: "Jaipur, India",
  say: ["I catch the bugs", "your users never see."],
  lead: "I test web and mobile apps, and build tools that make testing easier.",
  email: "aaryankrsaini24@gmail.com",
  github: "https://github.com/aaryankrsaini",
  linkedin: "https://www.linkedin.com/in/aaryan-saini",
  resume: "/Aaryan-Kumar-Saini-Resume.pdf",
};

/** a real screenshot. `tab` names it in the project window, `whole` is for upright
    ones that stand in the middle, `small` means there is a lighter copy */
export type Shot = { tab: string; file: string; alt: string; w: number; h: number; small?: boolean; whole?: boolean };

export type Project = {
  id: "saatvik" | "emulator" | "locator" | "compartment";
  name: string;
  kind: string;
  summary: string;
  points: string[];
  built: string;
  link?: { href: string; label: string; short: string };
  note?: string;
  shots: Shot[];
};

export const projects: Project[] = [
  {
    id: "saatvik",
    name: "Saatvik Fincorp",
    kind: "Website and CRM",
    summary: "A full system for a loan advisory firm. The website brings enquiries in, and the CRM sees each one through.",
    points: [
      "Led a team of three to launch the website as an intern",
      "More than 1,000 people visited in its first month",
      "The CRM takes each lead through eight steps, with separate access for each role",
    ],
    built: "HTML, CSS, JavaScript, React, TypeScript, Firebase",
    link: { href: "https://saatvikfincorp.com", label: "Visit the website", short: "Visit" },
    note: "The CRM is shown with sample data.",
    shots: [
      { tab: "Website", file: "saatvik", alt: "The Saatvik Fincorp website, headed: Many EMIs? Make it one.", w: 1500, h: 3047, small: true },
      { tab: "CRM", file: "crm", alt: "The CRM dashboard with sample data: new leads, the pipeline, and how many leads are at each step", w: 1700, h: 1063, small: true },
      { tab: "On a phone", file: "saatvik-phone", alt: "The same website on a phone", w: 760, h: 1645, whole: true },
    ],
  },
  {
    id: "emulator",
    name: "Android Emulator Online",
    kind: "Android phones in the browser",
    summary: "Drop an Android app on a web page and use it on a clean Android 15 phone, right in your browser.",
    points: [
      "Save a login for each role and switch with one click",
      "Put two phones side by side to test an admin and a customer together",
      "Free, and it runs on your own computer",
    ],
    built: "JavaScript, Node.js, scrcpy, WebCodecs",
    link: { href: "https://github.com/aaryankrsaini/android-emulator-online", label: "See the code", short: "See code" },
    shots: [
      { tab: "Start page", file: "emulator-home", alt: "The start page of Android Emulator Online, with a place to drop an APK and the Wikipedia app open on a phone", w: 1700, h: 1063, small: true },
      { tab: "Two phones", file: "emulator-two", alt: "Two Android phones open side by side on one page", w: 1700, h: 1063, small: true },
      { tab: "Saved logins", file: "emulator-accounts", alt: "The Wikipedia app on a phone, with saved logins for Admin, Front desk, Manager and Guest", w: 1700, h: 1063, small: true },
    ],
  },
  {
    id: "locator",
    name: "Locator Picker",
    kind: "Chrome extension for testers",
    summary: "Right-click anything on a page to get the most reliable Playwright locator for it.",
    points: [
      "Checks each locator against the live page before giving it to you",
      "Records a whole flow and exports it as a test file",
      "Makes no network requests, and all 58 of its tests pass",
    ],
    built: "JavaScript, Playwright, Manifest V3",
    shots: [
      { tab: "By role", file: "locator-role", alt: "Locator Picker marking the main heading on Playwright's own website", w: 1700, h: 1063, small: true },
      { tab: "By text", file: "locator-text", alt: "Locator Picker marking a word on the Saatvik Fincorp website", w: 1700, h: 1063, small: true },
      { tab: "The panel", file: "locator-panel", alt: "The Locator Picker panel listing the locators it has just captured", w: 760, h: 1004, whole: true },
    ],
  },
  {
    id: "compartment",
    name: "Compartment",
    kind: "Container tabs for Chrome",
    summary: "Stay signed in to the same site as several people at once, in one Chrome window.",
    points: [
      "Each container keeps its own cookies and storage",
      "Tabs are named and coloured, so you always know who you are",
      "Nothing it saves leaves your computer",
    ],
    built: "JavaScript, Manifest V3",
    link: { href: "https://compartment.vercel.app", label: "Visit the website", short: "Visit" },
    shots: [
      { tab: "Website", file: "compartment", alt: "The Compartment website, headed: Two accounts. One window. No logging out.", w: 1500, h: 3516, small: true },
      { tab: "Containers", file: "compartment-list", alt: "Compartment's list of containers: Personal, Work, Banking, Shopping, a client and Teaching", w: 612, h: 828, whole: true },
      { tab: "Settings", file: "compartment-settings", alt: "Compartment's settings, with the ways to tell containers apart", w: 760, h: 1144, whole: true },
    ],
  },
];
export const more: { name: string; what: string; with: string; href?: string }[] = [
  {
    name: "Diabetic retinopathy detection",
    what: "Led the team behind a model that grades the disease from retinal images. Trained on 50,000 images, with accuracy raised from 65% to 80%.",
    with: "Python, TensorFlow, Keras",
  },
  {
    name: "Brain tumour detection",
    what: "Tested an AI detection app: wrote and ran the test cases, reported the bugs and checked the fixes.",
    with: "Manual testing, test case design",
  },
  {
    name: "EMSOS",
    what: "Led a team of three on an emergency response app concept, with an SOS button, live location and alerts to nearby rescuers.",
    with: "Google Solution Challenge",
    href: "https://github.com/aaryankrsaini/EMSOS",
  },
];

export const jobs = [
  {
    company: "Kayease",
    href: "https://kayease.com",
    logo: "/logos/kayease.webp",
    role: "Junior quality engineer",
    when: "Dec 2025 to now",
    did: [
      "Test sales systems end to end across five roles, from admin and manager to sales agent, distributor and accounts",
      "Test a school ERP across five roles: access, attendance, dashboards and daily work",
      "Test the teacher and student apps, including face recognition attendance",
      "Check Shopify themes, templates and online stores before release",
      "Log every defect, follow it with the developers and confirm the fix",
    ],
  },
  {
    company: "Saatvik Fincorp",
    href: "https://saatvikfincorp.com",
    logo: "/logos/saatvik.svg",
    role: "Web developer intern",
    when: "May to July 2025",
    did: [
      "Led a team of three to design, build and launch a website of more than 10 pages",
      "Brought in more than 1,000 visitors in the first month",
      "Tested it by hand across devices and browsers before release",
      "Wrote the test cases for its critical flows and checked the fixes",
    ],
  },
];
export const degree = { name: "BCA in Artificial Intelligence and Data Science", where: "Poornima University, Jaipur" };

/** the figure is set very large, so it stays short */
export const results = [
  { figure: "8.20", what: "CGPA out of 10", where: "BCA in AI and Data Science, Poornima University" },
  { figure: "Top 10", what: "Prayogam", where: "Inter-university competition" },
  { figure: "Top 50", what: "Hack2Skill", where: "National-level hackathon" },
  { figure: "50%", what: "Merit scholarship", where: "Poornima University" },
];
/** each kind of testing, and the question it answers */
export const testing = [
  { name: "Manual", asks: "What happens when a real person uses this, step by step?" },
  { name: "Functional", asks: "Does every feature do what it should?" },
  { name: "Regression", asks: "Did this change break something that worked before?" },
  { name: "Smoke", asks: "Is this new build even worth testing?" },
  { name: "Sanity", asks: "Is this one fix really fixed?" },
  { name: "Integration", asks: "Do the parts still work once they are joined?" },
  { name: "System", asks: "Does the whole product hold up, start to finish?" },
  { name: "User acceptance", asks: "Is this what the people using it need?" },
] as const;

export const also = [
  { name: "I look closely at", items: "Sign-in and OTP flows, access for each role, responsive layouts, cross-browser behaviour, databases, APIs (basics)" },
  { name: "Certified in", items: "MySQL, Excel, data structures and algorithms, cyber-security, prompt engineering" },
];

export const footer = {
  ask: "Have something that needs testing?",
  verbs: ["test", "break", "fix", "build", "ship"],
  facts: [
    ["Based in", "Jaipur, India"],
    ["Working at", "Kayease, as a junior quality engineer"],
    ["Studied", "AI and Data Science, Poornima University"],
  ],
};
