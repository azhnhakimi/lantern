import { Progress } from "@/components/Progress";
import { useAudio } from "@/src/context/AudioProvider";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PlayingIndex = () => {
  const [isFavourited, setIsFavourited] = useState(true);
  const { activeUrl, player, isPlaying, play, pause } = useAudio();
  const songName = activeUrl
    ? decodeURIComponent(activeUrl.split("/").pop() || "")
    : "Nothing playing";

  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let animation: Animated.CompositeAnimation;
    if (isPlaying) {
      animation = Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 6000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );
      animation.start();
    } else {
      spinValue.stopAnimation();
    }
    return () => animation?.stop();
  }, [isPlaying]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const handlePlayPause = () => {
    if (!activeUrl) return;
    if (isPlaying) pause();
    else play();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ fontSize: 14, fontWeight: 600 }}>NOW PLAYING</Text>

      <Animated.View
        style={[styles.albumCover, { transform: [{ rotate: spin }] }]}
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <View>
          <Text style={{ fontSize: 18, fontWeight: 600 }}>
            {songName.replace(".mp3", "")}
          </Text>
          <Text style={{ fontSize: 14, fontWeight: 400, color: "#2A4755" }}>
            Unknown Artist
          </Text>
        </View>
        <TouchableOpacity onPress={() => setIsFavourited(!isFavourited)}>
          {isFavourited ? (
            <Entypo name="heart" size={26} color="#EE2B8C" />
          ) : (
            <Entypo name="heart-outlined" size={26} color="#EE2B8C" />
          )}
        </TouchableOpacity>
      </View>

      <View style={{ width: "100%" }}>
        <Progress value={50} />
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 8,
          }}
        >
          <Text style={{ color: "#2A4755" }}>0:00</Text>
          <Text style={{ color: "#2A4755" }}>3:21</Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Feather name="shuffle" size={24} color="black" />
        <MaterialCommunityIcons name="skip-previous" size={28} color="black" />
        <TouchableOpacity onPress={handlePlayPause} style={styles.playBtn}>
          {!isPlaying ? (
            <Entypo name="controller-play" size={24} color="white" />
          ) : (
            <FontAwesome6 name="pause" size={24} color="white" />
          )}
        </TouchableOpacity>
        <MaterialCommunityIcons name="skip-next" size={28} color="black" />
        <MaterialIcons name="loop" size={24} color="black" />
      </View>
    </SafeAreaView>
  );
};

export default PlayingIndex;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDCEDD",
    justifyContent: "space-around",
    alignItems: "center",
    padding: 12,
  },
  albumCover: {
    backgroundColor: "#b86bff",
    width: "80%",
    maxWidth: 500,
    aspectRatio: 1,
    borderRadius: 16,
  },
  playBtn: {
    backgroundColor: "#EE2B8C",
    padding: 12,
    aspectRatio: 1,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 999,
  },
});
