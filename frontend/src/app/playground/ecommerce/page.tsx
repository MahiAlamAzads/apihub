'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppState } from '../../../components/AppShell';
import { EcommercePlayground } from '../../../playgrounds/EcommercePlayground';

function EcommerceRouteContent() {
  const searchParams = useSearchParams();
  const { catalog, explorerKey, user, loadKeys } = useAppState();
  return (
    <EcommercePlayground
      apiKey={explorerKey}
      catalog={catalog}
      initialResource={searchParams?.get('resource') || undefined}
      onRequestCompleted={() => {
        if (user) void loadKeys();
      }}
    />
  );
}

export default function EcommercePlaygroundRoute() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading E-Commerce playground...</p>}>
      <EcommerceRouteContent />
    </Suspense>
  );
}
