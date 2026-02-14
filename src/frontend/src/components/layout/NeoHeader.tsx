import { Link, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Button } from '@/components/ui/button';
import { Menu, X, Rocket } from 'lucide-react';
import { useState } from 'react';

export default function NeoHeader() {
  const navigate = useNavigate();
  const { identity, clear } = useInternetIdentity();
  const { userProfile, userRole, isLoading } = useCurrentUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthenticated = !!identity;
  const isAdmin = userRole === 'admin';

  const handleAuthAction = () => {
    if (isAuthenticated) {
      clear();
      navigate({ to: '/' });
    } else {
      navigate({ to: '/dashboard' });
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-strong border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden neon-glow-blue transition-smooth group-hover:scale-110">
              <img 
                src="/assets/generated/neoearn-logo.dim_512x512.png" 
                alt="NeoEarn" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-2xl font-bold neon-text-blue hidden sm:inline">
              NeoEarn
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              to="/" 
              className="text-foreground/80 hover:text-foreground transition-smooth hover:neon-text-blue"
            >
              Home
            </Link>
            {isAuthenticated && (
              <Link 
                to="/dashboard" 
                className="text-foreground/80 hover:text-foreground transition-smooth hover:neon-text-blue"
              >
                Dashboard
              </Link>
            )}
            {isAdmin && (
              <Link 
                to="/admin" 
                className="text-foreground/80 hover:text-foreground transition-smooth hover:neon-text-pink"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Auth Button */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated && userProfile && (
              <span className="text-sm text-muted-foreground">
                {userProfile.name}
              </span>
            )}
            <Button
              onClick={handleAuthAction}
              disabled={isLoading}
              className={`${
                isAuthenticated
                  ? 'bg-muted hover:bg-muted/80'
                  : 'neon-glow-blue bg-primary hover:bg-primary/90'
              } transition-smooth`}
            >
              {isLoading ? 'Loading...' : isAuthenticated ? 'Logout' : 'Login'}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-smooth"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <nav className="flex flex-col gap-4">
              <Link 
                to="/" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-foreground/80 hover:text-foreground transition-smooth"
              >
                Home
              </Link>
              {isAuthenticated && (
                <Link 
                  to="/dashboard" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-foreground/80 hover:text-foreground transition-smooth"
                >
                  Dashboard
                </Link>
              )}
              {isAdmin && (
                <Link 
                  to="/admin" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-foreground/80 hover:text-foreground transition-smooth"
                >
                  Admin
                </Link>
              )}
              <div className="pt-2 border-t border-border/50">
                {isAuthenticated && userProfile && (
                  <p className="text-sm text-muted-foreground mb-2">
                    {userProfile.name}
                  </p>
                )}
                <Button
                  onClick={() => {
                    handleAuthAction();
                    setMobileMenuOpen(false);
                  }}
                  disabled={isLoading}
                  className={`w-full ${
                    isAuthenticated
                      ? 'bg-muted hover:bg-muted/80'
                      : 'neon-glow-blue bg-primary hover:bg-primary/90'
                  }`}
                >
                  {isLoading ? 'Loading...' : isAuthenticated ? 'Logout' : 'Login'}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
