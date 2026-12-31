/**
 * The facts the privacy policy, terms and data deletion policy depend on. All
 * three pages read from here, so filling these in is one edit.
 *
 * Any value still in [SQUARE BRACKETS] shows on the page highlighted, so a
 * missing fact is obvious. When a lawyer has reviewed the pages and every
 * value is filled in, set `draft` to false to remove the draft notice.
 */
import { site } from './site';

export const legal = {
  /** Shows the "draft for legal review" notice at the top of every legal page. */
  draft: false,
  /** The company that provides Community Autopilot, e.g. "Example Software LLC". */
  company: 'Cerulean Spheres LLC',
  /** Its entity type and where it is organized, e.g. "a Colorado limited liability company". */
  entity: 'Arizona limited liability Company',
  /** Postal address for notices and privacy requests. */
  address: '',
  /** Where privacy and legal questions go. */
  email: 'hello@ceruleanspheres.com',
  /**
   * Who takes copyright complaints about the websites we host (terms, #copyright).
   * The law (37 CFR 201.38) wants the company's street address and the agent's
   * name, mailing address, phone and email here, the same as in the Copyright
   * Office's directory (dmca.copyright.gov). Change both together, and renew the
   * registration every three years. The address is both the company's and the
   * agent's, one entry per line.
   */
  copyrightAgent: {
    name: 'Aaron Wagner',
    address: ['4539 N 22nd St', 'Suite 10376', 'Phoenix, AZ 85016'],
    phone: '832-910-4795',
    email: 'aaron@ceruleanspheres.com',
    registration: 'DMCA-1091241',
  },
  /** The date each page takes effect, e.g. "January 1, 2027". */
  privacyEffective: 'Dec 31, 2026',
  termsEffective: 'Dec 25, 2026',
  deletionEffective: 'Dec 2, 2026',
  /** The state whose law governs the terms, e.g. "Colorado". */
  governingLaw: 'Arizona',
  /** Where disputes are heard, e.g. "the state and federal courts in Denver County, Colorado". */
  venue: 'the state and federal courts in Pima County, Arizona',
  /** Where the service's data is stored, e.g. "the United States". */
  dataLocation: 'the United States',
  /** How long a former customer's data is kept before deletion, and backups after that. */
  retentionAfterCancel: '30 days',
  backupRetention: '180 days',
  /** Minimum age to have an account. */
  minimumAge: '18',
  /** Notice before changes to prices or to these terms take effect. */
  changeNotice: '30 days',
};

/** True while a value still needs filling in. */
export const isPlaceholder = (value: string) => /\[[^\]]+\]/.test(value);
