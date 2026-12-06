import { DollarSign, ClipboardCheck, Route, FileText } from 'lucide-react';
import { InvoiceItem, LawnJob } from '@/types/lawn';

interface KpiGridProps {
  jobs: LawnJob[];
  invoices: InvoiceItem[];
}

export default function KpiGrid({ jobs, invoices }: KpiGridProps) {
  const completedJobs = jobs.filter((job) => job.status === 'Completed');
  const todayProjectedRevenue = jobs.reduce((sum, job) => sum + job.price, 0);
  const completedRevenue = completedJobs.reduce((sum, job) => sum + job.price, 0);
  const openInvoicesTotal = invoices
    .filter((inv) => inv.status !== 'Paid')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const cards = [
    {
      label: 'Today Scheduled Revenue',
      value: `$${todayProjectedRevenue}`,
      hint: `$${completedRevenue} earned from ${completedJobs.length} completed stops`,
      icon: DollarSign,
      accent: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: 'Active Stops Today',
      value: `${completedJobs.length} / ${jobs.length}`,
      hint: `${jobs.length - completedJobs.length} stops remaining on route`,
      icon: ClipboardCheck,
      accent: 'text-sky-600 bg-sky-50',
    },
    {
      label: 'Route Zones Active',
      value: '2 Zones',
      hint: 'Oakridge Route & Northside Route',
      icon: Route,
      accent: 'text-indigo-600 bg-indigo-50',
    },
    {
      label: 'Unpaid Invoices',
      value: `$${openInvoicesTotal}`,
      hint: `${invoices.filter((inv) => inv.status !== 'Paid').length} invoices awaiting payment`,
      icon: FileText,
      accent: 'text-amber-600 bg-amber-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {card.label}
              </span>
              <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.accent}`}>
                <Icon className="w-4 h-4" />
              </span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900">{card.value}</div>
            <p className="text-xs text-slate-500 mt-1">{card.hint}</p>
          </div>
        );
      })}
    </div>
  );
}