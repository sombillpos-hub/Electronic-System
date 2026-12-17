import { Loader2 } from 'lucide-react';

export function LoadingScreen({ message = 'Loading workspace...' }: { message?: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background text-muted-foreground">
      <Loader2 className="h-7 w-7 animate-spin text-primary" />
      <p className="text-sm">{message}</p>
    </div>
  );
}
