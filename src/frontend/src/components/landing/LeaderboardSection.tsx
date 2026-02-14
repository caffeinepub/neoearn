import { useGetLeaderboard } from '../../hooks/useQueries';
import { Trophy, Medal, Award } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function LeaderboardSection() {
  const { data: leaderboard, isLoading } = useGetLeaderboard();

  const getRankIcon = (index: number) => {
    if (index === 0) return <Trophy className="text-yellow-400" size={24} />;
    if (index === 1) return <Medal className="text-gray-400" size={24} />;
    if (index === 2) return <Award className="text-orange-400" size={24} />;
    return <span className="text-muted-foreground font-bold">#{index + 1}</span>;
  };

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text-blue">
            Top Earners
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See who's leading the way in earnings this month
          </p>
        </div>

        <div className="max-w-3xl mx-auto glass-strong rounded-3xl p-8">
          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              Loading leaderboard...
            </div>
          ) : !leaderboard || leaderboard.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No leaderboard data yet. Be the first to earn!
            </div>
          ) : (
            <ScrollArea className="h-[400px]">
              <div className="space-y-4">
                {leaderboard.slice(0, 10).map(([principal, earnings], index) => (
                  <div
                    key={principal.toString()}
                    className="flex items-center justify-between p-4 glass rounded-xl transition-smooth hover:neon-glow-blue"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 flex justify-center">
                        {getRankIcon(index)}
                      </div>
                      <div>
                        <div className="font-semibold">
                          Student {principal.toString().slice(0, 8)}...
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Rank {index + 1}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold neon-text-pink">
                        ${Number(earnings).toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">earned</div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </div>
    </section>
  );
}
