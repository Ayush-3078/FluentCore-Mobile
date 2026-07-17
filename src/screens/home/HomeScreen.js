import { useAppTheme } from "@/context/ThemeContext";import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  Feather } from
"@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";
import { BlurView } from "expo-blur";
import { useEffect, useRef, useState, useMemo } from "react";
import Reanimated, { FadeInDown, useSharedValue, withSpring, useAnimatedStyle } from "react-native-reanimated";
import DashboardSkeleton from "@/components/skeletons/DashboardSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Dimensions,
  RefreshControl } from
"react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { getUserId, useAuth } from "@/context/AuthContext";
import { dashboardApi } from "@/api/client";
import { radius, spacing, shadows } from "@/theme/theme";

const { width } = Dimensions.get("window");

// --- Internal Components ---

const AnimatedPulseButton = ({ onPress, title }) => {const { colors } = useAppTheme();const styles = useStyles(colors);
  const pulse = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1500,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true
      }),
      Animated.timing(pulse, {
        toValue: 0,
        duration: 1500,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true
      })]
      )
    ).start();
  }, [pulse]);

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  const pulseScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.05]
  });
  const pulseOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 0]
  });

  return (
    <View style={styles.pulseButtonWrapper}>
      <Animated.View
        style={[
        styles.pulseRing,
        {
          transform: [{ scale: pulseScale }],
          opacity: pulseOpacity
        }]
        } />
      
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}>
        
        <Animated.View style={[styles.pulseButton, { transform: [{ scale }] }]}>
          <Text style={styles.pulseButtonText}>{title}</Text>
          <Ionicons name="mic" size={20} color={colors.surface} />
        </Animated.View>
      </Pressable>
    </View>);

};

const AnimatedCircle = ({ progress }) => {const { colors } = useAppTheme();const styles = useStyles(colors);
  const animated = useRef(new Animated.Value(0)).current;
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const id = animated.addListener(({ value }) => {
      setDisplayValue(Math.round(value));
    });

    Animated.timing(animated, {
      toValue: progress,
      duration: 1600,
      useNativeDriver: false,
      easing: Easing.out(Easing.exp)
    }).start();

    return () => animated.removeListener(id);
  }, [animated, progress]);

  return (
    <View style={styles.progressCircle}>
      <LinearGradient
        colors={[colors.primary, colors.accent]}
        style={styles.progressBorder}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        
        <View style={styles.progressInner}>
          <Text style={styles.progressValue}>{displayValue}%</Text>
        </View>
      </LinearGradient>
    </View>);

};

const JourneyTimeline = ({ completionPercentage = 0 }) => {const { colors } = useAppTheme();const styles = useStyles(colors);
  const steps = useMemo(() => {
    const labels = ["Warm Up", "Conversation", "Grammar", "Vocabulary", "Review"];
    return labels.map((label, index) => {
      const threshold = index * 20;
      const nextThreshold = (index + 1) * 20;
      let status = "upcoming";
      if (completionPercentage >= nextThreshold || (completionPercentage === 100 && index === 4)) {
        status = "completed";
      } else if (completionPercentage >= threshold && completionPercentage < nextThreshold) {
        status = "current";
      }
      return { id: index + 1, label, status };
    });
  }, [completionPercentage]);


  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: false
      }),
      Animated.timing(glowAnim, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: false
      })]
      )
    ).start();
  }, [glowAnim]);

  const glowColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["rgba(75,109,255,0.2)", "rgba(75,109,255,0.6)"]
  });

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.timelineContainer}>
      
      {steps.map((step, index) => {
        const isCompleted = step.status === "completed";
        const isCurrent = step.status === "current";
        return (
          <View key={step.id} style={styles.timelineNodeContainer}>
            <Animated.View
              style={[
              styles.timelineNode,
              isCompleted && styles.timelineNodeCompleted,
              isCurrent && styles.timelineNodeCurrent,
              isCurrent && { boxShadow: `0 0 15px ${glowColor}` }]
              }>
              
              {isCompleted ?
              <Ionicons name="checkmark" size={16} color={colors.surface} /> :

              <Text
                style={[
                styles.timelineNodeText,
                (isCurrent || isCompleted) && { color: colors.surface }]
                }>
                
                  {step.id}
                </Text>
              }
            </Animated.View>
            <Text
              style={[
              styles.timelineLabel,
              isCurrent && styles.timelineLabelCurrent]
              }>
              
              {step.label}
            </Text>
            {index < steps.length - 1 &&
            <View
              style={[
              styles.timelineLine,
              isCompleted && styles.timelineLineCompleted]
              } />

            }
          </View>);

      })}
    </ScrollView>);

};

