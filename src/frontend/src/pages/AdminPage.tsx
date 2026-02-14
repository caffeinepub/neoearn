import { useState } from 'react';
import { useGetTasks, useToggleTask } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Plus, Loader2 } from 'lucide-react';
import TaskEditorDialog from '../components/admin/TaskEditorDialog';
import AdminTaskTable from '../components/admin/AdminTaskTable';

export default function AdminPage() {
  const { data: tasks, isLoading } = useGetTasks();
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);

  const handleCreateNew = () => {
    setEditingTask(null);
    setEditorOpen(true);
  };

  const handleEdit = (task: any) => {
    setEditingTask(task);
    setEditorOpen(true);
  };

  const handleCloseEditor = () => {
    setEditorOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 neon-text-pink">
              Admin Panel
            </h1>
            <p className="text-xl text-muted-foreground">
              Manage tasks and monitor platform activity
            </p>
          </div>
          <Button
            onClick={handleCreateNew}
            className="neon-glow-blue bg-primary hover:bg-primary/90"
          >
            <Plus className="mr-2" />
            Create Task
          </Button>
        </div>

        {isLoading ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <Loader2 className="animate-spin text-primary mx-auto mb-4" size={48} />
            <p className="text-muted-foreground">Loading tasks...</p>
          </div>
        ) : (
          <AdminTaskTable tasks={tasks || []} onEdit={handleEdit} />
        )}

        <TaskEditorDialog
          open={editorOpen}
          task={editingTask}
          onClose={handleCloseEditor}
        />
      </div>
    </div>
  );
}
