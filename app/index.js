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
  success: "#28a745", // Green for success
  info: "#17a2b8", // Blue for info
  warning: "#ffc107", // Yellow for warning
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

        {/* Important Notice - Temple Development */}
        <Animated.View
          style={[
            styles.noticeCard,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.cardHeaderDecorated}>
            <LinearGradient
              colors={[COLORS.warning, "#e0a800"]}
              style={styles.cardHeaderGradient}
            >
              <FontAwesome5 name="exclamation-triangle" size={18} color="white" />
              <Text style={styles.cardTitleWhite}>आवश्यक सूचना - मंदिर सौन्दर्यीकरण</Text>
            </LinearGradient>
          </View>
          <View style={styles.noticeContent}>
            <Text style={styles.noticeText}>
              मंदिर का बाह्य स्वरूप सुन्दर एवं आकर्षक स्वरूप देने का कार्य निरन्तर चल रहा है। 
              सौन्दर्यीकरण के इस कार्य में अभी <Text style={styles.highlightAmount}>साठ लाख रुपये</Text> खर्च होने का अनुमान है।
            </Text>
            
            <View style={styles.specialOfferBox}>
              <LinearGradient
                colors={["rgba(255, 193, 7, 0.1)", "rgba(255, 193, 7, 0.05)"]}
                style={styles.specialOfferGradient}
              >
                <FontAwesome5 name="star" size={16} color={COLORS.warning} />
                <Text style={styles.specialOfferText}>
                  <Text style={styles.boldText}>विशेष सुविधा:</Text> ₹5,500 या अधिक सहयोग करने वाले भक्तों का नाम 
                  मंदिर के भीतर संगमरमर पर अंकित किया जाएगा।
                </Text>
              </LinearGradient>
            </View>
          </View>
        </Animated.View>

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
               मारुति मानस मंदिर, छपरा श्रीहनुमानजी को समर्पित एक प्रमुख धाम है। यहाँ
              प्रतिदिन सैकड़ों श्रद्धालु दर्शन करने आते हैं। मंदिर में रामायण,
              महाभारत और हनुमान चालीसा का नियमित पाठ होता है। मंदिर के साथ आँखों का अस्पताल
              भी संचालित है ।
            </Text>
          </View>
        </Animated.View>

        {/* Enhanced Statistics Section */}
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
              <Text style={styles.statNumber}>500+</Text>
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
              <Text style={styles.statNumber}>10,000+</Text>
              <Text style={styles.statLabel}>दानदाता</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={styles.statIconCircle}>
                <FontAwesome5 name="walking" size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.statNumber}>1000+</Text>
              <Text style={styles.statLabel}>दैनिक आगंतुक</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Main Festival Event - Enhanced */}
        <Animated.View
          style={[
            styles.festivalCard,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={["#ffedd8", "#fff8e1"]}
            style={styles.festivalBackground}
          >
            <View style={styles.festivalHeader}>
              <LinearGradient
                colors={[COLORS.primary, "#c00000"]}
                style={styles.festivalHeaderGradient}
              >
                <FontAwesome5 name="calendar-alt" size={18} color="white" />
                <Text style={styles.festivalHeaderText}>श्री हनुमज्जयंती समारोह - 58वाँ वार्षिक अधिवेशन</Text>
              </LinearGradient>
            </View>

            <View style={styles.festivalContent}>
              <View style={styles.festivalMainInfo}>
                <View style={styles.festivalDateContainer}>
                  <LinearGradient
                    colors={[COLORS.primary, "#c00000"]}
                    style={styles.festivalDateBox}
                  >
                    <Text style={styles.festivalDateText}>09-19</Text>
                    <Text style={styles.festivalMonthText}>अक्टूबर 2025</Text>
                  </LinearGradient>
                </View>

                <View style={styles.festivalDetails}>
                  <View style={styles.festivalInfoRow}>
                    <Ionicons name="location-outline" size={16} color={COLORS.primary} />
                    <Text style={styles.festivalInfoText}>श्री मारुति मानस मंदिर एवं श्री आञ्जनेय दिव्य दृष्टि लोक</Text>
                  </View>
                  
                  <View style={styles.festivalInfoRow}>
                    <Ionicons name="time-outline" size={16} color={COLORS.primary} />
                    <Text style={styles.festivalInfoText}>प्रतिदिन: प्रातः 5:00 से रात्रि 10:00 बजे तक</Text>
                  </View>

                  <View style={styles.festivalInfoRow}>
                    <FontAwesome5 name="rupee-sign" size={14} color={COLORS.success} />
                    <Text style={styles.festivalCostText}>यजमानी: ₹1,205 से ₹6,500 तक</Text>
                  </View>
                </View>
              </View>

              {/* Time Slots */}
              <View style={styles.timeSlots}>
                <Text style={styles.timeSlotsTitle}>दैनिक समय सारणी:</Text>
                <View style={styles.timeSlotRow}>
                  <View style={styles.timeSlot}>
                    <Text style={styles.timeSlotTime}>5:00 - 11:00</Text>
                    <Text style={styles.timeSlotLabel}>प्रातःकाल</Text>
                  </View>
                  <View style={styles.timeSlot}>
                    <Text style={styles.timeSlotTime}>1:00 - 5:30</Text>
                    <Text style={styles.timeSlotLabel}>दोपहर</Text>
                  </View>
                  <View style={styles.timeSlot}>
                    <Text style={styles.timeSlotTime}>7:00 - 10:00</Text>
                    <Text style={styles.timeSlotLabel}>संध्या</Text>
                  </View>
                </View>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Daily Programs */}
        <Animated.View
          style={[
            styles.programsCard,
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
              <FontAwesome5 name="list-alt" size={18} color="white" />
              <Text style={styles.cardTitleWhite}>दैनिक कार्यक्रम विवरण</Text>
            </LinearGradient>
          </View>

          <View style={styles.programsList}>
            {[
              { time: "प्रातः 5:00-6:30", program: "श्री हनुमान जी का गौदुग्ध अभिषेक" },
              { time: "प्रातः 6:30-10:30", program: "श्रीरामचरितमानस नवाह्न पारायण" },
              { time: "प्रातः 11:00-1:00", program: "पुरुष सूक्त एवं श्रीहनुमान चालीसा" },
              { time: "दोपहर 2:00-5:30", program: "संत महात्माओं के उपदेश एवं प्रवचन" },
              { time: "संध्या 7:00-10:00", program: "संध्या आरती एवं प्रवचन" }
            ].map((item, index) => (
              <View key={index} style={styles.programItem}>
                <View style={styles.programTimeBox}>
                  <Text style={styles.programTime}>{item.time}</Text>
                </View>
                <View style={styles.programContent}>
                  <Text style={styles.programText}>{item.program}</Text>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Special Events - Updated with additional events */}
        <Animated.View
          style={[
            styles.specialEventsCard,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.cardHeaderDecorated}>
            <LinearGradient
              colors={[COLORS.secondary, "#ff6b35"]}
              style={styles.cardHeaderGradient}
            >
              <FontAwesome5 name="star" size={18} color="white" />
              <Text style={styles.cardTitleWhite}>विशेष आयोजन</Text>
            </LinearGradient>
          </View>

          <View style={styles.specialEventsList}>
            <View style={styles.specialEventItem}>
              <View style={styles.specialEventDate}>
                <Text style={styles.specialEventDateText}>09-10 अक्टू</Text>
              </View>
              <View style={styles.specialEventDetails}>
                <Text style={styles.specialEventTitle}>उद्घाटन समारोह</Text>
                <Text style={styles.specialEventDesc}>संगीतमय भजनोत्सव एवं अखण्ड हरिनाम संकीर्तन</Text>
              </View>
            </View>

            <View style={styles.specialEventItem}>
              <View style={styles.specialEventDate}>
                <Text style={styles.specialEventDateText}>19 अक्टू</Text>
              </View>
              <View style={styles.specialEventDetails}>
                <Text style={styles.specialEventTitle}>महोत्सव समापन</Text>
                <Text style={styles.specialEventDesc}>जलाभिषेक, सहस्रनाम पूजन एवं राम राज्याभिषेक</Text>
              </View>
            </View>

            <View style={styles.specialEventItem}>
              <View style={styles.specialEventDate}>
                <Text style={styles.specialEventDateText}>20 अक्टू</Text>
              </View>
              <View style={styles.specialEventDetails}>
                <Text style={styles.specialEventTitle}>शोभायात्रा</Text>
                <Text style={styles.specialEventDesc}>श्री हनुमान जी की भव्य शोभायात्रा (प्रातः 9:30)</Text>
              </View>
            </View>

            <View style={styles.specialEventItem}>
              <View style={styles.specialEventDate}>
                <Text style={styles.specialEventDateText}>30 अक्टू</Text>
              </View>
              <View style={styles.specialEventDetails}>
                <Text style={styles.specialEventTitle}>आँवला पूजन</Text>
                <Text style={styles.specialEventDesc}>गुरुवार - आँवला पूजन विशेष कार्यक्रम</Text>
              </View>
            </View>

            <View style={styles.specialEventItem}>
              <View style={styles.specialEventDate}>
                <Text style={styles.specialEventDateText}>01 नवं</Text>
              </View>
              <View style={styles.specialEventDetails}>
                <Text style={styles.specialEventTitle}>तुलसी विवाहोत्सव</Text>
                <Text style={styles.specialEventDesc}>शनिवार - तुलसी विवाहोत्सव समारोह</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Guest Speakers - Enhanced */}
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
              <Text style={styles.cardTitleWhite}>मुख्य प्रवचनकर्ता संत महात्मा</Text>
            </LinearGradient>
          </View>

          <View style={styles.guestsList}>
            {[
              "श्री लक्ष्मण किशोरजी, श्री मैथिली रमण शरण जी – अयोध्या",
              "जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामनिवेशाचार्य जी महाराज – अयोध्या",
              "श्री हनुमत निवास पीठाधीश्वर, श्री मिथिलेश नन्दन शरण जी – अयोध्या",
              "सत्यसाक्षिनी पंछी देवी (सुश्री प्रज्ञा भारती गिरि) – हरदोई",
              "श्री किशोरी शरण जी – सीता सदन, अयोध्या",
              "श्री चैतन्यनन्द परमहंस जी – खलीलाबाद",
              "श्री विद्याभूषण जी (कवि जी) – सारण"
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

        {/* Enhanced Offering/Donation Card with detailed pricing */}
        <Animated.View
          style={[
            styles.offeringCard,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.cardHeaderDecorated}>
            <LinearGradient
              colors={[COLORS.success, "#32a852"]}
              style={styles.cardHeaderGradient}
            >
              <FontAwesome5 name="hands-helping" size={18} color="white" />
              <Text style={styles.cardTitleWhite}>मांगलिक अनुष्ठान शुल्क एवं सहयोग</Text>
            </LinearGradient>
          </View>

          <View style={styles.offeringList}>
            {/* Yajna Categories */}
            <View style={styles.offeringCategory}>
              <Text style={styles.offeringCategoryTitle}>श्री रामाचार्य पूजन एवं कथा:</Text>
              <View style={styles.offeringItems}>
                <View style={styles.offeringItem}>
                  <Text style={styles.offeringAmount}>₹6,500</Text>
                  <Text style={styles.offeringLabel}>प्रधान यजमान</Text>
                </View>
                <View style={styles.offeringItem}>
                  <Text style={styles.offeringAmount}>₹3,250</Text>
                  <Text style={styles.offeringLabel}>सह यजमान</Text>
                </View>
                <View style={styles.offeringItem}>
                  <Text style={styles.offeringAmount}>₹1,205</Text>
                  <Text style={styles.offeringLabel}>सामान्य यजमान</Text>
                </View>
              </View>
            </View>

            {/* Special Pujas */}
            <View style={styles.offeringCategory}>
              <Text style={styles.offeringCategoryTitle}>विशेष पूजा अर्चना:</Text>
              <View style={styles.offeringItemsGrid}>
                <View style={styles.offeringItemLarge}>
                  <View style={styles.offeringItemHeader}>
                    <Text style={styles.offeringAmount}>₹6,500</Text>
                    <Text style={styles.offeringLabel}>महाभोग</Text>
                  </View>
                  <Text style={styles.offeringNote}>
                    1100 लड्डू समिति देगी। आधे आयोजन में बाँटे जाएंगे, आधे घर भेजे जाएंगे।
                  </Text>
                </View>
                <View style={styles.offeringItems}>
                <View style={styles.offeringItem}>
                  <Text style={styles.offeringAmount}>₹3,250</Text>
                  <Text style={styles.offeringLabel}>रूद्राभिषेक</Text>
                </View>
                
                <View style={styles.offeringItem}>
                  <Text style={styles.offeringAmount}>₹205</Text>
                  <Text style={styles.offeringLabel}>जलाभिषेक</Text>
                </View>
                
                <View style={styles.offeringItem}>
                  <Text style={styles.offeringAmount}>₹60</Text>
                  <Text style={styles.offeringLabel}>यज्ञशाला हवन</Text>
                  <Text style={styles.offeringSmallNote}>(रसीद आवश्यक)</Text>
                </View>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Prasad & Services Card - Enhanced */}
        <Animated.View
          style={[
            styles.servicesCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.cardHeaderDecorated}>
            <LinearGradient
              colors={[COLORS.info, "#1e88a8"]}
              style={styles.cardHeaderGradient}
            >
              <FontAwesome5 name="cookie-bite" size={18} color="white" />
              <Text style={styles.cardTitleWhite}>प्रसाद व्यवस्था एवं सेवाएँ</Text>
            </LinearGradient>
          </View>

          <View style={styles.servicesList}>
            {/* Prasad Section */}
            <View style={styles.serviceCategory}>
              <Text style={styles.serviceCategoryTitle}>प्रसाद मूल्य सूची:</Text>
              <View style={styles.prasadItems}>
                <View style={styles.prasadItem}>
                  <FontAwesome5 name="cookie" size={16} color={COLORS.warning} />
                  <View style={styles.prasadInfo}>
                    <Text style={styles.prasadName}>शुद्ध घी एवं बेसन का लड्डू</Text>
                    <Text style={styles.prasadPrice}>₹320 प्रति किलो</Text>
                  </View>
                </View>
                
                <View style={styles.prasadItem}>
                  <FontAwesome5 name="seedling" size={16} color={COLORS.warning} />
                  <View style={styles.prasadInfo}>
                    <Text style={styles.prasadName}>पंजीरी</Text>
                    <Text style={styles.prasadPrice}>₹80 प्रति किलो</Text>
                  </View>
                </View>
                
                <View style={styles.prasadItem}>
                  <FontAwesome5 name="gift" size={16} color={COLORS.warning} />
                  <View style={styles.prasadInfo}>
                    <Text style={styles.prasadName}>समिति का प्रसाद पैकेट</Text>
                    <Text style={styles.prasadPrice}>₹15 प्रति पैकेट</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Hospital Services */}
            <View style={styles.serviceCategory}>
              <Text style={styles.serviceCategoryTitle}>अस्पताल सेवाएँ:</Text>
              <View style={styles.hospitalServices}>
                <View style={styles.serviceItem}>
                  <FontAwesome5 name="eye" size={16} color={COLORS.info} />
                  <Text style={styles.serviceText}>श्री आञ्जनेय दिव्य दृष्टि लोक (नेत्र चिकित्सालय) - निःशुल्क सेवा</Text>
                </View>
                <View style={styles.serviceItem}>
                  <FontAwesome5 name="building" size={16} color={COLORS.info} />
                  <Text style={styles.serviceText}>नेत्र चिकित्सालय का प्रथम तल तैयार</Text>
                </View>
                <View style={styles.serviceItem}>
                  <FontAwesome5 name="hand-holding-heart" size={16} color={COLORS.success} />
                  <Text style={styles.serviceText}>
                    कक्ष दान सुविधा: प्रियजनों के नाम कक्ष दान करें (न्यूनतम ₹1 लाख)
                  </Text>
                </View>
                <View style={styles.serviceItem}>
                  <FontAwesome5 name="wind" size={16} color={COLORS.info} />
                  <Text style={styles.serviceText}>वातानुकूलित वातावरण</Text>
                </View>
              </View>
            </View>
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
              colors={[COLORS.success, "#32a852"]}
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
          
          <Text style={styles.footerOrganizer}>
            आयोजक: श्री हनुमज्जयंती समारोह समिति, छपरा (बिहार)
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

  // Notice Card Styles
  noticeCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    margin: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  noticeContent: {
    padding: 16,
  },
  noticeText: {
    fontSize: 15,
    color: COLORS.textLight,
    lineHeight: 22,
    marginBottom: 12,
  },
  highlightAmount: {
    fontWeight: "bold",
    color: COLORS.warning,
    fontSize: 16,
  },
  specialOfferBox: {
    borderRadius: 8,
    overflow: "hidden",
    marginTop: 8,
  },
  specialOfferGradient: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 12,
  },
  specialOfferText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
  },
  boldText: {
    fontWeight: "bold",
    color: COLORS.warning,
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

  // Festival Card Styles
  festivalCard: {
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  festivalBackground: {
    borderRadius: 12,
    overflow: "hidden",
  },
  festivalHeader: {
    overflow: "hidden",
  },
  festivalHeaderGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  festivalHeaderText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
    flex: 1,
  },
  festivalContent: {
    padding: 16,
  },
  festivalMainInfo: {
    flexDirection: "row",
    marginBottom: 20,
  },
  festivalDateContainer: {
    marginRight: 15,
  },
  festivalDateBox: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  festivalDateText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  festivalMonthText: {
    color: "white",
    fontSize: 12,
    marginTop: 2,
  },
  festivalDetails: {
    flex: 1,
  },
  festivalInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  festivalInfoText: {
    fontSize: 14,
    color: COLORS.textLight,
    marginLeft: 8,
    flex: 1,
  },
  festivalCostText: {
    fontSize: 14,
    color: COLORS.success,
    marginLeft: 8,
    fontWeight: "600",
  },
  timeSlots: {
    backgroundColor: "rgba(139,0,0,0.05)",
    borderRadius: 8,
    padding: 12,
  },
  timeSlotsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 10,
  },
  timeSlotRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timeSlot: {
    alignItems: "center",
    flex: 1,
  },
  timeSlotTime: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  timeSlotLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 2,
  },

  // Programs Card
  programsCard: {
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
  programsList: {
    padding: 16,
  },
  programItem: {
    flexDirection: "row",
    marginBottom: 12,
    alignItems: "center",
  },
  programTimeBox: {
    backgroundColor: "rgba(139,0,0,0.1)",
    borderRadius: 8,
    padding: 8,
    minWidth: 120,
    marginRight: 12,
  },
  programTime: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.primary,
    textAlign: "center",
  },
  programContent: {
    flex: 1,
  },
  programText: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 20,
  },

  // Special Events Card
  specialEventsCard: {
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
  specialEventsList: {
    padding: 16,
  },
  specialEventItem: {
    flexDirection: "row",
    marginBottom: 16,
    alignItems: "center",
  },
  specialEventDate: {
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
    padding: 8,
    minWidth: 80,
    marginRight: 12,
    alignItems: "center",
  },
  specialEventDateText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
  },
  specialEventDetails: {
    flex: 1,
  },
  specialEventTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 4,
  },
  specialEventDesc: {
    fontSize: 13,
    color: COLORS.textLight,
    lineHeight: 18,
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

  // Enhanced Offering Card
  offeringCard: {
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
  offeringList: {
    padding: 16,
  },
  offeringCategory: {
    marginBottom: 20,
  },
  offeringCategoryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 12,
  },
  offeringItems: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  offeringItemsGrid: {
    gap: 10,
  },
  offeringItem: {
    backgroundColor: "rgba(40, 167, 69, 0.1)",
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
    width: "30%",
    marginBottom: 10,
  },
  offeringItemLarge: {
    backgroundColor: "rgba(40, 167, 69, 0.1)",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  offeringItemHeader: {
    alignItems: "center",
    marginBottom: 8,
  },
  offeringAmount: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.success,
  },
  offeringLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: "center",
    marginTop: 4,
  },
  offeringNote: {
    fontSize: 11,
    color: COLORS.textLight,
    textAlign: "center",
    lineHeight: 16,
  },
  offeringSmallNote: {
    fontSize: 10,
    color: COLORS.textLight,
    textAlign: "center",
    marginTop: 2,
    fontStyle: "italic",
  },

  // Enhanced Services Card
  servicesCard: {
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
  servicesList: {
    padding: 16,
  },
  serviceCategory: {
    marginBottom: 20,
  },
  serviceCategoryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 12,
  },
  prasadItems: {
    gap: 12,
  },
  prasadItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 193, 7, 0.1)",
    borderRadius: 8,
    padding: 12,
  },
  prasadInfo: {
    flex: 1,
    marginLeft: 12,
  },
  prasadName: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  prasadPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.warning,
    marginTop: 2,
  },
  hospitalServices: {
    gap: 10,
  },
  serviceItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  serviceText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textLight,
    marginLeft: 10,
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
    marginBottom: 5,
  },
  footerOrganizer: {
    fontSize: 11,
    color: COLORS.textLight,
    textAlign: "center",
    fontStyle: "italic",
  },
});