'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  CalendarPlus,
  Sparkles,
  Clock,
  Tag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FrequencyType,
  LawnJob,
  LotSizeId,
  RouteZone,
} from '@/types/lawn';
import {
  calculateEstimate,
  FREQUENCY_MULTIPLIER,
  LAWN_ADDONS,
  LOT_SIZES,
} from '@/lib/pricing';

interface QuoteEstimatorProps {
  onConvertToJob: (newJob: LawnJob) => void;
}

const FREQUENCIES: FrequencyType[] = ['Weekly', 'Bi-Weekly', 'One-Time'];
const ROUTE_ZONES: RouteZone[] = ['Oakridge Route', 'Northside Route'];

export default function QuoteEstimator({ onConvertToJob }: QuoteEstimatorProps) {
  const [clientName, setClientName] = useState('');
  const [address, setAddress] = useState('');
  const [routeZone, setRouteZone] = useState<RouteZone>('Oakridge Route');
  const [scheduledWindow, setScheduledWindow] = useState('02:30 PM - 03:30 PM');
  const [lotId, setLotId] = useState<LotSizeId>('medium');
  const [frequency, setFrequency] = useState<FrequencyType>('Weekly');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [gateNotes, setGateNotes] = useState('');
  const [hasDog, setHasDog] = useState(false);
  const [justConverted, setJustConverted] = useState(false);

  const estimate = calculateEstimate(lotId, selectedAddons, frequency);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConvert = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = clientName.trim() || 'Walk-In Lawn Lead';
    const cleanAddress =
      address.trim() || '410 Greenway Ave, Charlotte, NC';

    const newJob: LawnJob = {
      id: `job-${Date.now()}`,
      clientName: cleanName,
      address: cleanAddress,
      routeZone,
      scheduledWindow,
      lotSize: `${estimate.lot.label} (${estimate.lot.sqftHint})`,
      frequency,
      price: estimate.finalPrice,
      status: 'Scheduled',
      gateNotes: gateNotes.trim() || undefined,
      hasDog,
    };

    onConvertToJob(newJob);
    setJustConverted(true);
    setClientName('');
    setAddress('');
    setGateNotes('');
    setHasDog(false);

    setTimeout(() => setJustConverted(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Kolom Kiri: Form & Parameter Properti */}
      <form
        onSubmit={handleConvert}
        className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6"
      >
        {/* Data Klien & Rute */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            1. Property & Dispatch Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Client Name
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Nathan Brooks"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Service Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. 882 Meadowlark Dr"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Route Zone
              </label>
              <select
                value={routeZone}
                onChange={(e) => setRouteZone(e.target.value as RouteZone)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition"
              >
                {ROUTE_ZONES.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Arrival Window
              </label>
              <input
                type="text"
                value={scheduledWindow}
                onChange={(e) => setScheduledWindow(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Ukuran Halaman */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <label className="block text-xs font-semibold text-slate-700">
            2. Yard / Lot Size
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LOT_SIZES.map((lot) => {
              const active = lot.id === lotId;
              return (
                <motion.button
                  key={lot.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLotId(lot.id)}
                  className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                    active
                      ? 'border-emerald-600 bg-emerald-50/80 text-slate-900 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{lot.label}</span>
                    <span className="text-xs font-extrabold text-emerald-700">
                      ${lot.basePrice}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                    <span>{lot.sqftHint}</span>
                    <span>~{lot.estimatedMinutes} min</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Frekuensi */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <label className="block text-xs font-semibold text-slate-700">
            3. Service Frequency
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {FREQUENCIES.map((freq) => {
              const active = frequency === freq;
              const discountPct = Math.round(
                (1 - FREQUENCY_MULTIPLIER[freq]) * 100
              );

              return (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setFrequency(freq)}
                  className={`py-2.5 px-3 rounded-xl border text-center transition cursor-pointer ${
                    active
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-bold">{freq}</div>
                  <div
                    className={`text-[10px] mt-0.5 ${
                      active ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {discountPct > 0 ? `${discountPct}% off` : 'Standard rate'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Add-on Services */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <label className="block text-xs font-semibold text-slate-700">
            4. Optional Add-Ons
          </label>
          <div className="space-y-2">
            {LAWN_ADDONS.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/50'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddon(addon.id)}
                      className="w-4 h-4 accent-emerald-600 rounded"
                    />
                    <span className="text-sm font-medium text-slate-800">
                      {addon.label}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-700">
                    +${addon.price}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Catatan Akses & Hewan */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <label className="block text-xs font-semibold text-slate-700">
            5. Gate & Yard Notes
          </label>
          <input
            type="text"
            value={gateNotes}
            onChange={(e) => setGateNotes(e.target.value)}
            placeholder="e.g. Gate code #1920, keep back gate latched"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition"
          />
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={hasDog}
              onChange={(e) => setHasDog(e.target.checked)}
              className="w-4 h-4 accent-emerald-600 rounded"
            />
            <span>Dog / pet in yard (crew checks before opening gate)</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3.5 px-5 rounded-xl transition shadow-sm cursor-pointer"
        >
          <CalendarPlus className="w-4 h-4" />
          <span>Convert Quote to Scheduled Job</span>
        </button>
      </form>

      {/* Kolom Kanan: Ringkasan Harga Real-Time */}
      <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 shadow-lg space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Live Quote Summary
            </span>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Per-Visit Estimate
            </h3>
          </div>
          <Sparkles className="w-5 h-5 text-emerald-400" />
        </div>

        <div className="h-14 flex items-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={estimate.finalPrice}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex items-baseline gap-2"
            >
              <span className="text-5xl font-black text-emerald-400">
                ${estimate.finalPrice}
              </span>
              <span className="text-xs font-medium text-slate-400">
                / {frequency.toLowerCase()} visit
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="space-y-2.5 text-xs border-t border-slate-800 pt-4 text-slate-300">
          <div className="flex justify-between">
            <span>
              Base ({estimate.lot.label} - {estimate.lot.sqftHint})
            </span>
            <span className="font-semibold text-white">
              ${estimate.lot.basePrice}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Add-on services ({estimate.selectedAddons.length})</span>
            <span className="font-semibold text-white">
              +${estimate.addonsTotal}
            </span>
          </div>

          {estimate.discountAmount > 0 && (
            <div className="flex justify-between text-emerald-400 font-medium">
              <span className="inline-flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" /> {frequency} plan savings
              </span>
              <span>-${estimate.discountAmount}</span>
            </div>
          )}

          <div className="flex justify-between pt-2.5 border-t border-slate-800 text-sm font-bold text-white">
            <span>Estimated Per Visit</span>
            <span className="text-emerald-400">${estimate.finalPrice}</span>
          </div>
        </div>

        <div className="bg-slate-800/80 rounded-xl p-3.5 space-y-2 text-xs text-slate-300">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>Est. crew duration: ~{estimate.lot.estimatedMinutes} mins</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Includes precision mowing, line trimming, hard-edge detailing, and
            walkway blower cleanup.
          </p>
        </div>

        {justConverted && (
          <div className="flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold px-4 py-3 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Job added to schedule! Check Overview or Route Board to track it.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}