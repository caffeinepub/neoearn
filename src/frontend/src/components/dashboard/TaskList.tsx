import type { Task } from '../../backend';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Brain, FileText, Zap } from 'lucide-react';

interface TaskListProps {
  tasks?: Task[];
  isLoading: boolean;
}

const taskTypeIcons = {
  freelancing: Briefcase,
  ai: Brain,
  noteSelling: FileText,
  micro: Zap,
};

const taskTypeLabels = {
  freelancing: 'Freelancing',
  ai: 'AI Task',
  noteSelling: 'Note Selling',
  micro: 'Micro Task',
};

export default function TaskList({ tasks, isLoading }: TaskListProps) {
  if (isLoading) {
    return (
      <div className="glass-strong rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 neon-text-blue">Available Tasks</h2>
        <div className="text-center py-12 text-muted-foreground">
          Loading tasks...
        </div>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="glass-strong rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 neon-text-blue">Available Tasks</h2>
        <div className="text-center py-12 text-muted-foreground">
          No tasks available at the moment. Check back soon!
        </div>
      </div>
    );
  }

  return (
    <div className="glass-strong rounded-2xl p-8">
      <h2 className="text-2xl font-bold mb-6 neon-text-blue">Available Tasks</h2>
      <div className="space-y-4">
        {tasks.map((task) => {
          const Icon = taskTypeIcons[task.taskType];
          const typeLabel = taskTypeLabels[task.taskType];

          return (
            <div
              key={task.id.toString()}
              className="glass rounded-xl p-6 transition-smooth hover:neon-glow-blue"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 neon-glow-blue flex items-center justify-center flex-shrink-0">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold mb-2">{task.title}</h3>
                    <p className="text-muted-foreground mb-3">{task.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">{typeLabel}</Badge>
                      {task.isEnabled && (
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                          Active
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-3xl font-bold neon-text-pink">
                    ${Number(task.reward)}
                  </div>
                  <div className="text-sm text-muted-foreground">reward</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
