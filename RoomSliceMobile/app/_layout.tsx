import { router, Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../src/redux/store";
import { AuthProvider } from "../src/contexts/AuthContext";
import {
  GestureHandlerRootView,
  Pressable,
} from "react-native-gesture-handler";
import { ArrowLeftIcon, TrashIcon } from "react-native-heroicons/outline";

const BackButton = () => {
  return (
    <Pressable
      style={{
        padding: 10,
        borderRadius: 10,
        justifyContent: "center",
      }}
      onPress={() => router.back()}
    >
      <ArrowLeftIcon size={20} color="black" />
    </Pressable>
  );
};

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="auth/LoginPage"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="auth/ForgotPasswordPage"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="auth/SignupPage"
              options={{ headerShown: false }}
            />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="task-pages/CreateUpdateTaskPage"
              options={{
                headerShown: false,
                presentation: "fullScreenModal",
              }}
            />
            <Stack.Screen
              name="task-pages/CreatePaymentTaskPage"
              options={{
                headerShown: false,
                presentation: "fullScreenModal",
              }}
            />
            <Stack.Screen
              name="task-pages/PaymentTaskPage"
              options={{
                headerShown: false,
                presentation: "fullScreenModal",
              }}
            />
            <Stack.Screen
              name="task-pages/UpdatePaymentTaskPage"
              options={{
                headerShown: false,
                presentation: "fullScreenModal",
              }}
            />
            <Stack.Screen
              name="settings/EditProfilePage"
              options={{
                headerShown: true,
                title: "Edit Profile",
                headerLeft: () => <BackButton />,
                presentation: "fullScreenModal",
              }}
            />
            <Stack.Screen
              name="house/HouseSelectionPage"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="house/CreateHousePage"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="house/JoinHousePage"
              options={{ headerShown: false }}
            />
          </Stack>
        </GestureHandlerRootView>
      </AuthProvider>
    </Provider>
  );
}
