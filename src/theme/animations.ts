import { Animated, Easing } from "react-native";
import { useRef, useEffect } from "react";

// ─── Animation Configs ───

export const ANIMATION_DURATION: Record<string, number> = {
  fast: 200,
  normal: 350,
  slow: 500,
  entrance: 600,
};

export const SPRING_CONFIG = {
  snappy: { tension: 300, friction: 20, useNativeDriver: true },
  gentle: { tension: 120, friction: 14, useNativeDriver: true },
  bouncy: { tension: 180, friction: 12, useNativeDriver: true },
} as const;

// ─── Animation Creators ───

export const createFadeIn = (
  value: Animated.Value,
  duration = ANIMATION_DURATION.normal,
  delay = 0
) =>
  Animated.timing(value, {
    toValue: 1,
    duration,
    delay,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  });

export const createSlideUp = (
  value: Animated.Value,
  fromY = 30,
  duration = ANIMATION_DURATION.normal,
  delay = 0
) =>
  Animated.timing(value, {
    toValue: 0,
    duration,
    delay,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  });

export const createScalePress = (value: Animated.Value, toValue: number) =>
  Animated.spring(value, {
    toValue,
    ...SPRING_CONFIG.snappy,
  });

// ─── Custom Hooks ───

/**
 * Fade-in + slide-up entrance animation
 */
export const useEntranceAnimation = (delay = 0, fromY = 24) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(fromY)).current;

  useEffect(() => {
    Animated.parallel([
      createFadeIn(opacity, ANIMATION_DURATION.entrance, delay),
      createSlideUp(translateY, fromY, ANIMATION_DURATION.entrance, delay),
    ]).start();
  }, []);

  return { opacity, translateY };
};

/**
 * Staggered entrance for list items
 */
export const useStaggeredEntrance = (itemCount: number, staggerDelay = 80) => {
  const animations = useRef(
    Array.from({ length: itemCount }, () => ({
      opacity: new Animated.Value(0),
      translateY: new Animated.Value(20),
    }))
  ).current;

  useEffect(() => {
    const anims = animations.map((anim, index) =>
      Animated.parallel([
        createFadeIn(anim.opacity, ANIMATION_DURATION.normal, index * staggerDelay),
        createSlideUp(
          anim.translateY,
          20,
          ANIMATION_DURATION.normal,
          index * staggerDelay
        ),
      ])
    );
    Animated.parallel(anims).start();
  }, [itemCount]);

  return animations;
};

/**
 * Press scale animation for touchable elements
 */
export const usePressAnimation = () => {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => createScalePress(scale, 0.96).start();
  const onPressOut = () => createScalePress(scale, 1).start();

  return { scale, onPressIn, onPressOut };
};

/**
 * Pulse animation (e.g., for favorite hearts)
 */
export const usePulseAnimation = () => {
  const scale = useRef(new Animated.Value(1)).current;

  const pulse = () => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.3, ...SPRING_CONFIG.bouncy }),
      Animated.spring(scale, { toValue: 1, ...SPRING_CONFIG.gentle }),
    ]).start();
  };

  return { scale, pulse };
};
