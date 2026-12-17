interface StoreSectionPageProps {
  title: string;
  description: string;
  featurePath: string;
}

export function StoreSectionPage({ title, description, featurePath }: StoreSectionPageProps) {
  return (
    <div className="rounded-xl border bg-white p-8 shadow-sm space-y-3">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-slate-600">{description}</p>
      <p className="text-xs text-slate-500">
        Feature module prepared at <code className="rounded bg-slate-100 px-1.5 py-0.5">{featurePath}</code>.
      </p>
    </div>
  );
}
