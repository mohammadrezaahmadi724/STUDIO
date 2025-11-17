"use client";

import { useState, useMemo, useOptimistic } from "react";
import type { Todo, Priority, Status } from "@/lib/types";
import { TodoItem } from "./todo-item";
import { AddTodoForm } from "./add-todo-form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Search } from "lucide-react";

type OptimisticAction = {
    type: 'add' | 'update' | 'delete';
    payload: any;
};

function optimisticTodoReducer(state: Todo[], action: OptimisticAction): Todo[] {
  switch (action.type) {
    case 'add':
      return [...state, action.payload];
    case 'update':
      return state.map(todo => 
        todo.id === action.payload.id ? { ...todo, ...action.payload } : todo
      );
    case 'delete':
      return state.filter(todo => todo.id !== action.payload.id);
    default:
      return state;
  }
}

export default function TodoList({ initialTodos }: { initialTodos: Todo[] }) {
  const [optimisticTodos, setOptimisticTodos] = useOptimistic(initialTodos, optimisticTodoReducer);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status>("All");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "All">("All");

  const filteredTodos = useMemo(() => {
    return optimisticTodos.filter((todo) => {
      const matchesSearch = searchTerm.length < 3 || todo.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Active" && !todo.completed) ||
        (statusFilter === "Completed" && todo.completed);
      const matchesPriority =
        priorityFilter === "All" || todo.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [optimisticTodos, searchTerm, statusFilter, priorityFilter]);

  const handleAddTodo = (newTodo: Todo) => {
    setOptimisticTodos({ type: 'add', payload: newTodo });
  };
  
  const handleOptimisticUpdate = (action: {type: 'update' | 'delete', payload: any}) => {
    setOptimisticTodos(action);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-grow w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search tasks (min. 3 chars)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as Status)}
            >
              <SelectTrigger className="w-full md:w-[120px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={priorityFilter}
              onValueChange={(value) => setPriorityFilter(value as Priority | 'All')}
            >
              <SelectTrigger className="w-full md:w-[120px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Priorities</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <AddTodoForm onTodoAdded={handleAddTodo} />
        </div>
        <div className="space-y-2">
          {filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} onOptimisticUpdate={handleOptimisticUpdate} />)
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              <p>No tasks found.</p>
              <p className="text-sm">Try adjusting your filters or adding a new task.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
