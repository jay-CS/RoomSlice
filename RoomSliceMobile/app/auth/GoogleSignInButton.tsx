import React, { useCallback, useEffect, useMemo, useState } from "react";
import { TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import { useDispatch } from "react-redux";
import { router } from "expo-router";
import { setUser } from "../../src/redux/userSlice/userSlice";
import { saveRefreshToken } from "../../src/utils/tokens";
import { googleLogin } from "../../src/api/UserApi";

WebBrowser.maybeCompleteAuthSession();

const discovery = {
  authorizationEndpoint: "https://accounts.google.com/o/oauth2/v2/auth",
  tokenEndpoint: "https://oauth2.googleapis.com/token",
};

const WEB_CLIENT_ID =
  "862077703820-1amvf74b01puofk4gn710fns330g01hd.apps.googleusercontent.com";

interface GoogleSignInButtonProps {
  onLogin?: () => void;
  disabled?: boolean;
  style?: any;
}

export default function GoogleSignInButton({
  onLogin,
  disabled = false,
  style,
}: GoogleSignInButtonProps) {
  const dispatch = useDispatch();
  const [isProcessing, setIsProcessing] = useState(false);

  // Memoize the nonce to prevent re-creation on every render

  const redirectUri = AuthSession.makeRedirectUri({
    scheme: undefined, // Use Expo hosted auth
    path: undefined, // Use Expo hosted auth
  });
  const nonce = useMemo(() => Math.random().toString(36).substring(2, 15), []);

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      responseType: "id_token",
      clientId: WEB_CLIENT_ID,
      scopes: ["openid", "profile", "email"],
      usePKCE: false,
      redirectUri: redirectUri,
      extraParams: {
        nonce: nonce,
      },
    },
    discovery
  );

  const handleGoogleLogin = useCallback(
    async (idToken: string) => {
      if (isProcessing) return; // Prevent multiple simultaneous logins

      setIsProcessing(true);
      try {
        const authResponse = await googleLogin(idToken);

        if (!authResponse || !authResponse.accessToken) {
          Alert.alert(
            "Login Failed",
            "Unable to authenticate with Google. Please try again."
          );
          return;
        }

        // Save refresh token for automatic future logins
        await saveRefreshToken(authResponse.refreshToken);

        // Dispatch user data to Redux
        dispatch(
          setUser({
            id: authResponse.user.id,
            user: {
              name: authResponse.user.name,
              email: authResponse.user.email,
              image: authResponse.user.image || "",
            },
            household: authResponse.household
              ? {
                  id: authResponse.household.id,
                  name: authResponse.household.name,
                  createdAt: authResponse.household.createdAt,
                }
              : {
                  id: "",
                  name: "",
                  createdAt: "",
                },
            accessToken: authResponse.accessToken,
          })
        );

        // Call the onLogin callback if provided
        onLogin?.();

        // Navigate to home page
        router.replace("/(tabs)/home");
      } catch (error) {
        console.error("Google login error:", error);
        Alert.alert(
          "Login Failed",
          "Unable to sign in with Google. Please try again or use email/password."
        );
      } finally {
        setIsProcessing(false);
      }
    },
    [dispatch, onLogin, isProcessing]
  );

  useEffect(() => {
    if (response?.type === "success") {
      const idToken = response.params?.id_token;
      if (!idToken) {
        Alert.alert("Login error", "Missing id_token from Google");
        return;
      }

      handleGoogleLogin(idToken);
    } else if (response?.type === "error") {
      Alert.alert(
        "Google Sign-In Error",
        response.error &&
          typeof response.error === "object" &&
          "message" in response.error
          ? (response.error as any).message
          : "Authentication failed"
      );
    } else if (response?.type === "cancel") {
      // Don't show alert for user cancellation
    }
  }, [response, handleGoogleLogin]);

  const handlePress = useCallback(() => {
    if (isProcessing || disabled) return;
    promptAsync({});
  }, [promptAsync, isProcessing, disabled]);

  return (
    <TouchableOpacity
      style={[
        styles.googleButton,
        (disabled || isProcessing) && styles.googleButtonDisabled,
        style,
      ]}
      onPress={handlePress}
      disabled={!request || disabled || isProcessing}
    >
      <Text style={styles.googleButtonText}>G</Text>
      <Text style={styles.googleButtonLabel}>
        {isProcessing ? "Signing In..." : "Continue with Google"}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4285F4",
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 24,
  },
  googleButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  googleButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 12,
  },
  googleButtonLabel: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },
});
