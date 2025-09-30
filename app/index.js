import { FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import { ImageBackground } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Theme colors
const COLORS = {
  primary: "#8b0000", // Deep maroon
  secondary: "#ff4500", // Orange-red
  background: "#fff8e1", // Light cream
  card: "#fff", // White
  text: "#333333", // Dark gray
  textLight: "#666666", // Medium gray
  accent: "#ffc107", // Golden accent
  divider: "#eee8d5", // Light divider
};

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Start animations when component mounts
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const openMap = () => {
    Linking.openURL("https://maps.app.goo.gl/pTVM4CFinSC2m4V5A");
  };

  const openSocialLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <>
      {/* <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} /> */}
      <StatusBar style="light" backgroundColor='#8b0000'/>
      <ScrollView style={styles.container}>
        {/* Decorated Header with Background */}
        <View style={styles.headerContainer}>
          <ImageBackground
            source={require("./indian.png")}
            style={styles.headerBackground}
          >
            <LinearGradient
              colors={["rgba(139,0,0,0.8)", "rgba(139,0,0,0.7)"]}
              style={styles.headerOverlay}
            >
              <Image
                source={require("./logo.png")}
                style={styles.omSymbol}
                resizeMode="contain"
              />
              <Animated.View
                style={[
                  styles.headerContent,
                  {
                    opacity: fadeAnim,
                    transform: [
                      { translateY: slideAnim },
                      { scale: scaleAnim },
                    ],
                  },
                ]}
              >
                <Text style={styles.title}>श्री मारुति मानस मंदिर</Text>
                <Text style={styles.subtitle}>दहियावां, छपरा (बिहार)</Text>
                <View style={styles.divider} />
                <Text style={styles.slogan}>श्री राम दूतं शरणं प्रपद्ये।</Text>
              </Animated.View>

              <View style={styles.decorativePatternTop}>
                <Image
                  source={require("./indian.png")}
                  style={styles.patternImage}
                  resizeMode="repeat"
                />
              </View>
            </LinearGradient>
          </ImageBackground>
        </View>

        {/* Quick Stats Bar */}

        {/* Temple Info Card */}
        <Animated.View
          style={[
            styles.card,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.cardHeaderDecorated}>
            <LinearGradient
              colors={[COLORS.primary, "#c00000"]}
              style={styles.cardHeaderGradient}
            >
              <FontAwesome5 name="om" size={20} color="white" />
              <Text style={styles.cardTitleWhite}>मंदिर परिचय</Text>
            </LinearGradient>
          </View>
          <View style={styles.cardBodyDecorated}>
            <Text style={styles.cardText}>
              मारुति मानस मंदिर, छपरा हनुमानजी को समर्पित एक प्रमुख धाम है। यहाँ
              प्रतिदिन सैकड़ों श्रद्धालु दर्शन करने आते हैं। मंदिर में रामायण,
              महाभारत और हनुमान चालीसा का नियमित पाठ होता है।
            </Text>
            {/* <Image 
              source={require('../assets/hanuman-icon.png')} 
              style={styles.decorativeIcon}
            /> */}
          </View>
        </Animated.View>

        {/* Statistics Section with enhanced design */}
        <Animated.View
          style={[
            styles.statsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={["#fff8e1", "#fff3d6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.statsGradient}
          >
            <View style={styles.statItem}>
              <View style={styles.statIconCircle}>
                <FontAwesome5 name="users" size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.statNumber}>100+</Text>
              <Text style={styles.statLabel}>सदस्य</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={styles.statIconCircle}>
                <FontAwesome5
                  name="hands-helping"
                  size={18}
                  color={COLORS.primary}
                />
              </View>
              <Text style={styles.statNumber}>5000+</Text>
              <Text style={styles.statLabel}>दानदाता</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={styles.statIconCircle}>
                <FontAwesome5 name="walking" size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.statNumber}>500+</Text>
              <Text style={styles.statLabel}>दैनिक आगंतुक</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Upcoming Event with enhanced visuals */}
        <Animated.View
          style={[
            styles.eventCard,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={["#ffedd8", "#fff8e1"]}
            style={styles.eventBackground}
          >
            <View style={styles.eventDecorationTop} />

            <View style={styles.eventBadge}>
              <LinearGradient
                colors={[COLORS.primary, "#c00000"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.eventBadgeGradient}
              >
                <Text style={styles.eventBadgeText}>आगामी कार्यक्रम</Text>
              </LinearGradient>
            </View>

            <View style={styles.eventContent}>
              <View style={styles.eventDateBox}>
                <LinearGradient
                  colors={[COLORS.primary, "#c00000"]}
                  style={styles.eventDateGradient}
                >
                  <Text style={styles.eventDateDay}>09</Text>
                  <Text style={styles.eventDateMonth}>अक्टू</Text>
                </LinearGradient>
              </View>

              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>श्री हनुमज्जयंती समारोह</Text>
                <Text style={styles.eventSubtitle}>वार्षिक अधिवेशन – 2025</Text>

                <View style={styles.eventDetail}>
                  <Ionicons
                    name="calendar-outline"
                    size={16}
                    color={COLORS.textLight}
                  />
                  <Text style={styles.eventDetailText}>
                    09 अक्टूबर – 19 अक्टूबर 2025
                  </Text>
                </View>

                <View style={styles.eventDetail}>
                  <Ionicons
                    name="location-outline"
                    size={16}
                    color={COLORS.textLight}
                  />
                  <Text style={styles.eventDetailText}>
                    मारुति मानस मंदिर, दहियावां, छपरा
                  </Text>
                </View>
               
              </View>
            </View>

            <View style={styles.eventDecorationBottom} />
          </LinearGradient>
        </Animated.View>

        {/* Guest Speakers with enhanced design */}
        <Animated.View
          style={[
            styles.guestsCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.cardHeaderDecorated}>
            <LinearGradient
              colors={[COLORS.primary, "#c00000"]}
              style={styles.cardHeaderGradient}
            >
              <FontAwesome5 name="users" size={18} color="white" />
              <Text style={styles.cardTitleWhite}>विशिष्ट अतिथि</Text>
            </LinearGradient>
          </View>

          <View style={styles.guestsList}>
            {[
              "जलगुरु रामानंदाचार्य स्वामी श्री विनेशाचार्य जी – अयोध्या",
              "श्री हनुमत निवास, पीताम्बर श्री विद्यास नन्दनी शरणजी – अयोध्या",
              "श्री किशोरी शरणजी – अयोध्या",
              "सुश्री साध्वी पंसी देवी – हरदाई (U.P.)",
              "श्री लक्ष्मण किशोरजी, श्री मैथिली रमण शरण जी – अयोध्या (U.P.)",
              "श्री शरणानंद परमहंस जी – खलीलाबाद (U.P.)",
            ].map((guest, index) => (
              <View key={index} style={styles.guestItem}>
                <LinearGradient
                  colors={[COLORS.primary, "#c00000"]}
                  style={styles.guestBulletGradient}
                />
                <Text style={styles.guestText}>{guest}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Action Buttons with visual improvements */}
        <Animated.View
          style={[
            styles.actionsContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={[COLORS.primary, "#c00000"]}
              style={styles.buttonGradient}
            >
              <FontAwesome5 name="book-reader" size={18} color="white" />
              <Text style={styles.buttonText}>और जानकारी</Text>
            </LinearGradient>
          </TouchableOpacity> */}

          <TouchableOpacity style={styles.actionButton} onPress={openMap}>
            <LinearGradient
              colors={[COLORS.primary, "#c00000"]}
              style={styles.buttonGradient}
            >
              <FontAwesome5 name="map-marked-alt" size={18} color="white" />
              <Text style={styles.buttonText}>स्थान देखें</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={() => router.push("donate")}>
            <LinearGradient
              colors={[COLORS.primary, "#c00000"]}
              style={styles.buttonGradient}
            >
              <FontAwesome5 name="hands-helping" size={18} color="white" />
              <Text style={styles.buttonText}>दान करें</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Footer with social links */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>सोशल मीडिया पर हमसे जुड़ें</Text>

          <View style={styles.socialLinksContainer}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() =>
                openSocialLink("https://www.facebook.com/maruti.manas.mandir/")
              }
            >
              <LinearGradient
                colors={["#3b5998", "#2d4373"]}
                style={styles.socialButtonGradient}
              >
                <FontAwesome name="facebook" size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() =>
                openSocialLink(
                  "https://whatsapp.com/channel/0029VbAgjT72975HV7RN7v1r"
                )
              }
            >
              <LinearGradient
                colors={["#25D366", "#128C7E"]}
                style={styles.socialButtonGradient}
              >
                <FontAwesome name="whatsapp" size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() =>
                openSocialLink(
                  "https://www.youtube.com/channel/UCMGuPqXGKeLHa-uPkQyQt4A"
                )
              }
            >
              <LinearGradient
                colors={["#FF0000", "#cc0000"]}
                style={styles.socialButtonGradient}
              >
                <FontAwesome name="youtube-play" size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => openSocialLink("https://t.me/MarutiManasIN")}
            >
              <LinearGradient
                colors={["#0088cc", "#0077b5"]}
                style={styles.socialButtonGradient}
              >
                <FontAwesome name="telegram" size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.websiteButton}
            onPress={() => Linking.openURL("https://marutimanasmandir.in")}
          >
            <FontAwesome name="globe" size={16} color={COLORS.primary} />
            <Text style={styles.websiteButtonText}>marutimanasmandir.in</Text>
          </TouchableOpacity>

          <View style={styles.footerDivider} />

          <Text style={styles.footerCopyright}>
            © 2025 मारुति मानस मंदिर - सभी अधिकार सुरक्षित
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Enhanced Header Styles
  headerContainer: {
    height: 220,
    overflow: "hidden",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 15,
  },
  headerBackground: {
    width: "100%",
    height: "100%",
  },
  headerOverlay: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  headerContent: {
    alignItems: "center",
    paddingHorizontal: 20,
    zIndex: 2,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginTop: 5,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: COLORS.accent,
    marginVertical: 12,
  },
  slogan: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#fff",
    textAlign: "center",
  },
  omSymbol: {
    width: 100,
    height: 200,
    // position: 'absolute',
    top: 40,
    opacity: 0.95,
  },
  decorativePatternTop: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 20,
    overflow: "hidden",
  },
  patternImage: {
    width: "100%",
    height: 20,
  },

  // Quick Stats Bar
  quickStatsBar: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    marginTop: -15,
    borderRadius: 15,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
  },
  quickStatButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  quickStatText: {
    marginLeft: 6,
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: "500",
  },
  quickStatDivider: {
    width: 1,
    height: "80%",
    backgroundColor: "#eee",
    marginHorizontal: 10,
  },

  // Enhanced Card Styles
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    margin: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeaderDecorated: {
    overflow: "hidden",
  },
  cardHeaderGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  cardTitleWhite: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginLeft: 10,
  },
  cardBodyDecorated: {
    padding: 16,
    position: "relative",
  },
  cardText: {
    fontSize: 15,
    color: COLORS.textLight,
    lineHeight: 22,
  },
  decorativeIcon: {
    width: 50,
    height: 50,
    position: "absolute",
    bottom: 10,
    right: 10,
    opacity: 0.15,
  },

  // Enhanced Stats Styles
  statsContainer: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  statsGradient: {
    flexDirection: "row",
    padding: 16,
    justifyContent: "space-between",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(139,0,0,0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: "rgba(139,0,0,0.1)",
  },

  // Enhanced Event Styles
  eventCard: {
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  eventBackground: {
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  eventDecorationTop: {
    height: 5,
    backgroundColor: COLORS.primary,
  },
  eventDecorationBottom: {
    height: 5,
    backgroundColor: COLORS.primary,
  },
  eventBadge: {
    position: "absolute",
    top: 15,
    left: 0,
    zIndex: 5,
  },
  eventBadgeGradient: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  eventBadgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  eventContent: {
    padding: 16,
    paddingTop: 40,
    flexDirection: "row",
  },
  eventDateBox: {
    marginRight: 15,
    width: 50,
    height: 60,
    borderRadius: 8,
    overflow: "hidden",
  },
  eventDateGradient: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  eventDateDay: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  eventDateMonth: {
    color: "white",
    fontSize: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 4,
  },
  eventSubtitle: {
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 12,
  },
  eventDetail: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  eventDetailText: {
    fontSize: 14,
    color: COLORS.textLight,
    marginLeft: 8,
  },
  eventButton: {
    alignSelf: "flex-start",
    marginTop: 10,
    borderRadius: 20,
    overflow: "hidden",
  },
  eventButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  eventButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },
  eventButtonIcon: {
    marginLeft: 6,
  },

  // Enhanced Guests Styles
  guestsCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    margin: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  guestsList: {
    padding: 16,
  },
  guestItem: {
    flexDirection: "row",
    marginBottom: 12,
    alignItems: "flex-start",
  },
  guestBulletGradient: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    marginRight: 10,
  },
  guestText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 20,
  },

  // Enhanced Action Buttons
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 25,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    marginLeft: 6,
    fontSize: 13,
  },

  // Enhanced Footer with Social Links
  footer: {
    backgroundColor: "#f8f8f8",
    padding: 20,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 15,
  },
  socialLinksContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  socialButton: {
    marginHorizontal: 10,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  socialButtonGradient: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  websiteButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    marginBottom: 20,
  },
  websiteButtonText: {
    marginLeft: 6,
    color: COLORS.primary,
    fontWeight: "500",
  },
  footerDivider: {
    width: 60,
    height: 2,
    backgroundColor: "rgba(139,0,0,0.2)",
    marginBottom: 15,
  },
  footerCopyright: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: "center",
  },
});
