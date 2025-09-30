import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DonationPage() {
  const [amount, setAmount] = useState("");
  const [selectedBank, setSelectedBank] = useState(null);

  const bankAccounts = [
    {
      name: "Shri Anjaneya Divya Arogya Sansthan (PNB)",
      accountNo: "0097000105410818",
      ifsc: "PUNB0009700",
      bank: "Punjab National Bank",
    },
    {
      name: "Shri Anjaneya Divya Arogya Sansthan (SBI)",
      accountNo: "30038081950",
      ifsc: "SBIN0001220",
      bank: "State Bank of India",
    },
    {
      name: "Shri Hanumat Jayanti Samaroh Samiti",
      accountNo: "918010042390023",
      ifsc: "UTIB0001218",
      bank: "Axis Bank Ltd.",
    },
  ];

  const handleDonate = () => {
    // Implement payment gateway integration here
    alert(`आपने ₹${amount} का दान देने का निर्णय किया है। धन्यवाद!`);
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
       colors={['#8b0000', '#a52a2a']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>मारुति मानस मंदिर</Text>
         </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.title}>दान अपील</Text>

        <View style={styles.appealBox}>
          <Text style={styles.appealText}>
            समिति का नम्र निवेदन{"\n"}
            जन कल्याणार्थ एवं अपने मनोरथ की सिद्धि हेतु{"\n\n"}
            मारुति मानस मंदिर एवं नेत्र चिकित्सालय के{"\n"}
            सम्यक विकास के लिए{"\n"}
            अपनी सामर्थ्य के अनुरूप उदारता पूर्वक दान दें।
          </Text>
        </View>
        <Image
          source={require("./donate.jpg")}
          style={styles.logo}
          contentFit="contain"
        />

        <Text style={styles.sectionTitle}>बैंक खाता विवरण</Text>

        {bankAccounts.map((account, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.bankCard,
              selectedBank === index && styles.selectedBank,
            ]}
            onPress={() => setSelectedBank(index)}
          >
            <Text style={styles.bankName}>{account.name}</Text>
            <Text style={styles.accountDetails}>
              खाता संख्या: {account.accountNo}
            </Text>
            <Text style={styles.accountDetails}>IFSC: {account.ifsc}</Text>
            <Text style={styles.accountDetails}>{account.bank}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.quoteContainer}>
          <Text style={styles.quote}>
            तुलसी पंछी के पिये घटे न सरिता नीर।{"\n"}
            दान दिये धन ना घटे जो सहाय रघुवीर ॥
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    padding: 20,
    alignItems: "center",
    paddingTop: 50,
  },
  logo: {
    width: 310,
    height: 250,
    marginBottom: 10,
    alignSelf: "center",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#f8f3f3ff",
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 18,
    color: "#8b0000",
    marginTop: 5,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#8b0000",
    textAlign: "center",
    marginBottom: 15,
  },
  appealBox: {
    backgroundColor: "#fff8e1",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ffd54f",
    marginBottom: 20,
  },
  appealText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    color: "#5d4037",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 15,
    color: "#4e342e",
  },
  amountContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  amountButton: {
    width: "30%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  selectedAmount: {
    backgroundColor: "#ffecb3",
    borderColor: "#ffc107",
  },
  amountText: {
    fontSize: 16,
    fontWeight: "500",
  },
  customAmount: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },
  bankCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  selectedBank: {
    backgroundColor: "#e8f5e9",
    borderColor: "#4caf50",
  },
  bankName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#8b0000",
  },
  accountDetails: {
    fontSize: 14,
    color: "#555",
    marginBottom: 3,
  },
  qrSection: {
    alignItems: "center",
    marginTop: 10,
  },
  qrPlaceholder: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    width: 200,
    height: 200,
    justifyContent: "center",
  },
  qrText: {
    marginTop: 10,
    color: "#555",
  },
  donateButton: {
    backgroundColor: "#ff9800",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 20,
  },
  donateButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  quoteContainer: {
    marginTop: 10,
    marginBottom: 30,
    padding: 15,
    backgroundColor: "#f9e2d0ff",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#8b0000",
  },
  quote: {
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
    color: "#8b0000",
    lineHeight: 24,
  },
});
