import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import {
  BannerAd,
  BannerAdSize,
  TestIds,
  NativeAdView,
  NativeAsset,
  NativeMediaView,
  NativeAd,
  NativeAssetType,
} from 'react-native-google-mobile-ads';
import { Ionicons } from '@expo/vector-icons';
import { useAdConfig } from '../contexts/AdConfigContext';

// We rely on standard props or theme contexts typically passed down.
// Since Daily Wisdom uses a theme context internally, we'll try to fetch it if available, or fallback
// Actually, Daily Wisdom passes colors down as props in most screens, but let's just make it visually pleasing natively.

const IS_DEV = __DEV__;

// ─── Banner Ad ───────────────────────────────────────────────────────────────
export function AdBanner({ containerStyle }: { containerStyle?: any }) {
  const { config } = useAdConfig();
  const [adFailed, setAdFailed] = useState(false);

  if (!config?.ads?.enabled || adFailed) return null;

  const bannerUnitId = IS_DEV
    ? TestIds.ADAPTIVE_BANNER
    : config.ads.provider === 'ADMOB'
      ? config.admob.banner_id
      : config.meta.banner_id;

  return (
    <View style={[{ alignItems: 'center', paddingVertical: 4, width: '100%' }, containerStyle]}>
      <BannerAd
        unitId={bannerUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: false }}
        onAdFailedToLoad={(error) => {
          console.warn('Banner ad failed:', error);
          setAdFailed(true);
        }}
      />
    </View>
  );
}

// ─── Native Ad Card ──────────────────────────────────────────────────────────
export const NativeAdCard = ({ colors, isDark }: { colors?: any; isDark?: boolean }) => {
  const [nativeAd, setNativeAd] = useState<NativeAd | null>(null);
  const [loading, setLoading] = useState(true);
  const { config } = useAdConfig();

  // Safely fallback standard colors if not passed
  const c = colors || {
    surface: '#FFFFFF',
    border: '#E2E8F0',
    primary: '#6366f1',
    text: '#1E293B',
    textSecondary: '#64748B'
  };

  const isD = isDark || false;
  const styles = React.useMemo(() => createStyles({ colors: c, isDark: isD }), [c, isD]);

  useEffect(() => {
    let isMounted = true;

    const loadAd = async () => {
      try {
        const unitId = IS_DEV
          ? TestIds.NATIVE
          : config.ads.provider === 'ADMOB'
            ? config.admob.native_id
            : config.meta.native_id;

        const ad = await NativeAd.createForAdRequest(unitId, {
          requestNonPersonalizedAdsOnly: false,
        });

        if (isMounted) {
          setNativeAd(ad);
          setLoading(false);
        }
      } catch (error) {
        console.warn('Native ad error:', error);
        if (isMounted) setLoading(false);
      }
    };

    if (config?.ads?.enabled) {
      loadAd();
    } else {
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [config]);

  if (!config?.ads?.enabled) return null;

  if (loading) {
    return (
      <View style={[styles.container, styles.loaderContainer]}>
        <ActivityIndicator size="small" color={c.primary} />
        <Text style={styles.loadingText}>Loading ad...</Text>
      </View>
    );
  }

  if (!nativeAd) return null;

  return (
    <View style={styles.container}>
      <NativeAdView nativeAd={nativeAd} style={styles.adView}>
        {/* Ad Badge — Required by AdMob policy */}
        <View style={styles.badgeContainer}>
          <Ionicons name="megaphone" size={10} color="#000" />
          <Text style={styles.adBadgeText}>Ad</Text>
        </View>

        {/* Header: icon + headline + advertiser + star rating */}
        <View style={styles.header}>
          {nativeAd.icon && (
            <NativeAsset assetType={NativeAssetType.ICON}>
              <Image
                source={{ uri: nativeAd.icon.url }}
                style={styles.icon}
                resizeMode="cover"
              />
            </NativeAsset>
          )}

          <View style={styles.textContainer}>
            {nativeAd.headline && (
              <NativeAsset assetType={NativeAssetType.HEADLINE}>
                <Text numberOfLines={2} style={styles.headline}>
                  {nativeAd.headline}
                </Text>
              </NativeAsset>
            )}

            {nativeAd.advertiser && (
              <NativeAsset assetType={NativeAssetType.ADVERTISER}>
                <Text numberOfLines={1} style={styles.advertiserText}>
                  {nativeAd.advertiser}
                </Text>
              </NativeAsset>
            )}
          </View>

          {nativeAd.starRating != null && nativeAd.starRating > 0 && (
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>
                {nativeAd.starRating.toFixed(1)}
              </Text>
            </View>
          )}
        </View>

        {/* Media */}
        <NativeMediaView style={styles.mediaView} />

        {/* Footer: body + CTA */}
        <View style={styles.footer}>
          {nativeAd.body && (
            <NativeAsset assetType={NativeAssetType.BODY}>
              <Text numberOfLines={3} style={styles.bodyText}>
                {nativeAd.body}
              </Text>
            </NativeAsset>
          )}

          {nativeAd.callToAction && (
            <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
              <View style={styles.ctaButton}>
                <Text style={styles.ctaText}>{nativeAd.callToAction}</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFF" />
              </View>
            </NativeAsset>
          )}
        </View>
      </NativeAdView>
    </View>
  );
};

// ─── Styles ──────────────────────────────────────────────────────────────────
const createStyles = ({ colors, isDark }: { colors: any; isDark: boolean }) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.card || colors.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
      width: '100%',
      marginBottom: 24,
    },
    loaderContainer: {
      height: 120,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.borderLight || colors.border,
    },
    loadingText: {
      marginTop: 8,
      fontSize: 13,
      color: colors.textSecondary || colors.subtext,
    },
    adView: {
      padding: 16,
    },
    badgeContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFD93D',
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderBottomRightRadius: 8,
      zIndex: 10,
    },
    adBadgeText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: '#000',
      marginLeft: 4,
      textTransform: 'uppercase',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
      marginTop: 8,
    },
    icon: {
      width: 48,
      height: 48,
      borderRadius: 12,
      backgroundColor: isDark ? '#3F3F46' : '#F3F4F6',
      marginRight: 12,
    },
    textContainer: {
      flex: 1,
    },
    headline: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.text,
      lineHeight: 20,
      marginBottom: 4,
    },
    advertiserText: {
      fontSize: 12,
      color: colors.textSecondary || colors.subtext,
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#3F3F46' : '#F3F4F6',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
    },
    ratingText: {
      fontSize: 14,
      color: colors.text,
      marginLeft: 4,
      fontWeight: '600',
    },
    mediaView: {
      width: '100%',
      height: 200,
      borderRadius: 12,
      backgroundColor: isDark ? '#3F3F46' : '#F3F4F6',
      overflow: 'hidden',
    },
    footer: {
      marginTop: 12,
    },
    bodyText: {
      fontSize: 14,
      color: colors.textSecondary || colors.subtext,
      lineHeight: 20,
      marginBottom: 14,
    },
    ctaButton: {
      flexDirection: 'row',
      backgroundColor: colors.primary || colors.accent,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ctaText: {
      color: '#FFF',
      fontSize: 16,
      fontWeight: 'bold',
      marginRight: 8,
    },
  });
