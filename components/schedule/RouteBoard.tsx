'use client';

import { useState } from 'react';
import {
  MapPin,
  Clock,
  Dog,
  KeyRound,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import { JobStatus, LawnJob, RouteZone } from '@/types/lawn';

interface RouteBoardProps {
  jobs: LawnJob[];
  onAdvanceStatus: (jobId: string) => void;
}

type RouteFilter = 'All' | RouteZone;

const FILTERS: RouteFilter[] = ['All', 'Oakridge Route', 'Northside Route'];

const STATUS_BADGE: Record<JobStatus, string> = {
  Scheduled: 'bg-slate-100 text-slate-700 border-slate-200',
  'En Route': 'bg-sky-50 text-sky-700 border-sky-200',
  'In Progress': 'bg-amber-50 text-amber-800 border-amber-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default function RouteBoard({ jobs, onAdvanceStatus }: RouteBoardProps) {
  const [selectedFilter, setSelectedFilter] = useState<RouteFilter>('All');

  const filteredJobs =
    selectedFilter === 'All'
      ? jobs
      : jobs.filter((job) => job.routeZone === selectedFilter);

  const completedCount = filteredJobs.filter(
    (job) => job.status === 'Completed'
  ).length;

  return (
    <div className="space-y-5">
      {/* Bar Filter Zona & Ringkasan Rute */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>
            {completedCount} of {filteredJobs.length} stops completed in view
          </span>
        </div>
      </div>

      {/* Daftar Kartu Stop Lapangan */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-8 text-center text-sm text-slate-500">
          No scheduled stops for this route filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredJobs.map((job, index) => (
            <div
              key={job.id}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                {/* Header Stop & Status */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold flex items-center justify-center">
                      #{index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {job.clientName}
                      </h3>
                      <span className="text-[11px] font-semibold text-emerald-700">
                        {job.routeZone}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAdvanceStatus(job.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition cursor-pointer ${STATUS_BADGE[job.status]}`}
                  >
                    <span>{job.status}</span>
                    <RefreshCw className="w-3 h-3 opacity-75" />
                  </button>
                </div>

                {/* Alamat & Jam */}
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                    <span>{job.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-medium text-slate-700">
                      {job.scheduledWindow}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span>{job.frequency}</span>
                  </div>
                </div>

                {/* Alert Hewan & Akses Gerbang */}
                {(job.hasDog || job.gateNotes) && (
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    {job.hasDog && (
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200/70 px-3 py-1.5 rounded-xl">
                        <Dog className="w-3.5 h-3.5 shrink-0" />
                        <span>Pet alert: Confirm yard is clear before entry</span>
                      </div>
                    )}
                    {job.gateNotes && (
                      <div className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-200/70 px-3 py-1.5 rounded-xl">
                        <KeyRound className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span>{job.gateNotes}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer Info Halaman & Tarif */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">{job.lotSize}</span>
                <span className="text-sm font-extrabold text-slate-900">
                  ${job.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}