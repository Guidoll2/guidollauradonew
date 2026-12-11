"use client";

import { createContext, useContext, useSyncExternalStore, ReactNode } from 'react';
import euPricing from '@/public/locales/pricing-eu.json';
import usPricing from '@/public/locales/pricing-us.json';
import arPricing from '@/public/locales/pricing-ar.json';

export type Region = 'AR' | 'US' | 'EU';

interface PricingData {
  region: string;
  currency: string;
  currencySymbol: string;
  prices: {
    express: string;
    landing: string;
    professional: string;
    custom: string;
  };
  priceLabels: {
    express: string;
    landing: string;
    professional: string;
    custom: string;
  };
}

interface RegionContextType {
  region: Region;
  setRegion: (region: Region) => void;
  pricing: PricingData | null;
  isLoading: boolean;
}

const RegionContext = createContext<RegionContextType | undefined>(undefined);

const regionNames: Record<Region, string> = {
  AR: '🇦🇷 Argentina',
  US: '🌎 América',
  EU: '🇪🇺 Europa',
};

export { regionNames };

const regionalPricing: Record<Region, PricingData> = { EU: euPricing, US: usPricing, AR: arPricing };

const detectRegionFromBrowser = (): Region => {
  if (typeof window === 'undefined') return 'EU';
  
  const savedRegion = localStorage.getItem('userRegion') as Region | null;
  if (savedRegion && ['AR', 'US', 'EU'].includes(savedRegion)) {
    return savedRegion;
  }
  
  // Intentar detectar desde la zona horaria
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
  if (timezone.includes('Buenos_Aires') || timezone.includes('Argentina')) {
    return 'AR';
  } else if (timezone.includes('America/') && !timezone.includes('Argentina')) {
    return 'US';
  }
  
  return 'EU';
};

function subscribeToRegion(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('pricing-region-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('pricing-region-change', callback);
  };
}

function getServerRegion(): Region {
  return 'EU';
}

function setRegion(region: Region) {
  localStorage.setItem('userRegion', region);
  window.dispatchEvent(new Event('pricing-region-change'));
}

export function RegionProvider({ children }: { children: ReactNode }) {
  const region = useSyncExternalStore(subscribeToRegion, detectRegionFromBrowser, getServerRegion);

  return (
    <RegionContext.Provider value={{ region, setRegion, pricing: regionalPricing[region], isLoading: false }}>
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  const context = useContext(RegionContext);
  if (context === undefined) {
    throw new Error('useRegion must be used within a RegionProvider');
  }
  return context;
}
