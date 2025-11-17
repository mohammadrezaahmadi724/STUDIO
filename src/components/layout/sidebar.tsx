"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { User } from "@/lib/types";
import { UserRole } from "@/lib/types";
import { LayoutDashboard, ListTodo, Users, Shield, Settings } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { href: "/dashboard", label: "My Tasks", icon: ListTodo, adminOnly: false },
  { href: "/admin/dashboard", label: "Admin Dashboard", icon: LayoutDashboard, adminOnly: true },
  { href: "/admin/users", label: "Users", icon: Users, adminOnly: true },
  { href: "/admin/roles", label: "Roles", icon: Shield, adminOnly: true },
];

export function Sidebar({ user }: { user: User }) {
  const pathname = usePathname();

  const isAdmin = user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN;

  return (
    <aside className="hidden md:block w-64 border-r bg-card">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-primary">
            <ListTodo className="h-6 w-6" />
            <span>PanelPro</span>
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-4 text-sm font-medium">
            {navItems.map((item) => {
                if (item.adminOnly && !isAdmin) return null;
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                return (
                    <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted",
                        isActive && "bg-muted text-primary"
                    )}
                    >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                    </Link>
                );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
}
