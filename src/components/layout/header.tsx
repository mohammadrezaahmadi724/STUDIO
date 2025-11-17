import Link from "next/link";
import { UserNav } from "./user-nav";
import type { User } from "@/lib/types";
import { Button } from "../ui/button";
import { Menu } from "lucide-react";

export function Header({ user }: { user: User }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
       <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
       </Button>
      <div className="flex-1">
        <Link href="/dashboard" className="text-lg font-semibold text-primary">
          PanelPro
        </Link>
      </div>
      <UserNav user={user} />
    </header>
  );
}
