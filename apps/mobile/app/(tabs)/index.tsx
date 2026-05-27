import { Platform } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { Image, Link, Text, View } from "@/tw";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerClassName="bg-[#A1CEDC] dark:bg-[#1D3D47]"
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          className="absolute bottom-0 left-0 h-[178px] w-[290px]"
        />
      }
    >
      <View className="flex-row items-center gap-2">
        <Text className="text-[32px] font-bold leading-8 text-foreground">
          Welcome!
        </Text>
        <HelloWave />
      </View>
      <View className="mb-2 gap-2">
        <Text className="text-xl font-bold text-foreground">
          Step 1: Try it
        </Text>
        <Text className="text-base leading-6 text-foreground">
          Edit <Text className="font-semibold">app/(tabs)/index.tsx</Text> to
          see changes. Press{" "}
          <Text className="font-semibold">
            {Platform.select({
              ios: "cmd + d",
              android: "cmd + m",
              web: "F12",
            })}
          </Text>{" "}
          to open developer tools.
        </Text>
      </View>
      <View className="mb-2 gap-2">
        <Link href="/modal">
          <Link.Trigger>
            <Text className="text-xl font-bold text-foreground">
              Step 2: Explore
            </Text>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction
              title="Action"
              icon="cube"
              onPress={() => alert("Action pressed")}
            />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert("Share pressed")}
            />
            <Link.Menu
              title="More"
              icon="ellipsis"
            >
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert("Delete pressed")}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <Text className="text-base leading-6 text-foreground">
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </Text>
      </View>
      <View className="mb-2 gap-2">
        <Text className="text-xl font-bold text-foreground">
          Step 3: Get a fresh start
        </Text>
        <Text className="text-base leading-6 text-foreground">
          {`When you're ready, run `}
          <Text className="font-semibold">npm run reset-project</Text> to get a
          fresh <Text className="font-semibold">app</Text> directory. This will
          move the current <Text className="font-semibold">app</Text> to{" "}
          <Text className="font-semibold">app-example</Text>.
        </Text>
      </View>
    </ParallaxScrollView>
  );
}
