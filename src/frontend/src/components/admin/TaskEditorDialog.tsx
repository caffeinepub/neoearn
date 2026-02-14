import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCreateTask, useUpdateTask } from '../../hooks/useQueries';
import type { Task } from '../../backend';
import { TaskType } from '../../backend';

interface TaskEditorDialogProps {
  open: boolean;
  task?: Task | null;
  onClose: () => void;
}

export default function TaskEditorDialog({ open, task, onClose }: TaskEditorDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [reward, setReward] = useState('');
  const [taskType, setTaskType] = useState<TaskType>(TaskType.micro);

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setReward(task.reward.toString());
      setTaskType(task.taskType);
    } else {
      setTitle('');
      setDescription('');
      setReward('');
      setTaskType(TaskType.micro);
    }
  }, [task, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const rewardValue = BigInt(reward);
    
    if (task) {
      updateTask.mutate(
        {
          taskId: task.id,
          title,
          description,
          reward: rewardValue,
          taskType,
        },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    } else {
      createTask.mutate(
        {
          title,
          description,
          reward: rewardValue,
          taskType,
        },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    }
  };

  const isPending = createTask.isPending || updateTask.isPending;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-strong border-border/50 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl neon-text-blue">
            {task ? 'Edit Task' : 'Create New Task'}
          </DialogTitle>
          <DialogDescription>
            {task ? 'Update task details below' : 'Fill in the details to create a new task'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Task Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="glass border-border/50 mt-2"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              className="glass border-border/50 mt-2 min-h-[100px]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="reward">Reward ($)</Label>
              <Input
                id="reward"
                type="number"
                value={reward}
                onChange={(e) => setReward(e.target.value)}
                placeholder="0"
                className="glass border-border/50 mt-2"
                min="0"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="taskType">Task Type</Label>
              <Select value={taskType} onValueChange={(value) => setTaskType(value as TaskType)}>
                <SelectTrigger className="glass border-border/50 mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-strong border-border/50">
                  <SelectItem value={TaskType.micro}>Micro Task</SelectItem>
                  <SelectItem value={TaskType.ai}>AI Task</SelectItem>
                  <SelectItem value={TaskType.freelancing}>Freelancing</SelectItem>
                  <SelectItem value={TaskType.noteSelling}>Note Selling</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isPending}
              className="flex-1 glass border-border/50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1 neon-glow-blue bg-primary hover:bg-primary/90"
            >
              {isPending ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
