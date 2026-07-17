import { Vibration } from "react-native";

const SELECTION_PATTERN = [10];
const LIGHT_PATTERN = [14];
const SUCCESS_PATTERN = [0, 45, 30, 60];

export const triggerHaptic = (type = "selection") => {
  try {
    if (type === "success") {
      Vibration.vibrate(SUCCESS_PATTERN);
    } else if (type === "light") {
      Vibration.vibrate(LIGHT_PATTERN);
    } else {
      Vibration.vibrate(SELECTION_PATTERN);
    }
  } catch (e) {
    // Haptics are best-effort and must never break the UI.
  }
};
