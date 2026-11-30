'use client';

import { useAppState } from '../../components/AppShell';
import { KeysPage } from '../../views/KeysPage';

export default function KeysRoute() {
  const { bootstrapping, user, keys, loadKeys, setExplorerKey } = useAppState();
  return (
    <KeysPage
      bootstrapping={bootstrapping}
      user={user}
      keys={keys}
      onKeysChanged={() => void loadKeys()}
      onSelectKeyForExplorer={setExplorerKey}
    />
  );
}
