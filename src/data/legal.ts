/**
 * The facts the privacy policy and terms depend on. Both pages read from here,
 * so filling these in is one edit.
 *
 * Any value still in [SQUARE BRACKETS] shows on the page highlighted, so a
 * missing fact is obvious. When a lawyer has reviewed both pages and every
 * value is filled in, set `draft` to false to remove the draft notice.
 */
import { site } from './site';

export const legal = {
  /** Shows the "draft for legal review" notice at the top of both pages. */
  draft: true,
  /** The company that provides Community Autopilot, e.g. "Example Software LLC". */
  company: '[COMPANY LEGAL NAME]',
  /** Its entity type and where it is organized, e.g. "a Colorado limited liability company". */
  entity: '[ENTITY TYPE AND STATE OF ORGANIZATION]',
  /** Postal address for notices and privacy requests. */
  address: '[MAILING ADDRESS]',
  /** Where privacy and legal questions go. */
  email: site.email,
  /** The date each page takes effect, e.g. "January 1, 2027". */
  privacyEffective: '[EFFECTIVE DATE]',
  termsEffective: '[EFFECTIVE DATE]',
  /** The state whose law governs the terms, e.g. "Colorado". */
  governingLaw: '[STATE]',
  /** Where disputes are heard, e.g. "the state and federal courts in Denver County, Colorado". */
  venue: '[COURTS AND COUNTY]',
  /** Where the service's data is stored, e.g. "the United States". */
  dataLocation: '[COUNTRY OR REGION]',
  /** How long a former customer's data is kept before deletion, and backups after that. */
  retentionAfterCancel: '[NUMBER] days',
  backupRetention: '[NUMBER] days',
  /** Minimum age to have an account. */
  minimumAge: '[13 OR 16]',
  /** Notice before changes to prices or to these terms take effect. */
  changeNotice: '[30] days',
};

/** True while a value still needs filling in. */
export const isPlaceholder = (value: string) => /\[[^\]]+\]/.test(value);
