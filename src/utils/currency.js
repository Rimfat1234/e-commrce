// Format currency nicely (default USD)
export function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

// Fetch live USD -> NGN exchange rate
export async function fetchUsdToNgn() {
  try {
    const resp = await fetch('https://api.exchangerate.host/latest?base=USD&symbols=NGN');
    const data = await resp.json();
    if (data && data.rates && data.rates.NGN) return data.rates.NGN;
  } catch (e) {
    console.warn('currency fetch failed', e);
  }
  return null;
}
