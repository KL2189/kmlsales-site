// Offer structure (Dec 2026): Setup in month one, then a monthly retainer that keeps the process working as the team grows.
// Slugs are kept from the earlier offer list so existing links (/services#process-map and so on) still land.
export const services = [
  {
    slug: 'process-map',
    tag: 'Start here',
    name: 'Setup',
    short: 'Month one. Your path from first touch to a booked AE meeting, branches included, built in the tools you already use.',
    problem: 'A demo request comes in, and the next step depends on someone remembering to act. Setup decides who acts at each step, then builds it so it happens every time.',
    outcomes: [
      'A process map of every path from first touch to booked meeting, including an unassigned lead and a positive reply, with a person responsible for each step',
      'The rules built in your CRM and sequencing tools. A build spec is available on request if your RevOps person wants to build it',
      'Your target market and messaging loaded into your tools, including the rules your AI tools follow',
      'One weekly pipeline report that shows which number to fix',
    ],
    how: 'A one-time fee, scoped on the first call before any work starts.',
  },
  {
    slug: 'outbound-system',
    tag: 'Every month',
    name: 'Revenue systems retainer',
    short: 'We keep the process working as your team grows, so every new rep and tool follows it from day one.',
    problem: 'Your process works the week it launches. Then new reps start, and your AI tools pick up habits nobody approved.',
    outcomes: [
      'Each week we read your pipeline, find where leads stall, and change that step in your tools',
      'Sequences and lead routing fixed as soon as a number drops',
      'Messaging and AI rules updated in your tools as you learn what books meetings',
      'A one-page monthly change log for your CEO on what changed in the system',
    ],
    how: 'A flat monthly fee. Three-month minimum, then month to month. Fits teams with one to three SDRs.',
  },
  {
    slug: 'sales-coaching',
    tag: 'As you scale',
    name: 'Growth retainer',
    short: 'Everything in the Revenue systems retainer, plus help hiring, ramping and leading a bigger team.',
    problem: 'You’re adding SDRs faster than anyone can train them. Each new hire learns from whoever sits closest, and every rep ends up with a different version of the process.',
    outcomes: [
      'Hiring scorecards built into your tools, and a ramp plan built for each new SDR',
      'Each new SDR set up in your tools, with territory and messaging loaded before day one',
      'Call and email standards built and updated for the SDR manager, or for the founder until there is one',
      'Call and email reviews that end in a change to your sequences or standards',
    ],
    how: 'Same terms as the Revenue systems retainer. Fits teams with four to ten SDRs.',
  },
];

export const alternatives = [
  { name: 'Buy another automation tool', why: 'It runs whatever steps you give it, including the wrong ones. Reps work around it, and it gets cut at renewal.' },
  { name: 'Hire a GTM engineer', why: 'They can build anything, and they have never run an SDR team. You get automation for a pitch nobody tested.' },
  { name: 'Hire an SDR consultant', why: 'You get a playbook in a doc. Someone on your team still has to build it into your tools, and keep it current.' },
];
