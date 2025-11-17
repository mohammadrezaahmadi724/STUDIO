"use client";

import { useState, useTransition } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Trash2, Pencil, Save, X } from "lucide-react";
import type { Todo } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { deleteTodo, updateTodo } from "@/lib/actions/todos";

export function TodoItem({ todo, onOptimisticUpdate }: { todo: Todo, onOptimisticUpdate: (action: {type: 'update' | 'delete', payload: any}) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleToggle = () => {
    startTransition(async () => {
        const updatedTodo = {...todo, completed: !todo.completed};
        onOptimisticUpdate({ type: 'update', payload: updatedTodo });
        const result = await updateTodo(updatedTodo);
        if (result?.error) {
            toast({ title: "Error", description: result.error, variant: 'destructive' });
        }
    });
  };

  const handleSave = () => {
    if (editedTitle.trim() === todo.title) {
      setIsEditing(false);
      return;
    }
    startTransition(async () => {
      const updatedTodo = {...todo, title: editedTitle};
      onOptimisticUpdate({ type: 'update', payload: updatedTodo });
      const result = await updateTodo(updatedTodo);
      if (result?.error) {
        toast({ title: "Error", description: result.error, variant: 'destructive' });
      } else {
        setIsEditing(false);
      }
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      onOptimisticUpdate({ type: 'delete', payload: { id: todo.id } });
      const result = await deleteTodo(todo.id);
      if (result?.error) {
        toast({ title: "Error", description: result.error, variant: 'destructive' });
      }
    });
  };

  const priorityColor = {
    High: "bg-red-500",
    Medium: "bg-yellow-500",
    Low: "bg-green-500",
  };

  return (
    <div className={cn(
      "flex items-center gap-4 p-3 rounded-lg transition-colors hover:bg-muted/50",
      isPending && "opacity-50",
      todo.completed && "bg-muted/30"
    )}>
      <Checkbox
        id={`todo-${todo.id}`}
        checked={todo.completed}
        onCheckedChange={handleToggle}
        aria-label="Mark todo as complete"
        disabled={isPending}
      />
      <div className="flex-grow">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="h-8"
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={handleSave} disabled={isPending}><Save className="h-4 w-4" /></Button>
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setIsEditing(false)}><X className="h-4 w-4" /></Button>
          </div>
        ) : (
          <label
            htmlFor={`todo-${todo.id}`}
            className={cn(
              "font-medium cursor-pointer",
              todo.completed && "line-through text-muted-foreground"
            )}
          >
            {todo.title}
          </label>
        )}
      </div>
      <Badge
        className={cn(
          "text-white",
          priorityColor[todo.priority]
        )}
      >
        {todo.priority}
      </Badge>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8" disabled={isPending}>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setIsEditing(true)} disabled={isEditing}>
            <Pencil className="mr-2 h-4 w-4" /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleDelete} className="text-destructive">
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
