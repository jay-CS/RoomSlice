// tokens.ts
import * as SecureStore from "expo-secure-store";

const RT_KEY = "refresh_token";

export async function saveRefreshToken(token: string) {
  await SecureStore.setItemAsync(RT_KEY, token, {
    keychainService: "roomslice.auth",
  });
}
export async function loadRefreshToken() {
  return SecureStore.getItemAsync(RT_KEY, {
    keychainService: "roomslice.auth",
  });
}
export async function clearRefreshToken() {
  await SecureStore.deleteItemAsync(RT_KEY, {
    keychainService: "roomslice.auth",
  });
}
