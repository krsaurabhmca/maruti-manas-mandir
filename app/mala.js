import { Audio } from "expo-av"; // ✅ use expo-av for microphone
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { Alert, BackHandler, Platform, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function JapMalaApp() {
  const webViewRef = useRef(null);

  useEffect(() => {
    // Request microphone permission
    requestMicrophonePermission();

    // Handle Android back button
    if (Platform.OS === "android") {
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          if (webViewRef.current) {
            webViewRef.current.goBack();
            return true;
          }
          return false;
        }
      );
      return () => backHandler.remove();
    }
  }, []);

  const requestMicrophonePermission = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "This app needs microphone access for voice recognition features.",
          [{ text: "OK" }]
        );
      }
    } catch (error) {
      console.error("Error requesting microphone permission:", error);
    }
  };

  const injectedJavaScript = `
    if (typeof window.SpeechRecognition === 'undefined' &&
        typeof window.webkitSpeechRecognition === 'undefined') {
      alert('Speech recognition might not be available in WebView. Try using manual counting mode.');
    }
    true;
  `;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#8b0000" }} edges={["top"]}>
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#8b0000" />
      <WebView
        ref={webViewRef}
        source={{ uri: "https://marutimanasmandir.in/jap.php" }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback={true}
        injectedJavaScript={injectedJavaScript}
        onShouldStartLoadWithRequest={(request) => true}
      />
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingTop: Constants.statusBarHeight,
    backgroundColor:"#fff",
  },
  webview: {
    flex: 1,
  },
});
