import { song } from "@/type/song";
import { FlashList } from "@shopify/flash-list";
import { View } from "react-native";
import SongPanel from "./SongPanel";

type HomeAllContentProps = {
  songs: song[];
  activeUrl: string | null;
  toggleSong: (url: string) => void;
};

const HomeAllContent = ({
  songs,
  activeUrl,
  toggleSong,
}: HomeAllContentProps) => {
  return (
    <View className="flex-1">
      <FlashList
        keyExtractor={(item) => item.url}
        data={songs}
        renderItem={({ item }) => (
          <SongPanel
            name={item.name}
            artist="Neon Bloom"
            url={item.url}
            isActive={activeUrl === item.url}
            onPress={() => toggleSong(item.url)}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HomeAllContent;
