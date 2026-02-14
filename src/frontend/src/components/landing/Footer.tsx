import { SiFacebook, SiX, SiInstagram, SiYoutube, SiDiscord } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'neoearn';

  const socialLinks = [
    { icon: SiX, href: 'https://x.com', label: 'X (Twitter)' },
    { icon: SiFacebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: SiInstagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: SiYoutube, href: 'https://youtube.com', label: 'YouTube' },
    { icon: SiDiscord, href: 'https://discord.com', label: 'Discord' },
  ];

  return (
    <footer className="relative border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/assets/generated/neoearn-logo.dim_512x512.png" 
                alt="NeoEarn" 
                className="w-10 h-10 rounded-lg neon-glow-blue"
              />
              <span className="text-2xl font-bold neon-text-blue">NeoEarn</span>
            </div>
            <p className="text-muted-foreground">
              Empowering students to earn money online through innovative opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-smooth">About Us</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">How It Works</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Terms of Service</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Connect With Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center transition-smooth hover:neon-glow-blue hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div>
            © {currentYear} NeoEarn. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            Built with <Heart className="text-red-500 fill-red-500" size={16} /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-text-blue hover:underline"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
