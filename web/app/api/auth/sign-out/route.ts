import { NextResponse } from 'next/server';
import { getAuthOrigin } from '@/lib/api-origin';

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const response = await fetch(`${getAuthOrigin()}/api/auth/sign-out`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      ...(origin ? { Origin: origin } : {}),
      ...(referer ? { Referer: referer } : {}),
      ...(request.headers.get('cookie') ? { Cookie: request.headers.get('cookie')! } : {}),
    },
    cache: 'no-store',
  });

  const result = new NextResponse(response.body, {
    status: response.status,
    headers: { 'Content-Type': response.headers.get('content-type') || 'application/json' },
  });
  const setCookies = typeof response.headers.getSetCookie === 'function'
    ? response.headers.getSetCookie()
    : response.headers.get('set-cookie')
      ? [response.headers.get('set-cookie')!]
      : [];
  for (const setCookie of setCookies) result.headers.append('set-cookie', setCookie);
  return result;
}
