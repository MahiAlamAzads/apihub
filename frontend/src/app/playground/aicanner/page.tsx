'use client';

import { useAppState } from '../../../components/AppShell';
import { AiScannerPlayground } from '../../../playgrounds/AiScannerPlayground';

export default function AiScannerPlaygroundRoute() {
  const { catalog, explorerKey, user, loadKeys } = useAppState();
  return (
    <AiScannerPlayground
      apiKey={explorerKey}
      catalog={catalog}
      onRequestCompleted={() => {
        if (user) void loadKeys();
      }}
    />
  );
}
