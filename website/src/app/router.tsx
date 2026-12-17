import { createBrowserRouter } from 'react-router-dom';
import { WebsiteLayout } from '@/components/layout/WebsiteLayout';
import { HomePage } from '@/pages/HomePage';
import { StoreSectionPage } from '@/pages/StoreSectionPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <WebsiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'shop', element: <StoreSectionPage title="Shop All Electronics" description="Live retail product catalog powered by Supabase." featurePath="website/src/features/catalog" /> },
      { path: 'categories', element: <StoreSectionPage title="Categories" description="Browse phones, laptops, TVs, solar systems, CCTV, and appliances." featurePath="website/src/features/catalog" /> },
      { path: 'wholesale', element: <StoreSectionPage title="Wholesale & Bulk Orders" description="Submit B2B quotation requests for Hargeisa & Somaliland retailers." featurePath="website/src/features/wholesale-inquiry" /> },
      { path: 'warranty-check', element: <StoreSectionPage title="Warranty Verification" description="Check active warranty coverage using your product Serial Number or IMEI." featurePath="website/src/features/warranty-lookup" /> },
      { path: 'cart', element: <StoreSectionPage title="Shopping Cart" description="Review selected items and proceed to order or WhatsApp checkout." featurePath="website/src/features/cart" /> },
      { path: 'about', element: <StoreSectionPage title="About Hargeisa Electronics" description="Store profile, branches, and customer commitments." featurePath="website/src/pages" /> },
      { path: 'contact', element: <StoreSectionPage title="Contact Us" description="Hargeisa showroom location, phone, WhatsApp, and business hours." featurePath="website/src/pages" /> },
    ],
  },
]);
