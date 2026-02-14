import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ShieldAlert } from 'lucide-react';

export default function AccessDenied() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="glass-strong rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="text-destructive" size={32} />
          </div>
          <h2 className="text-3xl font-bold mb-4 neon-text-pink">
            Access Denied
          </h2>
          <p className="text-muted-foreground mb-6">
            You don't have permission to access this page. Please contact an administrator if you believe this is an error.
          </p>
          <Button
            onClick={() => navigate({ to: '/' })}
            className="w-full neon-glow-blue bg-primary hover:bg-primary/90"
          >
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
