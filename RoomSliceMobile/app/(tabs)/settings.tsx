import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import SettingsPage from "../../src/components/Settings/SettingsPage";

export default function Settings() {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient colors={["#f8f4ff", "#f3e8ff"]} style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          paddingTop: 20,
          paddingBottom: insets.bottom, // Add extra padding for tab bar
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <SettingsPage />
      </View>
    </LinearGradient>
  );
}
