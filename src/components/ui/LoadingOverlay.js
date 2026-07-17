import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, View } from "react-native";
import { BlurView } from "expo-blur";
import LottieView from "lottie-react-native";


export default function LoadingOverlay({ visible = false }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  if (!visible) return null;

  return (
    <View style={styles.container}>
      <BlurView intensity={20} tint="light" style={styles.blur}>
        <View style={styles.spinnerContainer}>
          <LottieView
            source={{ uri: "https://lottie.host/8c697850-8b1e-4509-9dbb-82110c7336d3/J4C0M3kZpM.json" }}
            autoPlay
            loop
            style={styles.lottie} />
          
        </View>
      </BlurView>
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    justifyContent: "center",
    alignItems: "center"
  },
  blur: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center"
  },
  spinnerContainer: {
    width: 100,
    height: 100,
    backgroundColor: colors.surface,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 }
  },
  lottie: {
    width: 60,
    height: 60
  }
});