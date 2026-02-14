import { Briefcase, Brain, FileText, Users } from 'lucide-react';

const methods = [
  {
    icon: Briefcase,
    title: 'Freelancing',
    description: 'Take on freelance projects and gigs from clients worldwide.',
    color: 'neon-glow-blue',
  },
  {
    icon: Brain,
    title: 'AI Tasks & Quizzes',
    description: 'Complete AI-powered tasks and quizzes to earn rewards.',
    color: 'neon-glow-pink',
  },
  {
    icon: FileText,
    title: 'Notes Selling',
    description: 'Sell your study notes and help other students succeed.',
    color: 'neon-glow-cyan',
  },
  {
    icon: Users,
    title: 'Referral Program',
    description: 'Invite friends and earn passive income from their activities.',
    color: 'neon-glow-blue',
  },
];

export default function EarningMethods() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text-pink">
            Multiple Ways to Earn
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the earning method that fits your skills and schedule
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {methods.map((method, index) => (
            <div
              key={index}
              className={`glass rounded-2xl p-6 transition-smooth hover:scale-105 hover:${method.color}`}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/20 ${method.color} mb-4`}>
                <method.icon className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">{method.title}</h3>
              <p className="text-muted-foreground text-sm">{method.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
