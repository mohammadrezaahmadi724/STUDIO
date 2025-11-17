'use client';

import { useState, useTransition } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createTodo } from '@/lib/actions/todos';

export function AddTodoForm({ onTodoAdded }: { onTodoAdded: (todo: any) => void }) {
  const [title, setTitle] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;

    startTransition(async () => {
      const newTodo = {
        id: `temp-${Date.now()}`,
        title: title,
        completed: false,
        priority: 'Medium' as const,
        createdAt: new Date(),
        userId: 'temp-user',
      };
      
      onTodoAdded(newTodo);
      setTitle('');

      const result = await createTodo(title);

      if (result.error) {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <Input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isPending}
        className="flex-grow"
      />
      <Button type="submit" disabled={isPending}>
        <Plus className="h-4 w-4 mr-2" />
        Add Task
      </Button>
    </form>
  );
}
