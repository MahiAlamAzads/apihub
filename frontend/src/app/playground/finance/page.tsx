'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppState } from '../../../components/AppShell';
import { FinancePlayground } from '../../../playgrounds/FinancePlayground';

function FinanceRouteContent() {
  const searchParams = useSearchParams();
  const { catalog, explorerKey, user, loadKeys } = useAppState();
  return (
    <FinancePlayground
      apiKey={explorerKey}
      catalog={catalog}
      initialResource={searchParams?.get('resource') || undefined}
      onRequestCompleted={() => {
        if (user) void loadKeys();
      }}
    />
  );
}

export default function FinancePlaygroundRoute() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading Finance playground...</p>}>
      <FinanceRouteContent />
    </Suspense>
  );
}
