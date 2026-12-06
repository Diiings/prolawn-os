'use client';

import { Dog, KeyRound, RefreshCw } from 'lucide-react';
import { JobStatus, LawnJob } from '@/types/lawn';

interface TodayJobsTableProps {
  jobs: LawnJob[];
  onAdvanceStatus: (jobId: string) => void;
}

const STATUS_STYLES: Record<JobStatus, string> = {
  Scheduled: 'bg-slate-100 text-slate-700 border-slate-200',
  'En Route': 'bg-sky-50 text-sky-700 border-sky-200',
  'In Progress': 'bg-amber-50 text-amber-800 border-amber-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default function TodayJobsTable({ jobs, onAdvanceStatus }: TodayJobsTableProps) {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Today&apos;s Dispatch Stops</h2>
          <p className="text-xs text-slate-500">
            Click a status pill to cycle crew progress. Completing a job generates a draft invoice.
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full w-fit">
          {jobs.length} Total Jobs
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <th className="py-3 pr-4">Client & Address</th>
              <th className="py-3 px-4">Window & Zone</th>
              <th className="py-3 px-4">Lot & Plan</th>
              <th className="py-3 px-4">Rate</th>
              <th className="py-3 pl-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-slate-50/70 transition">
                <td className="py-3.5 pr-4 align-top">
                  <div className="font-semibold text-slate-900">{job.clientName}</div>
                  <div className="text-xs text-slate-500">{job.address}</div>
                  {(job.gateNotes || job.hasDog) && (
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      {job.hasDog && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md">
                          <Dog className="w-3 h-3" /> Pet on site
                        </span>
                      )}
                      {job.gateNotes && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                          <KeyRound className="w-3 h-3" /> {job.gateNotes}
                        </span>
                      )}
                    </div>
                  )}
                </td>

                <td className="py-3.5 px-4 align-top whitespace-nowrap">
                  <div className="text-xs font-semibold text-slate-800">{job.scheduledWindow}</div>
                  <div className="text-xs text-emerald-700 font-medium mt-0.5">{job.routeZone}</div>
                </td>

                <td className="py-3.5 px-4 align-top whitespace-nowrap">
                  <div className="text-xs font-medium text-slate-700">{job.lotSize}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{job.frequency}</div>
                </td>

                <td className="py-3.5 px-4 align-top whitespace-nowrap font-bold text-slate-900">
                  ${job.price}
                </td>

                <td className="py-3.5 pl-4 align-top text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onAdvanceStatus(job.id)}
                    title="Click to update job status"
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition cursor-pointer ${STATUS_STYLES[job.status]}`}
                  >
                    <span>{job.status}</span>
                    <RefreshCw className="w-3 h-3 opacity-70" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}