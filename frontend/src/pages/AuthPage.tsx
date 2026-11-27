import { useNavigate } from 'react-router-dom';
import { AuthPanel } from '../components/AuthPanel';
import type { ApiKey, User } from '../types';

interface AuthPageProps {
  onAuthenticated: (user: User, initialKey?: ApiKey) => void;
}

export function AuthPage({ onAuthenticated }: AuthPageProps) {
  const navigate = useNavigate();

  return (
    <div className="grid justify-items-center pt-4">
      <AuthPanel
        onAuthenticated={(user, initialKey) => {
          onAuthenticated(user, initialKey);
          navigate('/keys');
        }}
      />
    </div>
  );
}
