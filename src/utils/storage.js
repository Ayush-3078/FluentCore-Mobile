import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "fluentcore:user";

export const saveUserSession = async (user) => {
  if (!user) {
    return;
  }

  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUserSession = async () => {
  const raw = await AsyncStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
};

export const clearUserSession = async () => {
  await AsyncStorage.removeItem(USER_KEY);
};
