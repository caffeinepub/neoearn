import { ReactNode } from 'react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Loader2, Lock } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useCurrentUser();
  const { login, isLoggingIn } = useInternetIdentity();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="glass-strong rounded-2xl p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 neon-glow-blue flex items-center justify-center mx-auto mb-6">
              <Lock className="text-primary" size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-4 neon-text-blue">
              Authentication Required
            </h2>
            <p className="text-muted-foreground mb-6">
              Please log in to access your dashboard and start earning.
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="w-full neon-glow-blue bg-primary hover:bg-primary/90"
            >
              {isLoggingIn ? 'Logging in...' : 'Login with Internet Identity'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
