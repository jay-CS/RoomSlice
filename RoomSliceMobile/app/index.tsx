import React, { useState } from "react";
import { ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import SplashPage from "./auth/SplashPage";
import { AuthGuard } from "../src/utils/AuthGuard";

export default function Index() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return (
      <SplashPage
        onFinish={() => {
          setShowSplash(false);
        }}
      />
    );
  }

  return <AuthGuard>{null}</AuthGuard>;
}
