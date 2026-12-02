// Offer structure (Dec 2026): Setup in month one, then a monthly retainer that keeps the process working as the team grows.
// Slugs are kept from the earlier offer list so existing links (/services#process-map and so on) still land.
export const services = [
  {
    slug: 'process-map',
    tag: 'Start here',
    name: 'Setup',
    short: 'Month one. Your path from first touch to a booked AE meeting, designed and built in the tools you already use.',
    problem: 'A demo request comes in, and the next step depends on someone remembering to act. Setup decides who acts at each step, then builds it so it happens every time.',
    outcomes: [
      'A process map from first touch to booked meeting, with a person responsible for each step',
      'The rules built in your CRM and sequencing tools, or a build spec your RevOps team can follow',
      'Your target market and messaging written down, including the rules your AI SDR follows',
      'One weekly pipeline report that shows which number to fix',
    ],
    how: 'A one-time fee, scoped on the first call before any work starts.',
  },
  {
    slug: 'outbound-system',
    tag: 'Every month',
    name: 'SDR operations retainer',
    short: 'Keith keeps the process working as your team grows, so every new rep and tool follows it from day one.',
    problem: 'Your process works the week it launches. Then new reps start, and your AI SDR picks up habits nobody approved.',
    outcomes: [
      'A weekly pipeline review that shows where leads stall and which step to fix',
      'Sequences and lead routing fixed as soon as a number slips',
      'Messaging and AI SDR rules updated as you learn what books meetings',
      'A one-page monthly readout for your CEO on what changed and what it produced',
    ],
    how: 'A flat monthly fee. Three-month minimum, then month to month. Fits teams with one to three SDRs.',
  },
  {
    slug: 'sales-coaching',
    tag: 'As you scale',
    name: 'Growth retainer',
    short: 'Everything in the SDR operations retainer, plus help hiring, ramping and leading a bigger team.',
    problem: 'You’re adding SDRs faster than anyone can train them. Each new hire learns from whoever sits closest, and the process splinters.',
    outcomes: [
      'Hiring scorecards and a ramp plan for each new SDR',
      'New reps onboarded to their territory and messaging, so they book meetings in their first weeks',
      'Weekly coaching for your SDR manager, or for you until you hire one',
      'Call and email reviews against your team’s numbers',
    ],
    how: 'Same terms as the SDR operations retainer. Fits teams with four to ten SDRs.',
  },
];

export const alternatives = [
  { name: 'Buy another automation tool', why: 'It runs whatever steps you give it, including the wrong ones. Reps work around it, and it gets cut at renewal.' },
  { name: 'Hire a GTM engineer', why: 'They can build anything, and they have never run an SDR team. You get automation for a pitch nobody tested.' },
  { name: 'Hire an SDR consultant', why: 'You get a playbook in a doc. Someone on your team still has to build it into your tools, and keep it current.' },
];
