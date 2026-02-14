import type { Task } from '../../backend';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Power } from 'lucide-react';
import { useToggleTask } from '../../hooks/useQueries';

interface AdminTaskTableProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
}

const taskTypeLabels = {
  freelancing: 'Freelancing',
  ai: 'AI Task',
  noteSelling: 'Note Selling',
  micro: 'Micro Task',
};

export default function AdminTaskTable({ tasks, onEdit }: AdminTaskTableProps) {
  const toggleTask = useToggleTask();

  const handleToggle = (taskId: bigint) => {
    toggleTask.mutate(taskId);
  };

  if (tasks.length === 0) {
    return (
      <div className="glass-strong rounded-2xl p-12 text-center">
        <p className="text-muted-foreground">No tasks created yet. Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="glass-strong rounded-2xl p-6 overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-border/50">
            <TableHead>Title</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Reward</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id.toString()} className="border-border/50">
              <TableCell className="font-medium">{task.title}</TableCell>
              <TableCell>
                <Badge variant="outline">{taskTypeLabels[task.taskType]}</Badge>
              </TableCell>
              <TableCell className="neon-text-pink font-bold">
                ${Number(task.reward)}
              </TableCell>
              <TableCell>
                {task.isEnabled ? (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    Active
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-muted-foreground">
                    Disabled
                  </Badge>
                )}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onEdit(task)}
                    className="glass border-border/50"
                  >
                    <Edit size={16} />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleToggle(task.id)}
                    disabled={toggleTask.isPending}
                    className={`glass border-border/50 ${
                      task.isEnabled ? 'text-red-400' : 'text-green-400'
                    }`}
                  >
                    <Power size={16} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
