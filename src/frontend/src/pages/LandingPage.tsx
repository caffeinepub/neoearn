import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Rocket, Zap, Brain, FileText, Users, TrendingUp, DollarSign, Target } from 'lucide-react';
import HowItWorks from '../components/landing/HowItWorks';
import EarningMethods from '../components/landing/EarningMethods';
import LiveEarningsCounter from '../components/landing/LiveEarningsCounter';
import LeaderboardSection from '../components/landing/LeaderboardSection';
import TestimonialsSection from '../components/landing/TestimonialsSection';
import OrbAccent from '../components/effects/OrbAccent';
import AdSlot from '../components/ads/AdSlot';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-30"
          style={{
            backgroundImage: 'url(/assets/generated/neoearn-hero-bg.dim_1920x1080.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-hero-gradient z-0" />
        <OrbAccent />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-float">
              <span className="neon-text-blue">Earn From The Future</span> 🚀
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of students earning money online through micro tasks, AI quizzes, 
              freelancing, and referral rewards. Start your journey to financial freedom today.
            </p>
            <Button
              size="lg"
              onClick={() => navigate({ to: '/dashboard' })}
              className="neon-glow-blue bg-primary hover:bg-primary/90 text-lg px-8 py-6 transition-smooth"
            >
              <Rocket className="mr-2" />
              Start Earning Free
            </Button>
            
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Zap className="text-primary" size={20} />
                <span>Instant Payouts</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="text-secondary" size={20} />
                <span>No Investment Required</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="text-accent" size={20} />
                <span>Unlimited Earning Potential</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Earnings Counter */}
      <LiveEarningsCounter />

      {/* Ad Slot */}
      <div className="container mx-auto px-4 my-8">
        <AdSlot size="728x90" className="mx-auto" />
      </div>

      {/* How It Works */}
      <HowItWorks />

      {/* Earning Methods */}
      <EarningMethods />

      {/* Ad Slot */}
      <div className="container mx-auto px-4 my-8">
        <AdSlot size="728x90" className="mx-auto" />
      </div>

      {/* Leaderboard */}
      <LeaderboardSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center glass-strong rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text-pink">
              Ready to Start Earning?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join the future of online earning. No experience required, just your dedication.
            </p>
            <Button
              size="lg"
              onClick={() => navigate({ to: '/dashboard' })}
              className="neon-glow-pink bg-secondary hover:bg-secondary/90 text-lg px-8 py-6"
            >
              <DollarSign className="mr-2" />
              Get Started Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
