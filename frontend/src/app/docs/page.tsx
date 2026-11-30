'use client';

import { useAppState } from '../../components/AppShell';
import { DocsPage } from '../../views/DocsPage';

export default function DocsRoute() {
  const { catalog } = useAppState();
  return <DocsPage catalog={catalog} />;
}
