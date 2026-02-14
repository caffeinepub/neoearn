import { useCurrentUser } from '../hooks/useCurrentUser';
import { useGetTasks, useGetBalance } from '../hooks/useQueries';
import ProfileSetupModal from '../components/auth/ProfileSetupModal';
import TaskList from '../components/dashboard/TaskList';
import BalancePanel from '../components/dashboard/BalancePanel';
import ReferralPanel from '../components/dashboard/ReferralPanel';
import AdSlot from '../components/ads/AdSlot';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { isAuthenticated, userProfile, isLoading: userLoading, isFetched } = useCurrentUser();
  const { data: tasks, isLoading: tasksLoading } = useGetTasks();
  const { data: balance, isLoading: balanceLoading } = useGetBalance();

  const showProfileSetup = isAuthenticated && !userLoading && isFetched && userProfile === null;

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <ProfileSetupModal open={showProfileSetup} />
      
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 neon-text-blue">
            Dashboard
          </h1>
          <p className="text-xl text-muted-foreground">
            Welcome back, {userProfile?.name || 'Student'}!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <BalancePanel balance={balance} isLoading={balanceLoading} />
          </div>
          <div>
            <ReferralPanel />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <TaskList tasks={tasks} isLoading={tasksLoading} />
          </div>
          <div className="hidden lg:block">
            <AdSlot size="300x250" />
          </div>
        </div>
      </div>
    </div>
  );
}
