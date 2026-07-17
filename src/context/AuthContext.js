import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { authApi, setAuthToken } from "@/api/client";
import {
    clearUserSession,
    getUserSession,
    saveUserSession,
} from "@/utils/storage";

const AuthContext = createContext(null);

const resolveNestedUser = (payload, depth = 3) => {
  if (
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload) ||
    depth <= 0
  ) {
    return null;
  }

  const hasUserProps =
    (payload.userId != null) ||
    (payload.id != null) ||
    (payload._id != null) ||
    payload.email ||
    payload.firstName ||
    payload.lastName;

  if (hasUserProps) {
    return payload;
  }

  const nested = payload.user ?? payload.data;
  return resolveNestedUser(nested, depth - 1) ?? null;
};

const resolveUserId = (user, depth = 3) => {
  if (!user || typeof user !== "object" || Array.isArray(user) || depth <= 0) {
    return null;
  }

  const id = user.userId ?? user.id ?? user._id;
  if (id != null) {
    return id;
  }

  return resolveUserId(user.user ?? user.data, depth - 1);
};

export const getUserId = (user) => resolveUserId(user);

const normalizeUser = (payload) => {
  const userData = resolveNestedUser(payload) ?? {};
  const userId = resolveUserId(userData);

  return {
    id: userId,
    userId,
    firstName: userData?.firstName || userData?.first_name || null,
    lastName: userData?.lastName || userData?.last_name || null,
    email: userData?.email ?? null,
    profileCompleted:
      userData?.profileCompleted ?? userData?.profile_completed ?? false,
    token: payload?.token ?? userData?.token ?? null,
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedUser = await getUserSession();

        if (storedUser) {
          const normalizedSession = normalizeUser(storedUser);

          console.log("RESTORED USER =", normalizedSession);

          if (normalizedSession.token) {
            setUser(normalizedSession);
            setAuthToken(normalizedSession.token);
          } else {
            await clearUserSession();
          }
        }
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async ({ identifier, password }) => {
    setError("");

    const payload = identifier.includes("@")
      ? { email: identifier, password }
      : { username: identifier, password };

    const response = await authApi.login(payload);

    console.log("LOGIN RESPONSE =", response.data);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    const normalizedUser = normalizeUser(response.data);
    
    // Returning users who log in skip onboarding
    normalizedUser.profileCompleted = true;

    console.log("NORMALIZED USER =", normalizedUser);

    if (normalizedUser.token) {
      setAuthToken(normalizedUser.token);
    }

    await saveUserSession(normalizedUser);

    setUser(normalizedUser);

    return normalizedUser;
  };

  const register = async ({ firstName, lastName, email, password }, shouldSetUser = true) => {
    setError("");

    const response = await authApi.register({
      firstName,
      lastName,
      email,
      password,
    });

    console.log("REGISTER RESPONSE =", response.data);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    const normalizedUser = normalizeUser(response.data);

    if (normalizedUser.token) {
      setAuthToken(normalizedUser.token);
    }

    await saveUserSession(normalizedUser);

    if (shouldSetUser) {
      setUser(normalizedUser);
    }

    return normalizedUser;
  };

  const logout = async () => {
    await clearUserSession();
    setAuthToken(null);
    setUser(null);
  };

  const refreshUser = async () => {
    const currentUserId = getUserId(user);

    if (!currentUserId) {
      return user;
    }

    const response = await authApi.getUser(currentUserId);
    const updatedSession = normalizeUser({
      ...response.data,
      token: user?.token,
    });

    const refreshedUser = {
      ...user,
      ...updatedSession,
      token: user?.token ?? updatedSession.token,
    };

    await saveUserSession(refreshedUser);

    setUser(refreshedUser);

    return refreshedUser;
  };

  const updateLocalUser = async (payload) => {
    const updatedUser = {
      ...user,
      ...payload,
    };

    setUser(updatedUser);

    await saveUserSession(updatedUser);

    return updatedUser;
  };

  const value = useMemo(
    () => ({
      user,
      userId: getUserId(user),
      loading,
      error,
      setError,
      login,
      register,
      logout,
      setUser,
      refreshUser,
      updateLocalUser,
      isAuthenticated: !!(user && user.token),
      isProfileComplete: !!user?.profileCompleted,
    }),
    [user, loading, error],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
