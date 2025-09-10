// Simple API abstraction layer.
// Adjust BASE_URL to point to your backend service.

const BASE_URL = 'http://localhost:4000'; // assumption: backend runs here

async function http(path, options = {}) {
  const res = await fetch(BASE_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error('API error');
  return res.json();
}

export async function listLinks() {
  // expected response: array of { id, shortCode, originalUrl, expiry, createdAt, clicks, geo }
  try {
    return await http('/links');
  } catch {
    // fallback demo data when backend missing
    const now = Date.now();
    return [
      { id: '1', shortCode: 'abcd12', originalUrl: 'https://example.com', expiry: new Date(now + 86400000).toISOString(), createdAt: new Date(now-3600000).toISOString(), clicks: 42, geo: 'US' }
    ];
  }
}

export async function createLink({ originalUrl, expiryDays, geo }) {
  try {
    return await http('/links', { method: 'POST', body: JSON.stringify({ originalUrl, expiryDays, geo }) });
  } catch {
    const id = Math.random().toString(36).slice(2, 9);
    const now = Date.now();
    return { id, shortCode: id.slice(0,6), originalUrl, expiry: new Date(now + expiryDays*86400000).toISOString(), createdAt: new Date().toISOString(), clicks: 0, geo };
  }
}

export async function deleteLink(id) {
  try {
    await http(`/links/${id}`, { method: 'DELETE' });
  } catch {
    // ignore in demo mode
  }
}

export async function getStatistics() {
  try {
    return await http('/stats');
  } catch {
    return {
      totalLinks: 1,
      totalClicks: 42,
      activeLinks: 1,
      expiredLinks: 0,
      geo: { US: 30, IN: 12 }
    };
  }
}
