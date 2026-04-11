import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';

const bannerAdUnitId = __DEV__ ? TestIds.BANNER : Platform.OS === 'ios' ? 'ca-app-pub-xxxxxxxxxxx/xxxxxxxx' : 'ca-app-pub-xxxxxxxxxxx/xxxxxxxx'; // TODO Replace

interface Props {
  size?: 'BANNER' | 'LARGE_BANNER' | 'MEDIUM_RECTANGLE' | 'FULL_BANNER' | 'LEADERBOARD';
  containerStyle?: any;
}

export const AdBanner = ({ size = 'BANNER', containerStyle }: Props) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <BannerAd
        unitId={bannerAdUnitId}
        size={BannerAdSize[size]}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 4,
  },
});
