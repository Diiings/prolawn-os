'use client';

import {
  LayoutDashboard,
  MapPin,
  Calculator,
  Users,
  Receipt,
  Sprout,
} from 'lucide-react';

export type NavTab = 'overview' | 'schedule' | 'estimator' | 'clients' | 'invoices';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  pendingInvoicesCount: number;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'schedule', label: 'Route & Schedule', icon: MapPin },
  { id: 'estimator', label: 'Quote Estimator', icon: Calculator },
  { id: 'clients', label: 'Clients & Lots', icon: Users },
  { id: 'invoices', label: 'Invoices', icon: Receipt },
];

export default function Sidebar({
  activeTab,
  onSelectTab,
  pendingInvoicesCount,
}: SidebarProps) {
  return (
    <aside className="w-full md:w-64 shrink-0 bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm h-fit">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-2 py-2 mb-4 border-b border-slate-100 pb-4">
        <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
          <Sprout className="w-5 h-5" />
        </div>
        <div>
          <div className="font-extrabold text-base tracking-tight text-slate-900 leading-none">
            PRO<span className="text-emerald-600">LAWN</span> OS
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Field Ops & Dispatch</p>
        </div>
      </div>

      {/* Menu Links */}
      <nav className="space-y-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                isActive
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                />
                {item.label}
              </span>

              {item.id === 'invoices' && pendingInvoicesCount > 0 && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  {pendingInvoicesCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}