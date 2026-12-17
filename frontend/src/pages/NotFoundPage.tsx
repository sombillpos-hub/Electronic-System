import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="text-2xl font-bold">Page Not Found</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        The route you requested does not exist in this workspace.
      </p>
      <Button asChild variant="outline">
        <Link to="/login">Go to Sign In</Link>
      </Button>
    </div>
  );
}
