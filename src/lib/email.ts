/**
 * Keeps email addresses out of the served HTML, so address-harvesting bots
 * that read pages without running JavaScript don't find them. Pages carry an
 * encoded form (each character XORed, as hex, in reverse) that the browser
 * turns back into the address. Not encryption, just enough to stop scrapers.
 */
const KEY = 0x5a;

export function encodeEmail(address: string): string {
  return [...address]
    .reverse()
    .map((c) => (c.charCodeAt(0) ^ KEY).toString(16).padStart(2, '0'))
    .join('');
}

export function decodeEmail(encoded: string): string {
  return (encoded.match(/../g) ?? [])
    .map((h) => String.fromCharCode(parseInt(h, 16) ^ KEY))
    .reverse()
    .join('');
}

/** What people see with JavaScript off: "hello at example dot com". */
export function spellEmail(address: string): string {
  const [user, domain = ''] = address.split('@');
  return `${user} at ${domain.split('.').join(' dot ')}`;
}
