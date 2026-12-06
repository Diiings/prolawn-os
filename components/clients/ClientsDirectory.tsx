'use client';

import { useState } from 'react';
import {
  Search,
  Phone,
  MapPin,
  KeyRound,
  MessageSquare,
  Check,
} from 'lucide-react';
import { ClientProperty } from '@/types/lawn';

interface ClientsDirectoryProps {
  clients: ClientProperty[];
}

export default function ClientsDirectory({ clients }: ClientsDirectoryProps) {
  const [query, setQuery] = useState('');
  const [remindedId, setRemindedId] = useState<string | null>(null);

  const filteredClients = clients.filter((client) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      client.name.toLowerCase().includes(q) ||
      client.address.toLowerCase().includes(q) ||
      client.routeZone.toLowerCase().includes(q)
    );
  });

  const handleSendReminder = (clientId: string) => {
    setRemindedId(clientId);
    setTimeout(() => {
      setRemindedId((current) => (current === clientId ? null : current));
    }, 2200);
  };

  return (
    <div className="space-y-5">
      {/* Kolom Pencarian */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search client name, street address, or route..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition"
          />
        </div>
        <span className="text-xs font-semibold text-slate-600">
          Showing {filteredClients.length} of {clients.length} properties
        </span>
      </div>

      {/* Daftar Klien */}
      {filteredClients.length === 0 ? (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center text-sm text-slate-500">
          No matching client property found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredClients.map((client) => {
            const isReminded = remindedId === client.id;

            return (
              <div
                key={client.id}
                className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {client.name}
                      </h3>
                      <span className="inline-block text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full mt-1">
                        {client.frequency} • {client.routeZone}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-extrabold text-slate-900">
                        ${client.ratePerVisit}
                      </div>
                      <div className="text-[11px] text-slate-400">per visit</div>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                      <span>{client.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{client.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <KeyRound className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Gate: {client.gateCode}</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 text-xs text-slate-600">
                    <div className="font-semibold text-slate-700 mb-0.5">
                      {client.lotSize}
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {client.notes}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400">
                    Last: {client.lastServiced}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSendReminder(client.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition cursor-pointer ${
                      isReminded
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {isReminded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>SMS Sent</span>
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Send Reminder</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}