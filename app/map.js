import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function App() {
  const [htmlContent, setHtmlContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [locationLoading, setLocationLoading] = useState(true);
  const [searchRadius, setSearchRadius] = useState(5); // Default 5km radius
  const [coordinates, setCoordinates] = useState(null);

  const generateMapHTML = (latitude, longitude, radius) => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
        <title>Hanuman Mandirs</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-touch-callout: none;
            -webkit-user-select: none;
            -khtml-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
          }
          
          body, html {
            height: 100%;
            width: 100%;
            overflow: hidden;
            background: #f5f5f5;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
          }
          
          .container {
            width: 100%;
            height: 100%;
            position: relative;
            display: flex;
            flex-direction: column;
          }
          
          .map-header {
            background: linear-gradient(135deg, #8b0000 0%, #a52a2a 100%);
            color: white;
            padding: 12px;
            text-align: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            z-index: 10;
            position: relative;
          }
          
          .map-header h3 {
            margin: 0;
            font-size: 16px;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
          }
          
          .map-wrapper {
            flex: 1;
            position: relative;
            overflow: hidden;
          }
          
          iframe {
            width: 100%;
            height: 100%;
            border: none;
            display: block;
          }
          
          .overlay-top {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 55px;
            background: linear-gradient(to bottom, 
              rgba(255,255,255,1) 0%, 
              rgba(255,255,255,0.95) 70%, 
              rgba(255,255,255,0) 100%);
            z-index: 5;
            pointer-events: none;
          }
          
          .info-bar {
            background: linear-gradient(135deg, #a52a2a 0%, #8b0000 100%);
            color: white;
            padding: 10px;
            text-align: center;
            font-size: 13px;
            box-shadow: 0 -2px 8px rgba(0,0,0,0.2);
          }
          
          .loading {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
            color: #8b0000;
          }
          
          .spinner {
            border: 3px solid #f3f3f3;
            border-top: 3px solid #8b0000;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: spin 1s linear infinite;
            margin: 0 auto 10px;
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          /* Block any Google UI elements that might appear */
          .gm-style iframe + div { display: none !important; }
          .gm-style-cc { display: none !important; }
          
          @media (max-height: 500px) {
            .map-header h3 { font-size: 14px; }
            .info-bar { font-size: 12px; padding: 8px; }
          }
        </style>
      </head>
      <body>
        <div class="container">
         
          
          <div class="map-wrapper">
            <div class="loading" id="loader">
              <div class="spinner"></div>
              <div>Loading Sacred Places...</div>
            </div>
            
            <iframe 
              id="mapFrame"
              src="https://maps.google.com/maps?q=Hanuman+Mandir&ll=${latitude},${longitude}&z=${calculateZoomLevel(radius)}&output=embed&hl=en"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              onload="document.getElementById('loader').style.display='none';">
            </iframe>
            
            <!-- Overlay to hide any search UI that might appear -->
            </div>
          
          <div class="info-bar">
            🙏 मंदिर दर्शन हेतु चिन्हों पर स्पर्श करें 🙏
          </div>
        </div>
        
        <script>
          // Prevent right-click context menu
          document.addEventListener('contextmenu', e => e.preventDefault());
          
          // Prevent text selection
          document.addEventListener('selectstart', e => e.preventDefault());
          
          // Block keyboard shortcuts
          document.addEventListener('keydown', e => {
            // Block Ctrl+F (find), Ctrl+S (save), etc.
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              return false;
            }
          });
          
          // Monitor iframe for any changes
          const iframe = document.getElementById('mapFrame');
          iframe.addEventListener('load', function() {
            // Try to inject styles into iframe (might be blocked by CORS)
            try {
              const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
              const style = iframeDoc.createElement('style');
              style.innerHTML = \`
                #searchboxinput, .searchbox, .gm-style-cc, .gmnoprint { 
                  display: none !important; 
                }
              \`;
              iframeDoc.head.appendChild(style);
            } catch(e) {
              // CORS will block this, but that's okay
            }
          });
          
          // Prevent navigation
          window.addEventListener('beforeunload', function(e) {
            e.preventDefault();
            e.returnValue = '';
          });
          
          function calculateZoomLevel(radiusKm) {
            // Approximate calculation to determine zoom level based on radius
            if (radiusKm <= 1) return 16;
            if (radiusKm <= 2) return 15;
            if (radiusKm <= 5) return 14;
            if (radiusKm <= 10) return 13;
            if (radiusKm <= 20) return 12;
            if (radiusKm <= 50) return 11;
            return 10; // For larger radii
          }
        </script>
      </body>
      </html>
    `;
  };

  // Function to calculate appropriate zoom level based on radius
  const calculateZoomLevel = (radiusKm) => {
    if (radiusKm <= 1) return 16;
    if (radiusKm <= 2) return 15;
    if (radiusKm <= 5) return 14;
    if (radiusKm <= 10) return 13;
    if (radiusKm <= 20) return 12;
    if (radiusKm <= 50) return 11;
    return 10; // For larger radii
  };

  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(
            'Location Permission Required',
            'Please enable location permission to find nearby Hanuman Mandirs',
            [{ text: 'OK' }]
          );
          setLocationLoading(false);
          return;
        }

        let location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced
        });
        const { latitude, longitude } = location.coords;
        setCoordinates({ latitude, longitude });
        
        // Generate HTML with default radius
        const html = generateMapHTML(latitude, longitude, searchRadius);
        setHtmlContent(html);
        setLocationLoading(false);
      } catch (error) {
        Alert.alert('Error', 'Failed to get your location. Please try again.');
        setLocationLoading(false);
      }
    })();
  }, []);

  // Update map when radius changes
  useEffect(() => {
    if (coordinates) {
      const { latitude, longitude } = coordinates;
      const html = generateMapHTML(latitude, longitude, searchRadius);
      setHtmlContent(html);
    }
  }, [searchRadius, coordinates]);

  if (locationLoading) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <LinearGradient
            colors={['#8b0000', '#a52a2a']}
            style={styles.loadingContainer}
          >
            <Ionicons name="location" size={80} color="white" />
            <Text style={styles.loadingText}>Finding Nearby Hanuman Mandirs</Text>
            <Text style={styles.loadingSubText}>जय श्री हनुमान</Text>
            <ActivityIndicator size="large" color="white" style={styles.loader} />
          </LinearGradient>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  if (!htmlContent) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <LinearGradient
            colors={['#8b0000', '#a52a2a']}
            style={styles.errorContainer}
          >
            <Ionicons name="location-outline" size={80} color="white" />
            <Text style={styles.errorText}>Location permission is required</Text>
            <Text style={styles.errorSubText}>
              Please enable location access to find nearby Hanuman Mandirs
            </Text>
          </LinearGradient>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['left', 'right']}>
        <StatusBar barStyle="light-content" backgroundColor="#8b0000" />
        
        {/* Native Header */}
        <LinearGradient
          colors={['#8b0000', '#a52a2a']}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Nearby Hanuman Mandirs</Text>
          </View>
          {/* <Text style={styles.headerSubtitle}>॥ मंगल मूर्ति मारुति नंदन ॥</Text> */}
            <Text style={styles.headerSubtitle}>Search Radius: {searchRadius} km</Text>
        </LinearGradient>

        {/* Radius Selection */}
        <View style={styles.radiusContainer}>
        
          <Slider
            style={styles.slider}
            minimumValue={1}
            maximumValue={50}
            step={1}
            value={searchRadius}
            onValueChange={setSearchRadius}
            minimumTrackTintColor="#a52a2a"
            maximumTrackTintColor="#d3d3d3"
            thumbTintColor="#8b0000"
          />
          <View style={styles.radiusButtonsContainer}>
            <TouchableOpacity 
              style={[styles.radiusButton, searchRadius === 2 && styles.activeRadiusButton]} 
              onPress={() => setSearchRadius(2)}>
              <Text style={[styles.radiusButtonText, searchRadius === 2 && styles.activeRadiusButtonText]}>2km</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.radiusButton, searchRadius === 5 && styles.activeRadiusButton]} 
              onPress={() => setSearchRadius(5)}>
              <Text style={[styles.radiusButtonText, searchRadius === 5 && styles.activeRadiusButtonText]}>5km</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.radiusButton, searchRadius === 10 && styles.activeRadiusButton]} 
              onPress={() => setSearchRadius(10)}>
              <Text style={[styles.radiusButtonText, searchRadius === 10 && styles.activeRadiusButtonText]}>10km</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.radiusButton, searchRadius === 20 && styles.activeRadiusButton]} 
              onPress={() => setSearchRadius(20)}>
              <Text style={[styles.radiusButtonText, searchRadius === 20 && styles.activeRadiusButtonText]}>20km</Text>
            </TouchableOpacity>
             <TouchableOpacity 
              style={[styles.radiusButton, searchRadius === 50 && styles.activeRadiusButton]} 
              onPress={() => setSearchRadius(50)}>
              <Text style={[styles.radiusButtonText, searchRadius === 50 && styles.activeRadiusButtonText]}>50km</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* WebView with custom HTML and iframe */}
        <View style={styles.webviewContainer}>
          {isLoading && (
            <View style={styles.webLoader}>
              <ActivityIndicator size="large" color="#8b0000" />
            </View>
          )}
          
          <WebView
            source={{ html: htmlContent }}
            style={styles.webview}
            onLoadStart={() => setIsLoading(true)}
            onLoadEnd={() => setIsLoading(false)}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={false}
            scalesPageToFit={true}
            scrollEnabled={false}
            bounces={false}
            originWhitelist={['*']}
            mixedContentMode={'compatibility'}
            onShouldStartLoadWithRequest={() => true}
            allowsBackForwardNavigationGestures={false}
            allowsLinkPreview={false}
            onFileDownload={() => false}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 22,
    color: 'white',
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },
  loadingSubText: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 10,
    fontStyle: 'italic',
  },
  loader: {
    marginTop: 30,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  errorText: {
    fontSize: 22,
    color: 'white',
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },
  errorSubText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 10,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 10 : StatusBar.currentHeight + 10,
    paddingBottom: 15,
    paddingHorizontal: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  om: {
    fontSize: 28,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.95)',
    textAlign: 'center',
    marginTop: 5,
    fontStyle: 'italic',
  },
  radiusContainer: {
    backgroundColor: '#f8f8f8',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  radiusLabel: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  radiusButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 5,
  },
  radiusButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#d0d0d0',
  },
  activeRadiusButton: {
    backgroundColor: '#8b0000',
    borderColor: '#8b0000',
  },
  radiusButtonText: {
    fontSize: 14,
    color: '#333',
  },
  activeRadiusButtonText: {
    color: 'white',
  },
  webviewContainer: {
    flex: 1,
    position: 'relative',
  },
  webview: {
    flex: 1,
  },
  webLoader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20,
    marginTop: -20,
    zIndex: 1,
  },
});