// Placeholder API client. Replace with your preferred HTTP client initialization (e.g., fetch/axios).
export function createApiClient() {
  return {
    get: async (url: string, init?: RequestInit) => fetch(url, { method: 'GET', ...init }),
    post: async (url: string, body?: any, init?: RequestInit) =>
      fetch(url, { method: 'POST', body: body ? JSON.stringify(body) : undefined, headers: { 'content-type': 'application/json' }, ...init }),
  };
}