const PremiumActivityCard = ({ title, icon, gradient, onPress }) => {const { colors } = useAppTheme();const styles = useStyles(colors);
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 250 });
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 250 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      style={styles.activityCardWrapper}>
      
      <Reanimated.View
        style={[styles.activityCard, animatedStyle]}>
        
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.activityCardContent}>
          
          <View style={styles.activityIconWrap}>
            <MaterialCommunityIcons name={icon} size={24} color={colors.surface} />
          </View>
          <Text style={styles.activityTitle}>{title}</Text>
        </LinearGradient>
      </Reanimated.View>
    </Pressable>);
};

const MOTIVATIONAL_QUOTES = [
"“The expert in anything was once a beginner. Keep speaking.”",
"“Language is the road map of a culture. It tells you where its people come from and where they are going.”",
"“To have another language is to possess a second soul.”",
"“A different language is a different vision of life.”",
"“Learning another language is not only learning different words for the same things, but learning another way to think about things.”",
"“Do you know what a foreign accent is? It's a sign of bravery.”",
"“You live a new life for every language you speak. If you know only one language, you live only once.”"];


const getDailyQuote = () => {
  const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  return MOTIVATIONAL_QUOTES[dayOfYear % MOTIVATIONAL_QUOTES.length];
};

// --- Skeleton Component ---
const Skeleton = ({ width, height, style, borderRadius = 8 }) => {const { colors } = useAppTheme();const styles = useStyles(colors);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true
      }),
      Animated.timing(pulse, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true
      })]
      )
    ).start();
  }, [pulse]);

  const opacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7]
  });

  return (
    <Animated.View
      style={[
      {
        width,
        height,
        backgroundColor: "#E2E8F0",
        borderRadius,
        opacity
      },
      style]
      } />);


};

// --- Main Screen ---

