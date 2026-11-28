"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadAuthSession } from '@/lib/auth';
import { getAuthOrigin } from '@/lib/api-origin';

export function StartClient() {
  const router = useRouter();

  useEffect(() => {
    if (loadAuthSession()) {
      router.replace('/home');
      return;
    }

    const returnTo = `${window.location.origin}/home`;
    window.location.assign(`${getAuthOrigin()}/start?returnTo=${encodeURIComponent(returnTo)}`);
  }, [router]);

  return null;
}
