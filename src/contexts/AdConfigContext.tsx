import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import mobileAds, { InterstitialAd, AdEventType, TestIds, MaxAdContentRating } from 'react-native-google-mobile-ads';
import { Platform } from 'react-native';

const interstitialId = __DEV__ ? TestIds.INTERSTITIAL : Platform.OS === 'ios' ? 'ca-app-pub-xxxxxxxxxxx/xxxxxxxx' : 'ca-app-pub-xxxxxxxxxxx/xxxxxxxx'; // TODO Replace

const interstitial = InterstitialAd.createForAdRequest(interstitialId, {
  requestNonPersonalizedAdsOnly: true,
});

interface AdConfigContextType {
  incrementActionCount: () => void;
  resetConsent: () => void;
}

const AdConfigContext = createContext<AdConfigContextType>({
  incrementActionCount: () => {},
  resetConsent: () => {},
});

export const useAdConfig = () => useContext(AdConfigContext);

export const AdProvider = ({ children }: { children: ReactNode }) => {
  const [loaded, setLoaded] = useState(false);
  const [actionCount, setActionCount] = useState(0);
  const ACTIONS_BEFORE_AD = 3;

  useEffect(() => {
    mobileAds()
      .setRequestConfiguration({
        maxAdContentRating: MaxAdContentRating.G,
        tagForChildDirectedTreatment: true,
        tagForUnderAgeOfConsent: true,
      })
      .then(() => {
        mobileAds().initialize();
      });

    const unsubscribeLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
      setLoaded(true);
    });

    const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      setLoaded(false);
      interstitial.load(); // Load the next one
    });

    interstitial.load();

    return () => {
      unsubscribeLoaded();
      unsubscribeClosed();
    };
  }, []);

  const incrementActionCount = () => {
    setActionCount((prev) => {
      const nextCount = prev + 1;
      if (nextCount >= ACTIONS_BEFORE_AD) {
        if (loaded) {
          interstitial.show();
          return 0; // Reset after show
        }
      }
      return nextCount;
    });
  };

  const resetConsent = () => {
    // Implement GDPR consent reset if UMP is added later
  };

  return (
    <AdConfigContext.Provider value={{ incrementActionCount, resetConsent }}>
      {children}
    </AdConfigContext.Provider>
  );
};
