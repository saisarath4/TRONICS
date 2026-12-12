const API_URL = (
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD ? window.location.origin : 'http://localhost:5000')
).replace(/\/+$/, '');

export async function submitContactForm(formData) {
  const response = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Unable to send your message.');
  }

  return result;
}
