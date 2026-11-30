'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppState } from '../../../components/AppShell';
import { SocialPlayground } from '../../../playgrounds/SocialPlayground';

function SocialRouteContent() {
  const searchParams = useSearchParams();
  const { catalog, explorerKey, user, loadKeys } = useAppState();
  return (
    <SocialPlayground
      apiKey={explorerKey}
      catalog={catalog}
      initialResource={searchParams?.get('resource') || undefined}
      onRequestCompleted={() => {
        if (user) void loadKeys();
      }}
    />
  );
}

export default function SocialPlaygroundRoute() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading Social playground...</p>}>
      <SocialRouteContent />
    </Suspense>
  );
}
