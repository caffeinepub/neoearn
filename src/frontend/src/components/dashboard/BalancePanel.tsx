import { Wallet, TrendingUp } from 'lucide-react';

interface BalancePanelProps {
  balance?: bigint;
  isLoading: boolean;
}

export default function BalancePanel({ balance, isLoading }: BalancePanelProps) {
  const displayBalance = balance ? Number(balance) : 0;

  return (
    <div className="glass-strong rounded-2xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-primary/20 neon-glow-blue flex items-center justify-center">
          <Wallet className="text-primary" size={24} />
        </div>
        <h2 className="text-2xl font-bold neon-text-blue">Wallet Balance</h2>
      </div>

      {isLoading ? (
        <div className="text-center py-8 text-muted-foreground">
          Loading balance...
        </div>
      ) : (
        <>
          <div className="text-6xl font-bold neon-text-pink mb-4">
            ${displayBalance.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 text-green-400">
            <TrendingUp size={20} />
            <span className="text-sm">Ready to withdraw</span>
          </div>
        </>
      )}
    </div>
  );
}
