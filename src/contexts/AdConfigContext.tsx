import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import mobileAds, {
  AdsConsent,
  AdsConsentStatus,
  TestIds,
  InterstitialAd,
  AdEventType,
} from 'react-native-google-mobile-ads';

const IS_DEV = __DEV__;
const ACTIONS_BETWEEN_ADS = 3;

interface AdProviderConfig {
  app_id: string;
  interstitial_id: string;
  native_id: string;
  banner_id: string;
}

interface AdConfig {
  ads: {
    provider: 'ADMOB' | 'META';
    enabled: boolean;
  };
  admob: AdProviderConfig;
  meta: AdProviderConfig;
}

const DEFAULT_CONFIG: AdConfig = {
  ads: { provider: 'ADMOB', enabled: true },
  admob: {
    app_id: '',
    interstitial_id: TestIds.INTERSTITIAL,
    native_id: TestIds.NATIVE,
    banner_id: TestIds.ADAPTIVE_BANNER,
  },
  meta: {
    app_id: '',
    interstitial_id: TestIds.INTERSTITIAL,
    native_id: TestIds.NATIVE,
    banner_id: TestIds.ADAPTIVE_BANNER,
  },
};

const CACHE_KEY = 'dailywisdom_remote_ad_config';
// Using the provided Github URL as an example fallback, though you may want to change this URL to point to Daily Wisdom's config later
const CONFIG_URL = 'https://raw.githubusercontent.com/ouchaour/Wolt/refs/heads/main/ads.json';

interface AdConfigContextValue {
  config: AdConfig;
  loading: boolean;
  resetConsent: () => Promise<void>;
  incrementActionCount: () => void;
}

const AdConfigContext = createContext<AdConfigContextValue>({
  config: DEFAULT_CONFIG,
  loading: true,
  resetConsent: async () => {},
  incrementActionCount: () => {},
});

export function AdProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<AdConfig>(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);
  const actionCountRef = useRef(0);
  const interstitialRef = useRef<InterstitialAd | null>(null);

  const handleConsent = async () => {
    try {
      const consentInfo = await AdsConsent.requestInfoUpdate();
      if (
        consentInfo.isConsentFormAvailable &&
        consentInfo.status === AdsConsentStatus.REQUIRED
      ) {
        await AdsConsent.showForm();
      }
    } catch (e) {
      console.warn('Consent error:', e);
    }
  };

  const resetConsent = async () => {
    await AdsConsent.reset();
    await handleConsent();
    Alert.alert('Privacy Settings', 'Your ad consent preferences have been updated.');
  };

  const loadInterstitial = useCallback((cfg: AdConfig) => {
    const unitId = IS_DEV
      ? TestIds.INTERSTITIAL
      : cfg.ads.provider === 'ADMOB'
      ? cfg.admob.interstitial_id
      : cfg.meta.interstitial_id;

    // Create instance inside the function after MobileAds is initialized
    const ad = InterstitialAd.createForAdRequest(unitId, {
      requestNonPersonalizedAdsOnly: false, // Updated based on consent
    });

    const unsubLoaded = ad.addAdEventListener(AdEventType.LOADED, () => {
      interstitialRef.current = ad;
    });

    const unsubClosed = ad.addAdEventListener(AdEventType.CLOSED, () => {
      interstitialRef.current = null;
      loadInterstitial(cfg); // pre-load the next one
    });

    const unsubError = ad.addAdEventListener(AdEventType.ERROR, (error) => {
      console.warn('Interstitial load error:', error);
    });

    ad.load();

    return () => {
      unsubLoaded();
      unsubClosed();
      unsubError();
    };
  }, []);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    const init = async () => {
      try {
        await handleConsent();
        await mobileAds().initialize();

        // Serve cached config immediately so ads render fast
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        let resolved: AdConfig = DEFAULT_CONFIG;
        if (cached) {
          try {
            resolved = JSON.parse(cached);
            setConfig(resolved);
          } catch {}
        }

        // Fetch fresh remote config if possible
        try {
          const response = await fetch(CONFIG_URL);
          if (response.ok) {
            const remote: AdConfig = await response.json();
            await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(remote));
            resolved = remote;
            setConfig(remote);
          }
        } catch (e) {
          console.warn('Could not fetch remote ads config, using defaults/cache');
        }

        // Pre-load interstitial with final config
        if (resolved.ads.enabled) {
          cleanup = loadInterstitial(resolved);
        }
      } catch (error) {
        console.warn('Ad config init error:', error);
      } finally {
        setLoading(false);
      }
    };

    init();
    return () => cleanup?.();
  }, [loadInterstitial]);

  const incrementActionCount = useCallback(() => {
    actionCountRef.current += 1;
    if (actionCountRef.current >= ACTIONS_BETWEEN_ADS) {
      actionCountRef.current = 0; // reset
      if (interstitialRef.current && interstitialRef.current.loaded) {
        interstitialRef.current.show();
      }
    }
  }, []);

  return (
    <AdConfigContext.Provider
      value={{ config, loading, resetConsent, incrementActionCount }}
    >
      {children}
    </AdConfigContext.Provider>
  );
}

export function useAdConfig() {
  return useContext(AdConfigContext);
}
