import { mockSongs } from "@/data/songs";
import { FlashList } from "@shopify/flash-list";
import { View } from "react-native";
import SongPanel from "./SongPanel";

type SongProps = {
  name: string;
  artist: string;
  favourite: boolean;
};

const getFavourites = (songs: SongProps[]) =>
  songs.filter((song) => song.favourite);

const HomeFavouriteContent = () => {
  const favourites = getFavourites(mockSongs);
  return (
    <View className="flex-1">
      <FlashList
        data={favourites}
        renderItem={({ item }) => (
          <SongPanel name={item.name} artist={item.artist} url="" />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HomeFavouriteContent;
