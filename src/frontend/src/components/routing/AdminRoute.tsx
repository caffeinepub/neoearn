import { ReactNode } from 'react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import AccessDenied from '../shared/AccessDenied';
import { Loader2 } from 'lucide-react';

interface AdminRouteProps {
  children: ReactNode;
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const { userRole, isLoading } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  if (userRole !== 'admin') {
    return <AccessDenied />;
  }

  return <>{children}</>;
}
