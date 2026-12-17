import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <ShieldAlert className="h-12 w-12 text-destructive" />
      <h1 className="text-2xl font-bold">Access Denied</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        Your account role does not have permission to access this dashboard or resource.
      </p>
      <Button asChild>
        <Link to="/login">Return to Sign In</Link>
      </Button>
    </div>
  );
}
