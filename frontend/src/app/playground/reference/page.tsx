'use client';

import { useAppState } from '../../../components/AppShell';
import { ReferencePlayground } from '../../../playgrounds/ReferencePlayground';

export default function ReferencePlaygroundRoute() {
  const { catalog, explorerKey, user, loadKeys } = useAppState();
  return (
    <ReferencePlayground
      apiKey={explorerKey}
      catalog={catalog}
      onRequestCompleted={() => {
        if (user) void loadKeys();
      }}
    />
  );
}
