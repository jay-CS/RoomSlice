import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { loadRefreshToken, clearRefreshToken } from "../utils/tokens";
import { refreshToken } from "../api/UserApi";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/userSlice/userSlice";

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: any | null;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: true,
  user: null,
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUserState] = useState<any | null>(null);
  const dispatch = useDispatch();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);

      // Try to load the refresh token from secure storage
      const storedRefreshToken = await loadRefreshToken();

      if (!storedRefreshToken) {
        setIsAuthenticated(false);
        setIsLoading(false);
        return;
      }

      // Try to refresh the access token using the stored refresh token
      const authResponse = await refreshToken(storedRefreshToken);

      if (authResponse && authResponse.accessToken) {
        // Update Redux state with the refreshed user data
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

        setUserState(authResponse.user);
        setIsAuthenticated(true);
      } else {
        // Clear invalid refresh token
        await clearRefreshToken();
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Error checking auth status:", error);
      // Clear invalid refresh token
      await clearRefreshToken();
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    isAuthenticated,
    isLoading,
    user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
