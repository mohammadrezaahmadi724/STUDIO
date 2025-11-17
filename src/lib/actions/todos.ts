"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "../auth";
import { todos } from "../data";
import type { Todo } from "../types";

export async function createTodo(title: string) {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "You must be logged in to create a todo." };
  }

  const newTodo: Todo = {
    id: `todo-${Date.now()}`,
    title,
    completed: false,
    priority: "Medium",
    createdAt: new Date(),
    userId: user.id,
  };
  
  // In a real app, you would insert this into your database
  todos.unshift(newTodo);

  revalidatePath("/dashboard");
  return { success: true, todo: newTodo };
}

export async function updateTodo(updatedTodo: Todo) {
    const user = await getCurrentUser();
    if (!user) {
        return { error: "Authentication required." };
    }

    const todoIndex = todos.findIndex(t => t.id === updatedTodo.id);
    if (todoIndex === -1 || todos[todoIndex].userId !== user.id) {
        return { error: "Todo not found or permission denied." };
    }
    
    // In a real app, update DB
    todos[todoIndex] = { ...todos[todoIndex], ...updatedTodo };

    revalidatePath("/dashboard");
    return { success: true, todo: todos[todoIndex] };
}


export async function deleteTodo(todoId: string) {
    const user = await getCurrentUser();
    if (!user) {
        return { error: "Authentication required." };
    }

    const todoIndex = todos.findIndex(t => t.id === todoId);

    if (todoIndex === -1 || todos[todoIndex].userId !== user.id) {
        return { error: "Todo not found or permission denied." };
    }
    
    // In a real app, delete from DB
    todos.splice(todoIndex, 1);

    revalidatePath("/dashboard");
    return { success: true };
}
