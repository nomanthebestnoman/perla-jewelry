// Shared Web3Forms email sending for Perla Jewelry.
// Same Web3Forms form NOMAN uses on his portfolio: submissions are emailed
// automatically to NOMAN, no email app opens for the customer.
export const WEB3FORMS_ACCESS_KEY = '65d038d2-abec-40e1-aa01-a0b612c29408';

export async function sendWeb3FormsEmail(fields: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...fields }),
    });
    const data = await res.json().catch(() => null);
    return res.ok && !!data && data.success === true;
  } catch {
    return false;
  }
}
