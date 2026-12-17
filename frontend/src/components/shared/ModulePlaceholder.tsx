import { Layers } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/shared/PageHeader';

interface ModulePlaceholderProps {
  title: string;
  description: string;
  modulePath: string;
  plannedCapabilities: string[];
}

export function ModulePlaceholder({
  title,
  description,
  modulePath,
  plannedCapabilities,
}: ModulePlaceholderProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={<Badge variant="outline">Architecture Ready</Badge>}
      />

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            <CardTitle>Module Scaffolding Prepared</CardTitle>
          </div>
          <CardDescription>
            Domain module directory: <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{modulePath}</code>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            This route is wired into the role-based dashboard shell. Connect Supabase credentials and
            implement queries/mutations inside the module directory to activate live production data.
          </p>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Planned Module Capabilities
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {plannedCapabilities.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
