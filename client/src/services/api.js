const rawApiUrl =
  import.meta.env.VITE_API_URL || import.meta.env.VITE_BACKEND_URL || '';

const API_BASE_URL = rawApiUrl.trim().replace(/\/+$/, '');

/**
 * Submit a contact message to POST /api/contact with timeout handling.
 * Never embeds or reads any private credentials in the browser.
 */
export const submitContactForm = async (payload) => {
  if (
    import.meta.env.PROD &&
    (!API_BASE_URL ||
      API_BASE_URL.includes('your-backend-service.onrender.com') ||
      API_BASE_URL.includes('localhost'))
  ) {
    throw new Error(
      'Backend API URL is not configured. Please set VITE_API_URL to your deployed Render backend URL.'
    );
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 45000);

  try {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage =
        data?.message ||
        (response.status === 429
          ? 'Too many requests. Please wait a few minutes before sending another message.'
          : 'Unable to send your message right now. Please try again.');
      throw new Error(errorMessage);
    }

    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out while waiting for the server. Please try again.');
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
  }
};
