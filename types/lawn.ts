export type JobStatus = 'Scheduled' | 'En Route' | 'In Progress' | 'Completed';
export type FrequencyType = 'Weekly' | 'Bi-Weekly' | 'One-Time';
export type LotSizeId = 'small' | 'medium' | 'large' | 'estate';
export type RouteZone = 'Oakridge Route' | 'Northside Route';
export type InvoiceStatus = 'Paid' | 'Pending' | 'Overdue';

export interface LotSizeOption {
  id: LotSizeId;
  label: string;
  sqftHint: string;
  basePrice: number;
  estimatedMinutes: number;
}

export interface AddonService {
  id: string;
  label: string;
  price: number;
}

export interface LawnJob {
  id: string;
  clientName: string;
  address: string;
  routeZone: RouteZone;
  scheduledWindow: string;
  lotSize: string;
  frequency: FrequencyType;
  price: number;
  status: JobStatus;
  gateNotes?: string;
  hasDog?: boolean;
}

export interface ClientProperty {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  routeZone: RouteZone;
  lotSize: string;
  frequency: FrequencyType;
  ratePerVisit: number;
  lastServiced: string;
  gateCode: string;
  notes: string;
}

export interface InvoiceItem {
  id: string;
  invoiceNumber: string;
  clientName: string;
  serviceSummary: string;
  amount: number;
  status: InvoiceStatus;
  issuedDate: string;
}