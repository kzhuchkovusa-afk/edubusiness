'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackView } from '@/lib/track';

export default function VisitCounter() {
  const pathname = usePathname();
  const last = useRef('');

  useEffect(() => {
    if (last.current === pathname || pathname.startsWith('/stats')) return;
    last.current = pathname;
    trackView();
  }, [pathname]);

  return null;
}
