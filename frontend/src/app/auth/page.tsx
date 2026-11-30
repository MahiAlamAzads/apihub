'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppState } from '../../components/AppShell';
import { AuthPage } from '../../views/AuthPage';

export default function AuthRoute() {
  const router = useRouter();
  const { user, handleAuthenticated } = useAppState();

  useEffect(() => {
    if (user) {
      router.replace('/keys');
    }
  }, [user, router]);

  if (user) {
    return null;
  }

  return <AuthPage onAuthenticated={handleAuthenticated} />;
}
