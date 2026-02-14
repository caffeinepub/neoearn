import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Users, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function ReferralPanel() {
  const { identity } = useInternetIdentity();
  
  const referralCode = identity 
    ? identity.getPrincipal().toString().slice(0, 8).toUpperCase()
    : 'XXXXXXXX';

  const referralLink = `${window.location.origin}?ref=${referralCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    toast.success('Referral link copied to clipboard!');
  };

  return (
    <div className="glass-strong rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-secondary/20 neon-glow-pink flex items-center justify-center">
          <Users className="text-secondary" size={20} />
        </div>
        <h2 className="text-xl font-bold neon-text-pink">Referrals</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">
            Your Referral Code
          </label>
          <div className="glass rounded-lg p-3 text-center">
            <span className="text-2xl font-bold neon-text-blue">{referralCode}</span>
          </div>
        </div>

        <Button
          onClick={copyToClipboard}
          className="w-full neon-glow-pink bg-secondary hover:bg-secondary/90"
        >
          <Copy className="mr-2" size={16} />
          Copy Referral Link
        </Button>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
          <div className="text-center">
            <div className="text-2xl font-bold neon-text-blue">0</div>
            <div className="text-xs text-muted-foreground">Referrals</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold neon-text-pink">$0</div>
            <div className="text-xs text-muted-foreground">Earned</div>
          </div>
        </div>
      </div>
    </div>
  );
}
