// import { GoogleSignin } from "@react-native-google-signin/google-signin";

// const IOS_CLIENT_ID =
//   "862077703820-8j61b1c5h1s456uap8796p19eno4qti7.apps.googleusercontent.com";
// const WEB_CLIENT_ID =
//   "862077703820-8j61b1c5h1s456uap8796p19eno4qti7.apps.googleusercontent.com";

// export const configureGoogleSignIn = () => {
//   GoogleSignin.configure({
//     iosClientId: IOS_CLIENT_ID,
//     webClientId: WEB_CLIENT_ID, // Required for Android
//     offlineAccess: false,
//     hostedDomain: "", // Optional
//   });
// };

// export const signOut = async () => {
//   try {
//     await GoogleSignin.signOut();
//   } catch (error) {
//     console.error("Google Sign-Out Error:", error);
//   }
// };

// export const isSignedIn = async () => {
//   try {
//     return await GoogleSignin.isSignedIn();
//   } catch (error) {
//     console.error("Google Sign-In Check Error:", error);
//     return false;
//   }
// };
