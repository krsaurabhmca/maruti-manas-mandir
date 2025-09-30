import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useCallback, useRef, useState } from "react";
import {
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import YoutubePlayer from "react-native-youtube-iframe";
const { width } = Dimensions.get("window");

export default function BhaktiGeetScreen() {
  const [activeTab, setActiveTab] = useState("playlist2");
  const [playing, setPlaying] = useState(true);
  const playerRef = useRef();

  const playlists = [
    { id: "playlist1", title: "Hanuman Chalisa", videoId: "i5mUhDvY-xo" },
    {
      id: "playlist2",
      title: "Mangal Murti Maruti Nandan",
      videoId: "0cPiC1c6X4E",
    },
    {
      id: "playlist3",
      title: "Jai Jai Hanuman Gosaie",
      videoId: "NIkONVRvJzM",
    },
    { id: "playlist4", title: "Shree Hanuman Satvan", videoId: "90Jg2ZI_RLo" },
    { id: "playlist5", title: "Bajrang Baan", videoId: "h1lT6cxwsPw" },
    { id: "playlist6", title: "Hanuman Amritvani", videoId: "ps8AU0BQhaE" },
    {
      id: "playlist7",
      title: "Sankat Mochan Hanuman Ashtak",
      videoId: "HH_a6aRO1TE",
    },
    { id: "playlist8", title: "Shree Hanuman Vandana", videoId: "TS3Gnpr_1to" },
  ];

  const activeVideo = playlists.find((item) => item.id === activeTab)?.videoId;

  const onStateChange = useCallback((state) => {
    if (state === "ended") {
      setPlaying(false);
    }
  }, []);

  const handlePlaylistChange = (id) => {
    setActiveTab(id);
    // Ensure autoplay when changing videos
    setPlaying(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#8b0000"
        translucent={false}
      />
      <LinearGradient colors={["#8b0000", "#a52a2a"]} style={styles.header}>
        {/* <FontAwesome5 name="om" size={28} color="#ffd700" style={styles.headerIcon} /> */}
        <Text style={styles.headerTitle}>भजन संग्रह</Text>
        <Text style={styles.headerSubtitle}>Bhakti Sangrah of Hanuman Ji</Text>
      </LinearGradient>

      {width > 600 ? (
        // Tablet/Landscape Layout
        <View style={styles.contentContainerWide}>
          <View style={styles.playlistContainerWide}>
            <LinearGradient
              colors={["#8b0000", "#a52a2a"]}
              style={styles.playlistHeader}
            >
              <Text style={styles.playlistTitle}>Video Playlist</Text>
            </LinearGradient>
            <ScrollView style={styles.playlistScrollWide}>
              {playlists.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.playlistItem,
                    activeTab === item.id && styles.activePlaylistItem,
                  ]}
                  onPress={() => handlePlaylistChange(item.id)}
                >
                  <FontAwesome5
                    name="list-alt"
                    size={16}
                    color={activeTab === item.id ? "#8b0000" : "#555"}
                    style={styles.playlistItemIcon}
                  />
                  <Text
                    style={[
                      styles.playlistItemText,
                      activeTab === item.id && styles.activePlaylistItemText,
                    ]}
                  >
                    {item.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.videoContainerWide}>
            <View style={styles.playerWrapper}>
              <YoutubePlayer
                ref={playerRef}
                height={width * 0.4}
                width="100%"
                play={playing}
                videoId={activeVideo}
                onChangeState={onStateChange}
                initialPlayerParams={{
                  preventFullScreen: false,
                  showClosedCaptions: false,
                  controls: true,
                  modestbranding: true,
                  rel: false,
                }}
              />
            </View>
          </View>
        </View>
      ) : (
        // Phone/Portrait Layout
        <View style={styles.contentContainer}>
          <View style={styles.videoContainer}>
            <View style={styles.playerWrapper}>
              <YoutubePlayer
                ref={playerRef}
                height={width * 0.55}
                width="100%"
                play={playing}
                videoId={activeVideo}
                onChangeState={onStateChange}
                initialPlayerParams={{
                  preventFullScreen: false,
                  showClosedCaptions: false,
                  controls: true,
                  modestbranding: true,
                  rel: false,
                }}
              />
            </View>
          </View>

          <LinearGradient colors={["#8b0000", "#a52a2a"]} style={styles.playlistHeader}>
            <Text style={styles.playlistTitle}>Video Playlist</Text>
          </LinearGradient>

          <ScrollView style={styles.playlistScroll}>
            {playlists.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.playlistItem,
                  activeTab === item.id && styles.activePlaylistItem,
                ]}
                onPress={() => handlePlaylistChange(item.id)}
              >
                <FontAwesome5
                  name="list-alt"
                  size={16}
                  color={activeTab === item.id ? "#8b0000" : "#555"}
                  style={styles.playlistItemIcon}
                />
                <Text
                  style={[
                    styles.playlistItemText,
                    activeTab === item.id && styles.activePlaylistItemText,
                  ]}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f4f4ff",
  },
  header: {
    paddingVertical: 20,
    paddingTop: 40,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    backgroundColor: "#8b0000",
  },
  headerIcon: {
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginRight: 10,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#fff8dc",
    marginTop: 5,
    textAlign: "center",
    width: "100%",
  },
  contentContainer: {
    flex: 1,
    padding: 10,
  },
  contentContainerWide: {
    flex: 1,
    flexDirection: "row",
    padding: 10,
  },
  playlistContainerWide: {
    width: "35%",
    marginRight: 10,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "white",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  videoContainerWide: {
    flex: 1,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#eee",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  videoContainer: {
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#eee",
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  playerWrapper: {
    width: "100%",
    backgroundColor: "black",
  },
  playlistHeader: {
    padding: 15,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    backgroundColor: "#8b0000",
    alignItems: "center",
    justifyContent: "center",
  },
  playlistTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
  },
  playlistScroll: {
    flex: 1,
    backgroundColor: "white",
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  playlistScrollWide: {
    flex: 1,
  },
  playlistItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  activePlaylistItem: {
    backgroundColor: "#fff8dc",
  },
  playlistItemIcon: {
    marginRight: 10,
  },
  playlistItemText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  activePlaylistItemText: {
    fontWeight: "bold",
    color: "#8b0000",
  },
});
