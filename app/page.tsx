'use client';

import { useRef, useState } from 'react';
import Sidebar, { NavTab } from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';
import KpiGrid from '@/components/dashboard/KpiGrid';
import TodayJobsTable from '@/components/dashboard/TodayJobTable';
import RouteBoard from '@/components/schedule/RouteBoard';
import QuoteEstimator from '@/components/estimator/QuoteEstimator';
import ClientsDirectory from '@/components/clients/ClientsDirectory';
import InvoicesList from '@/components/billing/InvoiceList';
import {
  INITIAL_CLIENTS,
  INITIAL_INVOICES,
  INITIAL_JOBS,
} from '@/data/mockLawnData';
import { InvoiceItem, JobStatus, LawnJob } from '@/types/lawn';

const STATUS_ORDER: JobStatus[] = [
  'Scheduled',
  'En Route',
  'In Progress',
  'Completed',
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [jobs, setJobs] = useState<LawnJob[]>(INITIAL_JOBS);
  const [clients] = useState(INITIAL_CLIENTS);
  const [invoices, setInvoices] = useState<InvoiceItem[]>(INITIAL_INVOICES);
  const generatedInvoiceJobIds = useRef<Set<string>>(new Set());

  const createDraftInvoiceForJob = (job: LawnJob) => {
    if (generatedInvoiceJobIds.current.has(job.id)) return;
    generatedInvoiceJobIds.current.add(job.id);

    const newInvoice: InvoiceItem = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-${Math.floor(2100 + Math.random() * 899)}`,
      clientName: job.clientName,
      serviceSummary: `${job.frequency} Lawn Service - ${job.lotSize}`,
      amount: job.price,
      status: 'Pending',
      issuedDate: 'Today',
    };

    setInvoices((prev) => [newInvoice, ...prev]);
  };

  const handleAdvanceStatus = (jobId: string) => {
    setJobs((prevJobs) =>
      prevJobs.map((job) => {
        if (job.id !== jobId) return job;

        const currentIndex = STATUS_ORDER.indexOf(job.status);
        const nextStatus =
          STATUS_ORDER[(currentIndex + 1) % STATUS_ORDER.length];

        if (nextStatus === 'Completed') {
          createDraftInvoiceForJob(job);
        }

        return { ...job, status: nextStatus };
      })
    );
  };

  const handleConvertToJob = (newJob: LawnJob) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const handleMarkPaid = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === invoiceId ? { ...inv, status: 'Paid' } : inv))
    );
  };

  const pendingInvoicesCount = invoices.filter(
    (inv) => inv.status !== 'Paid'
  ).length;

  return (
    <div className="min-h-screen bg-slate-50/90 text-slate-900 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 items-start">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          pendingInvoicesCount={pendingInvoicesCount}
        />

        <main className="flex-1 w-full space-y-6">
          <Topbar
            activeTab={activeTab}
            onNewQuote={() => setActiveTab('estimator')}
          />

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <KpiGrid jobs={jobs} invoices={invoices} />
              <TodayJobsTable
                jobs={jobs}
                onAdvanceStatus={handleAdvanceStatus}
              />
            </div>
          )}

          {activeTab === 'schedule' && (
            <RouteBoard
              jobs={jobs}
              onAdvanceStatus={handleAdvanceStatus}
            />
          )}

          {activeTab === 'estimator' && (
            <QuoteEstimator onConvertToJob={handleConvertToJob} />
          )}

          {activeTab === 'clients' && <ClientsDirectory clients={clients} />}

          {activeTab === 'invoices' && (
            <InvoicesList invoices={invoices} onMarkPaid={handleMarkPaid} />
          )}
        </main>
      </div>
    </div>
  );
}