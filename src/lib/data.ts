import type { User, Todo, Priority, Role, AnalyticsData, ActivityLog } from "./types";
import { UserRole } from "./types";

// Mock Users
export let users: User[] = [
  {
    id: "user-1",
    name: "Alice Johnson",
    email: "alice@example.com",
    password: "password123",
    role: UserRole.ADMIN,
    avatarId: "avatar1",
    createdAt: new Date("2023-01-15"),
  },
  {
    id: "user-2",
    name: "Bob Williams",
    email: "bob@example.com",
    password: "password123",
    role: UserRole.USER,
    avatarId: "avatar2",
    createdAt: new Date("2023-02-20"),
  },
  {
    id: "user-3",
    name: "Charlie Davis",
    email: "charlie@example.com",
    password: "password123",
    role: UserRole.USER,
    avatarId: "avatar3",
    createdAt: new Date("2023-03-10"),
  },
  {
    id: "user-4",
    name: "Diana Miller",
    email: "diana@example.com",
    password: "password123",
    role: UserRole.USER,
    avatarId: "avatar4",
    createdAt: new Date("2023-04-05"),
  },
  {
    id: 'user-5',
    name: 'Maggie Brown',
    email: 'maggie.brown@example.com',
    password: 'password123',
    role: UserRole.SUPER_ADMIN,
    avatarId: 'avatar5',
    createdAt: new Date('2023-05-12'),
  },
];

// Mock Todos
export let todos: Todo[] = [
  {
    id: "todo-1",
    title: "Finalize Q3 report",
    completed: false,
    priority: "High",
    createdAt: new Date(),
    userId: "user-1",
  },
  {
    id: "todo-2",
    title: "Schedule team meeting",
    completed: true,
    priority: "Medium",
    createdAt: new Date(),
    userId: "user-1",
  },
  {
    id: "todo-3",
    title: "Buy groceries",
    completed: false,
    priority: "Low",
    createdAt: new Date(),
    userId: "user-2",
  },
  {
    id: "todo-4",
    title: "Develop new feature for PanelPro",
    completed: false,
    priority: "High",
    createdAt: new Date(),
    userId: "user-1",
  },
];

// Mock Roles
export const roles: Role[] = [
  {
    id: 'super_admin',
    name: 'Super Admin',
    description: 'Full access to all system features.',
    permissions: ['*'],
    isDefault: false
  },
  {
    id: 'admin',
    name: 'Admin',
    description: 'Managerial access to the system.',
    permissions: [
      'users:read', 'users:update', 'users:delete',
      'todos:read', 'todos:update', 'todos:delete',
      'analytics:read', 'system:read'
    ],
    isDefault: false
  },
  {
    id: 'user',
    name: 'User',
    description: 'Standard user of the system.',
    permissions: [
      'todos:read:own', 'todos:create', 'todos:update:own', 'todos:delete:own'
    ],
    isDefault: true
  }
];

// Mock Analytics Data
export const analyticsData: AnalyticsData[] = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return {
        date: date.toISOString().split('T')[0],
        activeUsers: Math.floor(Math.random() * 50) + 10,
        newUsers: Math.floor(Math.random() * 10) + 1,
        totalTodos: Math.floor(Math.random() * 200) + 50,
        completedTodos: Math.floor(Math.random() * 150) + 20,
        loginCount: Math.floor(Math.random() * 100) + 30
    };
}).reverse();

// Mock Activity Log
export const recentActivity: ActivityLog[] = [
    {
        id: "act-1",
        action: "completed",
        description: "completed a task 'Schedule team meeting'",
        timestamp: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
        user: users[0],
    },
    {
        id: "act-2",
        action: "user_signup",
        description: "signed up for PanelPro",
        timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        user: users[4],
    },
    {
        id: "act-3",
        action: "created",
        description: "created a new task 'Buy groceries'",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
        user: users[1],
    },
    {
        id: "act-4",
        action: "updated",
        description: "changed the role of 'Charlie Davis'",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
        user: users[0],
    }
];

export const getAnalyticsData = () => analyticsData;
export const getRecentActivity = () => recentActivity;
export const getUsers = async () => users;
export const getTodos = async () => todos;
export const getRoles = async () => roles;
