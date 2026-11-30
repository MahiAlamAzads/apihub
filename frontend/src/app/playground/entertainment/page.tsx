'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppState } from '../../../components/AppShell';
import { EntertainmentPlayground } from '../../../playgrounds/EntertainmentPlayground';

function EntertainmentRouteContent() {
  const searchParams = useSearchParams();
  const { catalog, explorerKey, user, loadKeys } = useAppState();
  return (
    <EntertainmentPlayground
      apiKey={explorerKey}
      catalog={catalog}
      initialResource={searchParams?.get('resource') || undefined}
      onRequestCompleted={() => {
        if (user) void loadKeys();
      }}
    />
  );
}

export default function EntertainmentPlaygroundRoute() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading Entertainment playground...</p>}>
      <EntertainmentRouteContent />
    </Suspense>
  );
}
