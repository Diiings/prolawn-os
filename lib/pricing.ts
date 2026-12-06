import { AddonService, FrequencyType, LotSizeId, LotSizeOption } from '@/types/lawn';

export const LOT_SIZES: LotSizeOption[] = [
  {
    id: 'small',
    label: 'Small Yard',
    sqftHint: '< 5,000 sq ft',
    basePrice: 45,
    estimatedMinutes: 30,
  },
  {
    id: 'medium',
    label: 'Standard Lot',
    sqftHint: '5k - 10k sq ft',
    basePrice: 65,
    estimatedMinutes: 45,
  },
  {
    id: 'large',
    label: 'Large Lot',
    sqftHint: '1/4 - 1/2 Acre',
    basePrice: 90,
    estimatedMinutes: 70,
  },
  {
    id: 'estate',
    label: 'Estate / Acreage',
    sqftHint: '1/2+ Acre',
    basePrice: 135,
    estimatedMinutes: 110,
  },
];

export const LAWN_ADDONS: AddonService[] = [
  { id: 'trimming', label: 'Bush & Hedge Trimming', price: 35 },
  { id: 'fertilizer', label: 'Weed Control & Fertilization', price: 40 },
  { id: 'cleanup', label: 'Seasonal Leaf & Debris Cleanup', price: 50 },
];

export const FREQUENCY_MULTIPLIER: Record<FrequencyType, number> = {
  Weekly: 0.9,       // Diskon 10% untuk langganan mingguan
  'Bi-Weekly': 0.95,  // Diskon 5% untuk langganan dua mingguan
  'One-Time': 1,      // Harga penuh untuk kunjungan satuan
};

export interface EstimateBreakdown {
  lot: LotSizeOption;
  selectedAddons: AddonService[];
  addonsTotal: number;
  subtotal: number;
  discountAmount: number;
  finalPrice: number;
}

export function calculateEstimate(
  lotId: LotSizeId,
  selectedAddonIds: string[],
  frequency: FrequencyType
): EstimateBreakdown {
  const lot = LOT_SIZES.find((item) => item.id === lotId) ?? LOT_SIZES[1];
  const selectedAddons = LAWN_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id));
  const addonsTotal = selectedAddons.reduce((sum, item) => sum + item.price, 0);
  const subtotal = lot.basePrice + addonsTotal;
  const finalPrice = Math.round(subtotal * FREQUENCY_MULTIPLIER[frequency]);
  const discountAmount = Math.max(0, subtotal - finalPrice);

  return {
    lot,
    selectedAddons,
    addonsTotal,
    subtotal,
    discountAmount,
    finalPrice,
  };
}