import { NextResponse } from 'next/server';
import { getAuthOrigin } from '@/lib/api-origin';

export async function POST(request: Request) {
  const response = await fetch(`${getAuthOrigin()}/api/auth/sign-out`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      ...(request.headers.get('cookie') ? { Cookie: request.headers.get('cookie')! } : {}),
    },
    cache: 'no-store',
  });

  const result = new NextResponse(response.body, {
    status: response.status,
    headers: { 'Content-Type': response.headers.get('content-type') || 'application/json' },
  });
  const setCookie = response.headers.get('set-cookie');
  if (setCookie) result.headers.set('set-cookie', setCookie);
  return result;
}
