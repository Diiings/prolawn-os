'use client';

import { Plus, Calendar } from 'lucide-react';
import { NavTab } from './Sidebar';

interface TopbarProps {
  activeTab: NavTab;
  onNewQuote: () => void;
}

const TAB_TITLES: Record<NavTab, { title: string; subtitle: string }> = {
  overview: {
    title: 'Daily Operations Overview',
    subtitle: 'Track active mowing stops, crew progress, and daily revenue.',
  },
  schedule: {
    title: 'Route & Schedule Board',
    subtitle: 'Organize stops by neighborhood zone, gate access, and pet alerts.',
  },
  estimator: {
    title: 'Instant Quote & Property Estimator',
    subtitle: 'Calculate upfront yard pricing and convert quotes into scheduled jobs.',
  },
  clients: {
    title: 'Clients & Properties',
    subtitle: 'Manage recurring mowing plans, lot sizes, and access notes.',
  },
  invoices: {
    title: 'Invoices & Payments',
    subtitle: 'Review completed job billing, pending balances, and paid receipts.',
  },
};

export default function Topbar({ activeTab, onNewQuote }: TopbarProps) {
  const current = TAB_TITLES[activeTab];

  return (
    <header className="bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full mb-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>Active Field Dispatch</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          {current.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{current.subtitle}</p>
      </div>

      <button
        type="button"
        onClick={onNewQuote}
        className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition shadow-sm shrink-0"
      >
        <Plus className="w-4 h-4" />
        <span>New Quote</span>
      </button>
    </header>
  );
}