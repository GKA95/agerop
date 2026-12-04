import { AppLink } from '@/src/context/RouterContext';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({ kicker, title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="border-b border-slate-800 bg-[#081C2C] text-white industrial-grid-dark">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {crumb.to ? (
                <AppLink to={crumb.to} className="hover:text-[#F4A900] transition-colors">
                  {crumb.label}
                </AppLink>
              ) : (
                <span className="text-slate-200">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="text-xs font-semibold tracking-wider text-[#F4A900] uppercase">
          {kicker}
        </p>
        <h1 className="mt-2 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
