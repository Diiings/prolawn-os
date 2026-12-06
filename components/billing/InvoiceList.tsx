'use client';

import { CheckCircle2, Receipt } from 'lucide-react';
import { InvoiceItem, InvoiceStatus } from '@/types/lawn';

interface InvoicesListProps {
  invoices: InvoiceItem[];
  onMarkPaid: (invoiceId: string) => void;
}

const INVOICE_BADGE: Record<InvoiceStatus, string> = {
  Paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Overdue: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function InvoicesList({
  invoices,
  onMarkPaid,
}: InvoicesListProps) {
  const totalPaid = invoices
    .filter((item) => item.status === 'Paid')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalPending = invoices
    .filter((item) => item.status !== 'Paid')
    .reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-5">
      {/* Ringkasan Tagihan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Collected (Paid)
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">
            ${totalPaid}
          </div>
        </div>
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Open Balance (Pending & Overdue)
          </div>
          <div className="text-2xl font-extrabold text-amber-700 mt-1">
            ${totalPending}
          </div>
        </div>
      </div>

      {/* Tabel Invoice */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">
              Service Invoices
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {invoices.length} invoices
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 pr-4">Invoice #</th>
                <th className="py-3 px-4">Client & Service</th>
                <th className="py-3 px-4">Issued</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 pl-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-3.5 pr-4 font-bold text-slate-800 whitespace-nowrap">
                    {inv.invoiceNumber}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-900">
                      {inv.clientName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {inv.serviceSummary}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                    {inv.issuedDate}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-slate-900 whitespace-nowrap">
                    ${inv.amount}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-xl border ${INVOICE_BADGE[inv.status]}`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                    {inv.status !== 'Paid' ? (
                      <button
                        type="button"
                        onClick={() => onMarkPaid(inv.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl transition cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark as Paid</span>
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-slate-400">
                        Settled
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}