'use client';

import { useAppState } from '../components/AppShell';
import { HomePage } from '../views/HomePage';

export default function HomeRoute() {
  const { catalog, user } = useAppState();
  return <HomePage catalog={catalog} user={user} />;
}