export default function HomeScreen() {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { user } = useAuth();
  const userId = getUserId(user);

  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fetchDashboard = async (isRefresh = false) => {
    if (!userId) return;

    if (isRefresh && isRefreshing) return;
    if (!isRefresh && isLoading && dashboardData) return;

    try {
      if (isRefresh) setIsRefreshing(true);
      const response = await dashboardApi.getDashboard(userId);
      setDashboardData(response.data);
    } catch (error) {
      console.error("Failed to fetch dashboard:", error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [userId]);

  const firstName = dashboardData?.firstName || user?.firstName || user?.email?.split("@")[0] || "Learner";
  const displayUserId = dashboardData?.userId || userId || "—";
  const streak = dashboardData?.currentStreak ?? 0;
  const xp = dashboardData?.xp ?? 0;
  const practiceMinutes = dashboardData?.practiceMinutes ?? 0;
  const dailyGoalMinutes = dashboardData?.dailyGoalMinutes ?? 20;
  const completedMinutes = dashboardData?.completedMinutes ?? 0;
  const completionPercentage = dashboardData?.completionPercentage ?? 0;
  const currentLesson = dashboardData?.currentLesson || "Getting Started";
  const nextStep = dashboardData?.nextStep || "Start your first lesson";
  const estimatedRemainingMinutes = dashboardData?.estimatedRemainingMinutes ?? 0;
  const englishLevel = dashboardData?.englishLevel || "Intermediate";
  const learningGoal = dashboardData?.learningGoal || "your daily life";

  const challengeGoalMinutes = useMemo(() => {
    return Math.max(5, Math.floor(dailyGoalMinutes / 3));
  }, [dailyGoalMinutes]);

  const weeklyProgress = useMemo(() => [
    Math.max(0, completionPercentage - 20),
    Math.max(0, completionPercentage - 10),
    completionPercentage,
    Math.max(0, completionPercentage - 5),
    Math.max(0, completionPercentage - 15),
    Math.max(0, completionPercentage - 8),
    completionPercentage
  ], [completionPercentage]);

  // Temporarily empty recentActivity to demonstrate the EmptyState
  const recentActivity = useMemo(() => [], []);

  if (isLoading && !isRefreshing) {
    return <DashboardSkeleton />;
  }

  return (
    <LinearGradient colors={["#F8FAFF", "#E9EEFF"]} style={styles.safeArea}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => fetchDashboard(true)}
            colors={[colors.primary]}
            tintColor={colors.primary} />

          }>
          
          <View style={{ flex: 1 }}>
            {/* TOP SECTION */}
            <Reanimated.View entering={FadeInDown.delay(100).springify()} style={styles.topSection}>
              <View style={styles.greetingRow}>
                <View>
                  <Text style={styles.dateLabel}>
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "short",
                      day: "numeric"
                    })}
                  </Text>
                  <Text style={styles.welcomeHeadline}>Good Morning, {firstName}</Text>
                </View>
                <View style={styles.avatarWrapper}>
                  <View style={styles.avatarCircle}>
                    <Text style={styles.avatarInitial}>
                      {firstName[0].toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.userIdBadge}>
                    <Text style={styles.userIdValue}>#{displayUserId}</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.statsRow}>
                <View style={styles.statChip}>
                  <Text style={styles.statChipIcon}>🔥</Text>
                  <Text style={styles.statChipText}>{streak} Day Streak</Text>
                </View>
                <View style={styles.statChip}>
                  <Ionicons name="flag" size={14} color={colors.primary} />
                  <Text style={styles.statChipText}>{completedMinutes}/{dailyGoalMinutes} Min Goal</Text>
                </View>
              </View>
              
              <Text style={styles.motivationalText}>
                {estimatedRemainingMinutes > 0 ?
                `"You're only ${estimatedRemainingMinutes} minutes away from today's goal. Let's do this!"` :
                `"Awesome! You reached today's goal. Keep practicing for extra XP!"`}
              </Text>
            </Reanimated.View>

            {/* MAIN HERO CARD */}
            <Reanimated.View entering={FadeInDown.delay(200).springify()}>
            <BlurView intensity={40} tint="light" style={{ borderRadius: 28, overflow: 'hidden', marginBottom: spacing.xl, marginTop: spacing.xl }}>
            <LinearGradient
                colors={["rgba(255,255,255,0.85)", "rgba(255,255,255,0.6)"]}
                style={[styles.heroCard, { marginBottom: 0 }]}>
                
              <View style={styles.heroHeader}>
                <View style={styles.heroBadge}>
                  <View style={styles.heroDot} />
                  <Text style={styles.heroBadgeText}>AI Coach Ready</Text>
                </View>
              </View>

              <View style={styles.heroBody}>
                <AnimatedCircle progress={completionPercentage} />
                <View style={styles.heroInfo}>
                  <Text style={styles.heroTitle}>Today's Mission</Text>
                  <Text style={styles.heroSubtitle}>
                    {nextStep}
                  </Text>
                </View>
              </View>

              <AnimatedPulseButton title="Start Speaking" onPress={() => {}} />
            </LinearGradient>
            </BlurView>
            </Reanimated.View>

            {/* NEXT ACTION CARD */}
            <Reanimated.View entering={FadeInDown.delay(300).springify()}>
            <BlurView intensity={40} tint="light" style={{ borderRadius: 24, overflow: 'hidden', marginBottom: spacing.xl }}>
            <View style={[styles.nextActionCard, { marginBottom: 0 }]}>
              <View style={styles.nextActionHeader}>
                <View>
                  <Text style={styles.sectionTitle}>Continue Learning</Text>
                  <Text style={styles.sectionSubtitle}>Resume where you left yesterday</Text>
                </View>
                <View style={styles.playButton}>
                  <Ionicons name="play" size={24} color={colors.surface} />
                </View>
              </View>
              
              <View style={styles.nextActionDetails}>
                <View>
                  <Text style={styles.nextActionLesson}>{currentLesson}</Text>
                  <Text style={styles.nextActionTime}>{estimatedRemainingMinutes} min remaining</Text>
                </View>
                <View style={styles.nextActionProgressBg}>
                  <View style={[styles.nextActionProgressFill, { width: `${completionPercentage}%` }]} />
                </View>
              </View>
            </View>
            </BlurView>
            </Reanimated.View>

            {/* TODAY'S JOURNEY */}
            <Reanimated.View entering={FadeInDown.delay(400).springify()} style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Today's Journey</Text>
              <JourneyTimeline completionPercentage={completionPercentage} />
            </Reanimated.View>

            {/* DAILY ACTIVITIES */}
            <Reanimated.View entering={FadeInDown.delay(500).springify()} style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Daily Activities</Text>
              <View style={styles.activityGrid}>
                <PremiumActivityCard title="Conversation" icon="forum" gradient={["#4B6DFF", "#6C87FF"]} />
                <PremiumActivityCard title="Grammar" icon="book-open-variant" gradient={["#7C4DFF", "#9D7BFF"]} />
                <PremiumActivityCard title="Pronunciation" icon="microphone-variant" gradient={["#FF7A59", "#FF9D85"]} />
                <PremiumActivityCard title="Vocabulary" icon="cards" gradient={["#2BD0B9", "#5CE0CE"]} />
                <PremiumActivityCard title="Listening" icon="headphones" gradient={["#E0547A", "#EF7F9D"]} />
                <PremiumActivityCard title="Speaking Challenge" icon="timer-sand" gradient={["#E08A1E", "#FFA83D"]} />
              </View>
            </Reanimated.View>

            {/* DAILY CHALLENGE */}
            <LinearGradient
              colors={["#29323C", "#485563"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.challengeCard}>
              
              <View style={styles.challengeTop}>
                <View>
                  <Text style={styles.challengeTitle}>Daily Challenge</Text>
                  <Text style={styles.challengeDesc}>Speak for {challengeGoalMinutes} minutes about {learningGoal} without hesitation.</Text>
                </View>
                <View style={styles.xpBadge}>
                  <Text style={styles.xpBadgeText}>+{xp} XP</Text>
                </View>
              </View>
              
              <View style={styles.challengeTags}>
                <View style={styles.challengeTag}>
                  <Ionicons name="bar-chart" size={14} color="#A0B0C0" />
                  <Text style={styles.challengeTagText}>{englishLevel}</Text>
                </View>
                <View style={styles.challengeTag}>
                  <Ionicons name="time" size={14} color="#A0B0C0" />
                  <Text style={styles.challengeTagText}>{challengeGoalMinutes} min</Text>
                </View>
              </View>

              <View style={styles.challengeProgressWrapper}>
                <View style={styles.challengeProgressBg}>
                  <View style={[styles.challengeProgressFill, { width: `${Math.min(100, practiceMinutes / challengeGoalMinutes * 100)}%` }]} />
                </View>
                <Text style={styles.challengeProgressText}>{practiceMinutes}/{challengeGoalMinutes} min</Text>
              </View>
            </LinearGradient>

            {/* PROGRESS */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Progress</Text>
              
              {weeklyProgress.every((v) => v === 0) ?
              <EmptyState
                icon="stats-chart-outline"
                title="No weekly progress"
                description="Complete daily lessons to start tracking your learning trends." /> :


              <View style={styles.progressCard}>
                  <View style={styles.chartHeader}>
                    <Text style={styles.chartTitle}>Practice Trend</Text>
                    <Text style={styles.chartValue}>{weeklyProgress[weeklyProgress.length - 1]}%</Text>
                  </View>
                  <View style={styles.barChart}>
                    {weeklyProgress.map((value, index) =>
                  <View key={index} style={styles.barWrapper}>
                        <View style={styles.barTrack}>
                          <View style={[styles.barFill, { height: `${value}%` }]} />
                        </View>
                        <Text style={styles.barLabel}>
                          {["M", "T", "W", "T", "F", "S", "S"][index]}
                        </Text>
                      </View>
                  )}
                  </View>
                </View>
              }
            </View>

            {/* RECENT ACTIVITY */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
              
              {recentActivity.length === 0 ?
              <EmptyState
                icon="time-outline"
                title="No activity yet"
                description="Start a challenge or lesson to begin building your timeline."
                actionText="Start Learning"
                onAction={() => {}} /> :


              <View style={styles.recentActivityCard}>
                  {recentActivity.map((item, index) =>
                <View key={index} style={styles.timelineItem}>
                      <View style={styles.timelineGraphic}>
                        <View style={styles.timelineDot} />
                        {index < recentActivity.length - 1 && <View style={styles.timelineConnector} />}
                      </View>
                      <View style={styles.timelineContent}>
                        <Text style={styles.timelineTitle}>{item.title}</Text>
                        <Text style={styles.timelineTime}>{item.time}</Text>
                      </View>
                    </View>
                )}
                </View>
              }
            </View>

            {/* MOTIVATION */}
            <LinearGradient
              colors={["#6366F1", "#8B5CF6"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.motivationCard}>
              
              <FontAwesome5 name="quote-left" size={32} color="rgba(255,255,255,0.3)" style={styles.quoteIcon} />
              <Text style={styles.motivationText}>
                {getDailyQuote()}
              </Text>
            </LinearGradient>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>);

}

const useStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 3,
    gap: spacing.xl
  },

  /* TOP SECTION */
  topSection: {
    gap: spacing.md
  },
  greetingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end"
  },
  dateLabel: {
    color: colors.textMuted,
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontWeight: "600",
    marginBottom: 4
  },
  welcomeHeadline: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: -0.5
  },
  avatarWrapper: {
    alignItems: "center"
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 }
  },
  avatarInitial: {
    color: colors.surface,
    fontSize: 20,
    fontWeight: "800"
  },
  userIdBadge: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: -10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  userIdValue: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: "800"
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm
  },
  statChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.7)",
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    gap: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)"
  },
  statChipIcon: {
    fontSize: 14
  },
  statChipText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "700"
  },
  motivationalText: {
    color: colors.textMuted,
    fontSize: 15,
    fontStyle: "italic",
    lineHeight: 22,
    marginTop: spacing.xs
  },

  /* HERO CARD */
  heroCard: {
    borderRadius: 28,
    padding: spacing.xl,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)",
    shadowColor: colors.primary,
    shadowOpacity: 0.12,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
    gap: spacing.xl
  },
  heroHeader: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(75, 109, 255, 0.1)",
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    gap: 6
  },
  heroDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary
  },
  heroBadgeText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "800"
  },
  heroBody: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg
  },
  progressCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(75, 109, 255, 0.1)"
  },
  progressBorder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    padding: 6,
    alignItems: "center",
    justifyContent: "center"
  },
  progressInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center"
  },
  progressValue: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900"
  },
  heroInfo: {
    flex: 1
  },
  heroTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 4
  },
  heroSubtitle: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20
  },

  pulseButtonWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.sm
  },
  pulseRing: {
    position: "absolute",
    width: "100%",
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary
  },
  pulseButton: {
    flexDirection: "row",
    width: "100%",
    height: 60,
    backgroundColor: colors.primary,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 }
  },
  pulseButtonText: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: "800"
  },

  /* NEXT ACTION CARD */
  nextActionCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.8)",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    gap: spacing.md
  },
  nextActionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: -0.3
  },
  sectionSubtitle: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }
  },
  nextActionDetails: {
    marginTop: spacing.xs
  },
  nextActionLesson: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800"
  },
  nextActionTime: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
    marginBottom: spacing.md
  },
  nextActionProgressBg: {
    height: 6,
    backgroundColor: colors.surfaceSoft,
    borderRadius: 3,
    overflow: "hidden"
  },
  nextActionProgressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3
  },

  /* SECTION CONTAINER */
  sectionContainer: {
    gap: spacing.md
  },

  /* TIMELINE */
  timelineContainer: {
    paddingTop: spacing.md,
    paddingBottom: 40,
    gap: 0
  },
  timelineNodeContainer: {
    flexDirection: "row",
    alignItems: "flex-start"
  },
  timelineNode: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2
  },
  timelineNodeCompleted: {
    backgroundColor: colors.primary
  },
  timelineNodeCurrent: {
    backgroundColor: colors.primary
  },
  timelineNodeText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: "800"
  },
  timelineLabel: {
    position: "absolute",
    top: 40,
    left: -10,
    width: 80,
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "600"
  },
  timelineLabelCurrent: {
    color: colors.text,
    fontWeight: "800"
  },
  timelineLine: {
    width: 40,
    height: 3,
    backgroundColor: colors.surfaceSoft,
    marginTop: 15,
    zIndex: 1,
    marginHorizontal: -2
  },
  timelineLineCompleted: {
    backgroundColor: colors.primary
  },

  /* ACTIVITY GRID */
  activityGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: spacing.md
  },
  activityCardWrapper: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    aspectRatio: 1.2
  },
  activityCard: {
    flex: 1,
    borderRadius: radius.xl,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 }
  },
  activityCardContent: {
    flex: 1,
    padding: spacing.md,
    justifyContent: "space-between"
  },
  activityIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center"
  },
  activityTitle: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: "800"
  },

  /* DAILY CHALLENGE */
  challengeCard: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    overflow: "hidden",
    shadowColor: "#29323C",
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    gap: spacing.md
  },
  challengeTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start"
  },
  challengeTitle: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: "900"
  },
  challengeDesc: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    marginTop: 4
  },
  xpBadge: {
    backgroundColor: "rgba(255,215,0,0.2)",
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.md
  },
  xpBadgeText: {
    color: "#FFD700",
    fontSize: 12,
    fontWeight: "900"
  },
  challengeTags: {
    flexDirection: "row",
    gap: spacing.md
  },
  challengeTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  challengeTagText: {
    color: "#A0B0C0",
    fontSize: 12,
    fontWeight: "600"
  },
  challengeProgressWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginTop: spacing.sm
  },
  challengeProgressBg: {
    flex: 1,
    height: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 4,
    overflow: "hidden"
  },
  challengeProgressFill: {
    height: "100%",
    backgroundColor: "#FFD700",
    borderRadius: 4
  },
  challengeProgressText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: "800"
  },

  /* PROGRESS CHART */
  progressCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.8)",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 6 },
    gap: spacing.lg
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  chartTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800"
  },
  chartValue: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: "900"
  },
  barChart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 140
  },
  barWrapper: {
    alignItems: "center",
    gap: spacing.sm
  },
  barTrack: {
    width: 12,
    height: 110,
    backgroundColor: colors.surfaceSoft,
    borderRadius: 6,
    justifyContent: "flex-end"
  },
  barFill: {
    width: 12,
    backgroundColor: colors.primary,
    borderRadius: 6
  },
  barLabel: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "700"
  },

  /* RECENT ACTIVITY */
  recentActivityCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.8)",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 6 }
  },
  timelineItem: {
    flexDirection: "row",
    gap: spacing.md
  },
  timelineGraphic: {
    alignItems: "center",
    width: 12
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    borderWidth: 3,
    borderColor: "rgba(75,109,255,0.2)"
  },
  timelineConnector: {
    width: 2,
    flex: 1,
    backgroundColor: colors.surfaceSoft,
    marginVertical: 2,
    minHeight: 20
  },
  timelineContent: {
    flex: 1,
    paddingBottom: spacing.lg
  },
  timelineTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700"
  },
  timelineTime: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2
  },

  /* MOTIVATION CARD */
  motivationCard: {
    borderRadius: radius.xl,
    padding: spacing.xl,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6366F1",
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    marginTop: spacing.sm
  },
  quoteIcon: {
    marginBottom: spacing.sm
  },
  motivationText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 24,
    textAlign: "center",
    fontStyle: "italic"
  }
});