import { fetchApi } from '@/lib/api-origin';

/** Validate the Better Auth cookie before redirecting a public visitor. */
export async function hasSessionForEntry(): Promise<boolean> {
  const response = await fetchApi('/auth/better-me', {
    method: 'GET',
    credentials: 'include',
    cache: 'no-store',
  });

  if (response.status === 401) return false;
  if (!response.ok) {
    throw new Error(`Session probe failed with status ${response.status}.`);
  }
  return true;
}
