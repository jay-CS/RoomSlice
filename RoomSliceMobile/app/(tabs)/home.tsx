import { View } from "react-native";
import HomePage from "../../src/components/Home/HomePage";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

export default function Home() {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient colors={["#f8f4ff", "#f3e8ff"]} style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          paddingTop: insets.top,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <HomePage />
      </View>
    </LinearGradient>
  );
}
