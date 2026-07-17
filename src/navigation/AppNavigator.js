import { useAppTheme } from "@/context/ThemeContext";import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BlurView } from "expo-blur";
import { StyleSheet, View } from "react-native";
import { useEffect } from "react";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";

import { useAuth } from "@/context/AuthContext";
import OnboardingNavigator from "@/navigation/OnboardingNavigator";
import LandingScreen from "@/screens/LandingScreen";
import LoginScreen from "@/screens/auth/LoginScreen";
import RegisterScreen from "@/screens/auth/RegisterScreen";
import SplashScreen from "@/screens/auth/SplashScreen";
import HomeScreen from "@/screens/home/HomeScreen";
import ProfileScreen from "@/screens/profile/ProfileScreen";
import { radius, shadows } from "@/theme/theme";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AnimatedIcon = ({ name, color, size, focused }) => {const { colors } = useAppTheme();
  const scale = useSharedValue(focused ? 1.2 : 1);
  
  useEffect(() => {
    scale.value = withSpring(focused ? 1.2 : 1, { damping: 12, stiffness: 200 });
  }, [focused, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Ionicons name={name} size={size} color={color} />
    </Animated.View>
  );
};

function MainTabs() {const { colors } = useAppTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 25,
          left: 20,
          right: 20,
          height: 70,
          borderRadius: 35,
          borderTopWidth: 0,
          backgroundColor: "transparent",
          elevation: 0,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 15,
          shadowOffset: { width: 0, height: 10 }
        },
        tabBarBackground: () =>
        <BlurView
          intensity={80}
          tint="light"
          style={{
            ...StyleSheet.absoluteFillObject,
            borderRadius: 35,
            backgroundColor: "rgba(255,255,255,0.7)",
            overflow: "hidden"
          }} />,


        tabBarIcon: ({ color, size, focused }) => {
          let iconName = "home-outline";
          if (route.name === "Home") iconName = "home";else
          if (route.name === "Profile") iconName = "person";
          return <AnimatedIcon name={iconName} size={size + 2} color={color} focused={focused} />;
        }
      })}>
      
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>);

}

export default function AppNavigator() {const { colors } = useAppTheme();
  const { isAuthenticated, isProfileComplete, loading } = useAuth();

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: "fade_from_bottom" }}>
        {isAuthenticated ?
        isProfileComplete ?
        <Stack.Screen name="Main" component={MainTabs} /> :

        <Stack.Screen name="Onboarding" component={OnboardingNavigator} /> :


        <>
            <Stack.Screen name="Landing" component={LandingScreen} />
            <Stack.Group
            screenOptions={{
              presentation: "modal",
              animation: "slide_from_bottom"
            }}>
            
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
            </Stack.Group>
          </>
        }
      </Stack.Navigator>
    </NavigationContainer>);

}