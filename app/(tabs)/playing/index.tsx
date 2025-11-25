import { Progress } from "@/components/Progress";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useAudioPlayer } from "expo-audio";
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

const audioSource =
  "https://smmfhhuqiyskgpxdgyib.supabase.co/storage/v1/object/public/lantern/music/23.mp3";

const PlayingIndex = () => {
  const player = useAudioPlayer(audioSource);
  const [isFavourited, setIsFavourited] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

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
      player.play();
    } else {
      spinValue.stopAnimation();
      player.pause();
    }

    return () => animation?.stop();
  }, [isPlaying]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ fontSize: 14, fontWeight: 600 }}>NOW PLAYING</Text>

      <Animated.View
        style={[styles.albumCover, { transform: [{ rotate: spin }] }]}
      />

      <View className="flex flex-row justify-between items-center w-full">
        <View className="">
          <Text style={{ fontSize: 18, fontWeight: 600 }}>Read My Mind</Text>
          <Text style={{ fontSize: 14, fontWeight: 400, color: "#2A4755" }}>
            Neon Bloom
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

      <View className="w-full" style={{}}>
        <Progress value={50} />
        <View className="flex flex-row justify-between items-center mt-2">
          <Text style={{ color: "#2A4755" }}>0:00</Text>
          <Text style={{ color: "#2A4755" }}>3:21</Text>
        </View>
      </View>

      <View className="flex flex-row justify-around items-center w-full">
        <Feather name="shuffle" size={24} color="black" />
        <MaterialCommunityIcons name="skip-previous" size={28} color="black" />

        <TouchableOpacity
          onPress={() => setIsPlaying(!isPlaying)}
          style={styles.playBtn}
          className="rounded-full flex justify-center items-center"
        >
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
  },
});
