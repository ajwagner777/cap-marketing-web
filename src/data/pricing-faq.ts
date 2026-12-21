/** Pricing questions: shown on /pricing/, marked up as an FAQPage there, and listed in /llms.txt. */
import { onboarding } from './onboarding';

export const pricingFaqs = [
  {
    q: 'Do you take a cut of what owners pay?',
    a: 'No. Owners pay the association through its own Stripe account, and Stripe pays the association directly. We never hold the money and add no fee. Stripe charges its usual card and bank processing fees to the association\'s Stripe account, and the association can have owners who pay by credit card cover that card fee.',
  },
  {
    q: 'How does yearly billing work?',
    a: 'Each feature and package has a monthly and a yearly price per home, and a year costs less than twelve months. A staff owner can switch between monthly and yearly on the Plan page at any time. The switch starts a new billing period that day, and the unused part of the old one is credited.',
  },
  {
    q: 'What counts as a lot or unit?',
    a: 'Every property in the community\'s Properties list. Adding homes there bills from the next billing period.',
  },
  {
    q: 'What happens if we change features mid-year?',
    a: 'Change the plan whenever you like. The difference for the rest of the billing period is invoiced right away. Turning a feature off hides its pages but keeps its records, so nothing is lost if you turn it back on.',
  },
  {
    q: 'Is QuickBooks included in a package?',
    a: 'No. QuickBooks Online is an integration, and integrations are never part of a package. Add it to any package, or to features chosen one by one, from the Plan page. It has its own price per home, monthly or yearly, and needs Dues & assessments.',
  },
  {
    q: 'Do the Slack, Microsoft Teams and Google Chat integrations cost extra?',
    a: 'No. They\'re free with every plan and never billed. A staff owner turns on the ones your board uses, and each staff member connects their own channel or chat and picks the events they want.',
  },
  {
    q: 'Which emails and texts are charged?',
    a: 'Emails, texts and mailed letters the community sends, such as newsletters, reminders and violation letters. Sign-in emails and our own invoices aren\'t counted. Usage is billed on its own invoice after each month ends.',
  },
  {
    q: 'Do you charge to set us up?',
    a: `No. ${onboarding.summary} We import your homes, owners and opening balances, set up dues, late fees and online payments with you, and help you invite the board and owners. You can also start for free and set it up yourself.`,
  },
  {
    q: 'Is there a charge per person?',
    a: 'No. Pricing is by the home, not by the person. Every owner, board member and staff member can use the web app and the mobile apps.',
  },
];
