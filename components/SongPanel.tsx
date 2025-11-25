import { generateGradient } from "@/lib/gradient";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type SongPanelProps = {
  name: string;
  artist?: string;
  url: string;
  isActive: boolean;
  onPress: () => void;
};

const SongPanel = ({
  name,
  artist = "",
  isActive,
  onPress,
}: SongPanelProps) => {
  const gradient = generateGradient();

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <LinearGradient
        colors={gradient.colors}
        start={gradient.start}
        end={gradient.end}
        style={styles.albumCover}
      />
      <View style={{ flex: 1 }}>
        <Text
          className="text-xl"
          style={{ fontWeight: 700, color: isActive ? "#EE2B8C" : "#000000" }}
        >
          {name.replace(".mp3", "")}
        </Text>
        <Text className="text-sm" style={{ color: "#8796A9" }}>
          {artist}
        </Text>
      </View>

      <TouchableOpacity
        style={{ marginRight: 6, padding: 6 }}
        className="rounded-full"
      >
        <FontAwesome6 name="ellipsis-vertical" size={20} color="#8796A9" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default SongPanel;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    marginBottom: 8,
    padding: 8,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  albumCover: {
    height: 50,
    aspectRatio: 1,
    borderRadius: 8,
  },
});
