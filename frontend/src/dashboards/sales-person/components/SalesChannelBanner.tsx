import { Briefcase } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function SalesChannelBanner() {
  return (
    <Card className="border-violet-200/70 bg-gradient-to-r from-violet-50/80 to-background dark:border-violet-900/50 dark:from-violet-950/30">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-violet-600" />
            <CardTitle>Sales &amp; Wholesale Account Workspace</CardTitle>
          </div>
          <CardDescription>
            Browse live electronics stock, manage retail and wholesale clients, prepare quotations,
            submit wholesale orders, and track personal sales.
          </CardDescription>
        </div>
        <Badge variant="secondary">Sales Role</Badge>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">
        Personal sales and quotations are scoped via PostgreSQL Row Level Security to your user ID.
      </CardContent>
    </Card>
  );
}
