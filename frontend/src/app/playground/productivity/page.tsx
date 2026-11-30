'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppState } from '../../../components/AppShell';
import { ProductivityPlayground } from '../../../playgrounds/ProductivityPlayground';

function ProductivityRouteContent() {
  const searchParams = useSearchParams();
  const { catalog, explorerKey, user, loadKeys } = useAppState();
  return (
    <ProductivityPlayground
      apiKey={explorerKey}
      catalog={catalog}
      initialResource={searchParams?.get('resource') || undefined}
      onRequestCompleted={() => {
        if (user) void loadKeys();
      }}
    />
  );
}

export default function ProductivityPlaygroundRoute() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading Productivity playground...</p>}>
      <ProductivityRouteContent />
    </Suspense>
  );
}
