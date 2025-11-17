export type Priority = "High" | "Medium" | "Low";
export type Status = "All" | "Active" | "Completed";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
  userId: string;
  description?: string;
}

export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  USER = 'user',
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Should not be sent to client
  role: UserRole;
  avatarId: string;
  createdAt: Date;
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'users' | 'todos' | 'system' | 'analytics';
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  isDefault: boolean;
}

export interface AnalyticsData {
  date: string;
  activeUsers: number;
  newUsers: number;
  totalTodos: number;
  completedTodos: number;
  loginCount: number;
}

export interface ActivityLog {
    id: string;
    user: Pick<User, 'name' | 'avatarId'>;
    action: 'created' | 'updated' | 'completed' | 'commented' | 'user_signup';
    description: string;
    timestamp: Date;
}
