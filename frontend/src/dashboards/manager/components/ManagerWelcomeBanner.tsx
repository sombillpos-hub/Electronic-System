import { Shield, Layers } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function ManagerWelcomeBanner() {
  return (
    <Card className="border-blue-200/70 bg-gradient-to-r from-blue-50/80 to-background dark:border-blue-900/50 dark:from-blue-950/30">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            <CardTitle>Manager Control Center</CardTitle>
          </div>
          <CardDescription>
            Full oversight of Retail &amp; Wholesale operations, multi-branch inventory, finance,
            staff RBAC, and audit trails.
          </CardDescription>
        </div>
        <Badge variant="secondary" className="shrink-0">
          <Layers className="mr-1 h-3 w-3" />
          Full Permissions
        </Badge>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">
        No mock KPIs are displayed. Connect your Supabase project to load real-time branch metrics.
      </CardContent>
    </Card>
  );
}
