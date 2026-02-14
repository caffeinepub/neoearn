import { useEffect, useState, useRef } from 'react';
import { useGetTotalEarnings } from '../../hooks/useQueries';
import { DollarSign } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function LiveEarningsCounter() {
  const { data: totalEarnings } = useGetTotalEarnings();
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion) {
      setDisplayValue(Number(totalEarnings || 0));
      return;
    }

    const target = Number(totalEarnings || 0);
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setDisplayValue(target);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [totalEarnings, isVisible, prefersReducedMotion]);

  return (
    <section ref={sectionRef} className="py-16 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto glass-strong rounded-3xl p-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <DollarSign className="text-primary animate-pulse-glow" size={40} />
            <h2 className="text-3xl md:text-4xl font-bold neon-text-blue">
              Total Earnings Distributed
            </h2>
          </div>
          <div className="text-6xl md:text-8xl font-bold neon-text-pink mb-4">
            ${displayValue.toLocaleString()}
          </div>
          <p className="text-xl text-muted-foreground">
            Join thousands of students already earning on NeoEarn
          </p>
        </div>
      </div>
    </section>
  );
}
