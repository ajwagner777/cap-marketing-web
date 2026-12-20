/**
 * Independent security testing shown on the trust page (/trust/#testing).
 *
 * Each entry starts as `planned`. When a test is done, change it to `done`
 * and fill in `date`, `by` and `summary` (and `report` if there's a summary
 * letter or report people can ask for). Write the summary in plain words:
 * what was tested, and that findings were fixed, e.g. "No critical or high
 * findings; two medium findings fixed within a week." Never list open
 * vulnerabilities here.
 *
 * `planned` text shows while a test hasn't happened yet. Set `hidden: true`
 * to leave an entry off the page entirely.
 */

export interface SecurityTest {
  id: string;
  name: string;
  /** One line on what this kind of testing is, for people who don't know the term. */
  what: string;
  status: 'planned' | 'done';
  /** Shown while planned. */
  planned: string;
  /** When done: e.g. "November 2027", or "Every push to main" for continuous scans. */
  date?: string;
  /** When done: who ran it, e.g. the firm's name or the tool. */
  by?: string;
  /** When done: the outcome in a sentence or two. */
  summary?: string;
  /** Optional: how to get the report, e.g. "Summary letter on request". */
  report?: string;
  hidden?: boolean;
}

export const securityTests: SecurityTest[] = [
  {
    id: 'pentest',
    name: 'Penetration test',
    what: 'An outside security firm tries to break into the web app, the API and the phone apps the way an attacker would.',
    status: 'planned',
    planned: 'We’re arranging our first independent penetration test. A summary of the results will be published here.',
  },
  {
    id: 'dast',
    name: 'Dynamic scanning (DAST)',
    what: 'Automated tools probe the running app from the outside for common weaknesses, such as injection and misconfiguration.',
    status: 'planned',
    planned: 'Automated scanning of the running app is being set up. What we scan and how often will be listed here.',
  },
  {
    id: 'sast',
    name: 'Code scanning (SAST)',
    what: 'Automated tools read the source code and its dependencies for security mistakes before it ships.',
    status: 'planned',
    planned: 'Automated scanning of our code and dependencies is being set up. What we scan and how often will be listed here.',
  },
];
