import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Store, Building2 } from 'lucide-react';
import { isSupabaseConfigured } from '@/services/supabase/client';

export function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl border bg-white p-8 shadow-sm md:p-12">
        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Public Website Architecture Ready
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
          Hargeisa Electronics — Retail &amp; Wholesale Storefront
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Public customer-facing website connected to the same Supabase catalog for phones, laptops,
          TVs, home appliances, CCTV, solar systems, and wholesale inquiries.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Browse Catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/wholesale"
            className="inline-flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Wholesale Inquiries
          </Link>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Supabase status: {isSupabaseConfigured ? 'Connected' : 'Configure website/.env.local to load live products'}
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-6">
          <Store className="h-5 w-5 text-blue-600" />
          <h2 className="mt-3 font-semibold">Retail Online Catalog</h2>
          <p className="mt-1 text-sm text-slate-600">
            Live product availability, specs, and direct order/WhatsApp checkout.
          </p>
        </div>
        <div className="rounded-xl border bg-white p-6">
          <Building2 className="h-5 w-5 text-blue-600" />
          <h2 className="mt-3 font-semibold">Wholesale &amp; B2B Quotes</h2>
          <p className="mt-1 text-sm text-slate-600">
            Dedicated wholesale inquiry flow feeding directly into the Sales Person dashboard.
          </p>
        </div>
        <div className="rounded-xl border bg-white p-6">
          <ShieldCheck className="h-5 w-5 text-blue-600" />
          <h2 className="mt-3 font-semibold">Serial / IMEI Warranty Check</h2>
          <p className="mt-1 text-sm text-slate-600">
            Self-service warranty verification for customers using their device serial or IMEI.
          </p>
        </div>
      </section>
    </div>
  );
}
