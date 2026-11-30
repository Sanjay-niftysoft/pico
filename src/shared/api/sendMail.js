export async function sendMail(payload) {
  const endpoint = import.meta.env.VITE_MAIL_API_URL || '/mail/send-mail.php';
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json().catch(() => null);
  if (!result || typeof result.message !== 'string') {
    throw new Error('Unexpected response from the email service. Please try again later.');
  }
  if (!response.ok) {
    throw new Error(result.message);
  }

  return result;
}
