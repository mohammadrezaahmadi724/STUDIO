import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { placeholderImages } from "@/lib/placeholder-images.json";
import type { ActivityLog } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

function getActivityIcon(action: ActivityLog['action']) {
    switch (action) {
        case 'created': return '➕';
        case 'updated': return '✏️';
        case 'completed': return '✅';
        case 'commented': return '💬';
        case 'user_signup': return '🎉';
        default: return '⚙️';
    }
}

export function RecentActivity({ activities }: { activities: ActivityLog[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-4">
            <Avatar className="h-9 w-9">
              <AvatarImage src={placeholderImages.find(p => p.id === activity.user.avatarId)?.imageUrl} alt="Avatar" />
              <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">
                {activity.user.name}{' '}
                <span className="text-muted-foreground font-normal">{activity.description}</span>
              </p>
              <p className="text-sm text-muted-foreground">
                {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
              </p>
            </div>
            <div className="ml-auto text-lg">{getActivityIcon(activity.action)}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
