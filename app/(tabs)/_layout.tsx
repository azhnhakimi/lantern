import { AudioProvider } from "@/src/context/AudioProvider";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

const ICON_SIZE = 22;

const TabLayout = () => {
  return (
    <AudioProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#EE2B8C",
          tabBarInactiveTintColor: "#8796A9",
          animation: "shift",
          tabBarStyle: {
            backgroundColor: "#ffffff",
            borderColor: "#EE2B8C",
          },
          sceneStyle: {
            backgroundColor: "#F8F6F7",
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="home" size={ICON_SIZE} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: "Search",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="search" size={ICON_SIZE} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="playing"
          options={{
            title: "Playing",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="play-arrow" size={ICON_SIZE} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="playlist"
          options={{
            title: "Playlist",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons
                name="playlist-play"
                size={ICON_SIZE}
                color={color}
              />
            ),
          }}
        />
      </Tabs>
    </AudioProvider>
  );
};

export default TabLayout;
