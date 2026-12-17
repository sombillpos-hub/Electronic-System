import { RouterProvider } from 'react-router-dom';
import { WebsiteProviders } from '@/app/providers';
import { router } from '@/app/router';

export function App() {
  return (
    <WebsiteProviders>
      <RouterProvider router={router} />
    </WebsiteProviders>
  );
}
