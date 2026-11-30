'use client';

import { useRouter } from 'next/navigation';
import { AuthPanel } from '../components/AuthPanel';
import type { ApiKey, User } from '../types';

interface AuthPageProps {
  onAuthenticated: (user: User, initialKey?: ApiKey) => void;
}

export function AuthPage({ onAuthenticated }: AuthPageProps) {
  const router = useRouter();

  return (
    <div className="grid justify-items-center pt-4">
      <AuthPanel
        onAuthenticated={(user, initialKey) => {
          onAuthenticated(user, initialKey);
          router.push('/keys');
        }}
      />
    </div>
  );
}
