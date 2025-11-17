import TodoList from "@/components/dashboard/todo-list";
import { getTodos } from "@/lib/data";

export default async function DashboardPage() {
  const todos = await getTodos();

  return (
    <div className="container mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-6">My Tasks</h1>
        <TodoList initialTodos={todos} />
    </div>
  );
}
