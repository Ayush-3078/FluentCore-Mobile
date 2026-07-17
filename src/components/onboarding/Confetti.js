import { useAppTheme } from "@/context/ThemeContext";import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet } from "react-native";



const COUNT = 28;

const randomBetween = (min, max) => min + Math.random() * (max - min);

export default function Confetti({ active = true }) {const { colors } = useAppTheme();
  const PIECES = [
    colors.primary,
    colors.accent,
    "#0FA3A3",
    "#E08A1E",
    "#E0547A",
    "#5B5BE0",
    "#138A6A"
  ];
  const anims = useRef(
    Array.from({ length: COUNT }, () => ({
      translateY: new Animated.Value(-60),
      translateX: new Animated.Value(0),
      rotate: new Animated.Value(0),
      opacity: new Animated.Value(0),
      left: randomBetween(0, 100),
      size: randomBetween(7, 13),
      delay: randomBetween(0, 650),
      duration: randomBetween(2200, 3600),
      drift: randomBetween(-40, 40),
      color: PIECES[Math.floor(Math.random() * PIECES.length)],
      rounded: Math.random() > 0.5
    }))
  ).current;

  useEffect(() => {
    if (!active) return;

    const timers = anims.map((p) => {
      const run = () => {
        p.translateY.setValue(-60);
        p.translateX.setValue(0);
        p.rotate.setValue(0);
        p.opacity.setValue(0);

        Animated.parallel([
        Animated.timing(p.opacity, {
          toValue: 1,
          duration: 220,
          delay: 0,
          useNativeDriver: true
        }),
        Animated.timing(p.translateY, {
          toValue: 620,
          duration: p.duration,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true
        }),
        Animated.timing(p.translateX, {
          toValue: p.drift,
          duration: p.duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true
        }),
        Animated.timing(p.rotate, {
          toValue: randomBetween(3, 8),
          duration: p.duration,
          useNativeDriver: true
        })]
        ).start(() => {
          Animated.timing(p.opacity, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true
          }).start();
        });
      };

      return setTimeout(run, p.delay);
    });

    return () => timers.forEach((t) => clearTimeout(t));
  }, [active, anims]);

  return (
    <Animated.View style={StyleSheet.absoluteFill} pointerEvents="none">
      {anims.map((p, i) =>
      <Animated.View
        key={i}
        style={[
        {
          position: "absolute",
          top: 0,
          left: `${p.left}%`,
          width: p.size,
          height: p.size * (p.rounded ? 1 : 1.6),
          backgroundColor: p.color,
          borderRadius: p.rounded ? p.size / 2 : 3,
          opacity: p.opacity,
          transform: [
          { translateY: p.translateY },
          { translateX: p.translateX },
          { rotate: p.rotate.interpolate({
              inputRange: [0, 8],
              outputRange: ["0deg", "360deg"]
            }) }]

        }]
        } />

      )}
    </Animated.View>);

}