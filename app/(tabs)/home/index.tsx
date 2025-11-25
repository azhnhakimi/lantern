import HomeAllContent from "@/components/HomeAllContent";
import HomeFavouriteContent from "@/components/HomeFavouriteContent";
import { useAudio } from "@/src/context/AudioProvider";
import { song } from "@/type/song";
import Entypo from "@expo/vector-icons/Entypo";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { fetchAllSongs } from "@/src/api/songs";

const HomeIndex = () => {
  const [tabValue, setTabValue] = useState("all");
  const [songs, setSongs] = useState<song[]>([]);
  const { activeUrl, toggleSong, isPlaying, play, pause } = useAudio();
  const activeSong = songs.find((s) => s.url === activeUrl) || null;

  useEffect(() => {
    fetchAllSongs().then((data) => {
      setSongs(data);
    });
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          onPress={() => setTabValue("all")}
          style={[
            styles.tabButton,
            { backgroundColor: tabValue === "all" ? "#EE2B8C" : "#ffffff" },
          ]}
        >
          <Text
            style={{
              color: tabValue === "all" ? "#ffffff" : "#8796A9",
              fontWeight: "600",
            }}
          >
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setTabValue("favourites")}
          style={[
            styles.tabButton,
            {
              backgroundColor:
                tabValue === "favourites" ? "#EE2B8C" : "#ffffff",
            },
          ]}
        >
          <Text
            style={{
              color: tabValue === "favourites" ? "#ffffff" : "#8796A9",
              fontWeight: "600",
            }}
          >
            Favourites
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setTabValue("playlists")}
          style={[
            styles.tabButton,
            {
              backgroundColor: tabValue === "playlists" ? "#EE2B8C" : "#ffffff",
            },
          ]}
        >
          <Text
            style={{
              color: tabValue === "playlists" ? "#ffffff" : "#8796A9",
              fontWeight: "600",
            }}
          >
            Playlists
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        {tabValue === "all" && (
          <HomeAllContent
            songs={songs}
            activeUrl={activeUrl}
            toggleSong={toggleSong}
          />
        )}
        {tabValue === "favourites" && <HomeFavouriteContent />}
        {tabValue === "playlists" && <Text>Playlists</Text>}
      </View>

      {activeSong && (
        <View style={styles.floatingPlayer}>
          <Text style={styles.songName}>
            {activeSong.name.replace(".mp3", "")}
          </Text>
          <TouchableOpacity onPress={() => (isPlaying ? pause() : play())}>
            {isPlaying ? (
              <Entypo name="controller-paus" size={24} color="#EE2B8C" />
            ) : (
              <Entypo name="controller-play" size={24} color="#EE2B8C" />
            )}
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default HomeIndex;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6F7",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    backgroundColor: "#ffffff",
    paddingVertical: 4,
    paddingHorizontal: 4,
    borderRadius: 8,
    gap: 4,
  },
  tabButton: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    paddingVertical: 6,
    borderRadius: 8,
  },
  contentContainer: { flex: 1, width: "100%" },
  floatingPlayer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  songName: { fontSize: 16, fontWeight: "700" },
});
