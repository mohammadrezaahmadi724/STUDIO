import { DashboardStats } from "@/components/admin/dashboard-stats";
import { AnalyticsChart } from "@/components/admin/analytics-chart";
import { RecentActivity } from "@/components/admin/recent-activity";
import { getAnalyticsData, getRecentActivity } from "@/lib/data";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminDashboardPage() {
  const analyticsData = getAnalyticsData();
  const recentActivity = getRecentActivity();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Admin. Here's what's happening.</p>
      </div>

      <Suspense fallback={<Skeleton className="h-24 w-full" />}>
        <DashboardStats />
      </Suspense>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
           <Suspense fallback={<Skeleton className="h-80 w-full" />}>
            <AnalyticsChart data={analyticsData} />
           </Suspense>
        </div>
        <div className="lg:col-span-3">
          <Suspense fallback={<Skeleton className="h-80 w-full" />}>
            <RecentActivity activities={recentActivity} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
