import { supabase } from "@/lib/supabase";

const BUCKET_NAME = "lantern";

export const fetchAllSongs = async () => {
  const { data: songs, error } = await supabase
    .from("songs")
    .select("*")
    .order("name");

  if (error) {
    console.error("Error fetching songs:", error);
    return [];
  }

  const songsWithUrls = songs.map((song) => {
    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET_NAME).getPublicUrl(song.path);

    return {
      ...song,
      url: publicUrl,
    };
  });

  return songsWithUrls;
};
