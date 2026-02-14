import { UserPlus, ListChecks, Wallet } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Sign Up Free',
    description: 'Create your account in seconds using Internet Identity. No credit card required.',
  },
  {
    icon: ListChecks,
    title: 'Complete Tasks',
    description: 'Choose from micro tasks, AI quizzes, freelancing gigs, or sell your notes.',
  },
  {
    icon: Wallet,
    title: 'Earn & Withdraw',
    description: 'Track your earnings in real-time and withdraw instantly to your wallet.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text-blue">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start earning in three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-8 text-center transition-smooth hover:scale-105 hover:neon-glow-blue"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 neon-glow-blue mb-6">
                <step.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
