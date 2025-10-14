import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { MotiView, MotiText, AnimatePresence } from "moti";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import { Easing } from "react-native-reanimated";

type Props = { onFinish: () => void };

const { width, height } = Dimensions.get("window");

export default function SplashScreen({ onFinish }: Props) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true), 2500); // start exit
    const t2 = setTimeout(onFinish, 3200); // finish after fade
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!exiting && (
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            type: "timing",
            duration: 700,
            easing: Easing.inOut(Easing.ease),
          }}
          style={styles.container}
        >
          {/* Background gradient */}
          <LinearGradient
            colors={["#7c3aed", "#ec4899", "#fb923c"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />

          {/* Animated background blobs */}
          <View style={StyleSheet.absoluteFill}>
            <MotiView
              from={{ scale: 1, rotate: "0deg", opacity: 0.3 }}
              animate={{ scale: 1.2, rotate: "90deg", opacity: 0.5 }}
              transition={{
                loop: true,
                type: "timing",
                duration: 4000,
                easing: Easing.inOut(Easing.ease),
              }}
              style={[
                styles.blob,
                {
                  top: -80,
                  left: -80,
                  backgroundColor: "rgba(168,85,247,0.6)",
                },
              ]}
            />
            <MotiView
              from={{ scale: 1, rotate: "0deg", opacity: 0.3 }}
              animate={{ scale: 1.3, rotate: "-90deg", opacity: 0.5 }}
              transition={{
                loop: true,
                type: "timing",
                duration: 5000,
                delay: 500,
                easing: Easing.inOut(Easing.ease),
              }}
              style={[
                styles.blob,
                {
                  bottom: -80,
                  right: -80,
                  backgroundColor: "rgba(251,146,60,0.6)",
                },
              ]}
            />
            <MotiView
              from={{ scale: 1, rotate: "0deg", opacity: 0.2 }}
              animate={{ scale: 1.1, rotate: "180deg", opacity: 0.4 }}
              transition={{
                loop: true,
                type: "timing",
                duration: 6000,
                delay: 1000,
                easing: Easing.inOut(Easing.ease),
              }}
              style={[
                styles.blob,
                {
                  top: height / 2 - 160,
                  left: width / 2 - 160,
                  backgroundColor: "rgba(244,114,182,0.5)",
                },
              ]}
            />
          </View>

          {/* Content */}
          <View style={styles.center}>
            {/* Logo + pulsing ring */}
            <MotiView
              from={{ scale: 0, rotate: "-180deg" }}
              animate={{ scale: 1, rotate: "0deg" }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 200,
              }}
              style={{ marginBottom: 32 }}
            >
              <View style={{ width: 140, height: 140 }}>
                {/* Pulsing ring */}
                <MotiView
                  from={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 1.2, opacity: 0.2 }}
                  transition={{
                    loop: true,
                    type: "timing",
                    duration: 2000,
                    easing: Easing.inOut(Easing.ease),
                  }}
                  style={styles.pulse}
                />
                {/* Logo container */}
                <View style={styles.logoCard}>
                  <Svg width={80} height={80} viewBox="0 0 24 24">
                    <Path
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      fill="none"
                      stroke="#7c3aed"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </View>
              </View>
            </MotiView>

            {/* App name + tagline */}
            <MotiView
              from={{ opacity: 0, translateY: -20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{
                type: "timing",
                duration: 600,
                delay: 800,
                easing: Easing.out(Easing.ease),
              }}
              style={{ alignItems: "center" }}
            >
              <Text style={styles.title}>Roomslice</Text>
              <MotiText
                from={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  type: "timing",
                  duration: 600,
                  delay: 1200,
                  easing: Easing.out(Easing.ease),
                }}
                style={styles.subtitle}
              >
                Making shared living easy!
              </MotiText>
            </MotiView>

            {/* Loading dots */}
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                type: "timing",
                duration: 600,
                delay: 1500,
                easing: Easing.out(Easing.ease),
              }}
              style={{ marginTop: 48, flexDirection: "row", gap: 8 }}
            >
              {[0, 1, 2].map((i) => (
                <MotiView
                  key={i}
                  from={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 1.3, opacity: 1 }}
                  transition={{
                    loop: true,
                    type: "timing",
                    duration: 1000,
                    delay: i * 200,
                    easing: Easing.inOut(Easing.ease),
                  }}
                  style={styles.dot}
                />
              ))}
            </MotiView>
          </View>
        </MotiView>
      )}

      {exiting && (
        <MotiView
          from={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{
            type: "timing",
            duration: 700,
            easing: Easing.inOut(Easing.ease),
          }}
          style={styles.container}
        />
      )}
    </AnimatePresence>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  center: { alignItems: "center", justifyContent: "center" },
  blob: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 320,
  },
  pulse: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
    backgroundColor: "white",
  },
  logoCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
  },
  title: {
    fontSize: 40,
    fontWeight: "800",
    color: "white",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: "white",
  },
});
