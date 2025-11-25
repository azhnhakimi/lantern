import { useAudioPlayer } from "expo-audio";
import { Button, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const audioSource = require("@/assets/songs/Read My Mind.mp3");

const HomeIndex = () => {
  const player = useAudioPlayer(audioSource);

  return (
    <SafeAreaView style={styles.container}>
      <Button title="Play Sound" onPress={() => player.play()} />
      <Button
        title="Replay Sound"
        onPress={() => {
          player.seekTo(0);
          player.play();
        }}
      />
    </SafeAreaView>
  );
};

export default HomeIndex;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6F7",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
});
