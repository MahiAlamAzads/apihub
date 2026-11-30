'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { findPlaygroundIdForResource } from '../../playgrounds/registry';

function PlaygroundRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedResource = searchParams?.get('resource') || undefined;

  useEffect(() => {
    const targetId = findPlaygroundIdForResource(requestedResource);
    const query = requestedResource ? `?resource=${encodeURIComponent(requestedResource)}` : '';
    router.replace(`/playground/${targetId}${query}`);
  }, [requestedResource, router]);

  return <p className="text-sm text-muted">Redirecting to service playground...</p>;
}

export default function PlaygroundIndexRoute() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading playground...</p>}>
      <PlaygroundRedirect />
    </Suspense>
  );
}
