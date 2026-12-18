const ALLOWED_HOSTS = new Set([
  'rzp.io',
  'pay.razorpay.com',
  'razorpay.com',
]);

export function getRazorpayPaymentUrl(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return null;
  }

  try {
    const url = new URL(value.trim());

    if (url.protocol !== 'https:') {
      return null;
    }

    if (!ALLOWED_HOSTS.has(url.hostname)) {
      return null;
    }

    if (url.username || url.password || url.port) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}