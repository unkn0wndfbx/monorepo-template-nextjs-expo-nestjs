import { Platform } from "react-native";

import { Collapsible } from "@/components/ui/collapsible";
import { ExternalLink } from "@/components/external-link";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Image, Text, useCSSVariable, View } from "@/tw";

export default function TabTwoScreen() {
  const iconColor = useCSSVariable("--text-secondary") ?? "#808080";

  return (
    <ParallaxScrollView
      headerClassName="bg-[#D0D0D0] dark:bg-[#353636]"
      headerImage={
        <IconSymbol
          size={310}
          color={iconColor}
          name="chevron.left.forwardslash.chevron.right"
          style={{ position: "absolute", bottom: -90, left: -35 }}
        />
      }
    >
      <View className="flex-row gap-2">
        <Text className="font-sans text-[32px] font-bold leading-8 text-foreground">
          Explore
        </Text>
      </View>
      <Text className="text-base leading-6 text-foreground">
        This app includes example code to help you get started.
      </Text>
      <Collapsible title="File-based routing">
        <Text className="text-base leading-6 text-foreground">
          This app has two screens:{" "}
          <Text className="font-semibold">app/(tabs)/index.tsx</Text> and{" "}
          <Text className="font-semibold">app/(tabs)/explore.tsx</Text>
        </Text>
        <Text className="text-base leading-6 text-foreground">
          The layout file in{" "}
          <Text className="font-semibold">app/(tabs)/_layout.tsx</Text> sets up
          the tab navigator.
        </Text>
        <ExternalLink href="https://docs.expo.dev/router/introduction">
          <Text className="text-base leading-[30px] text-link">Learn more</Text>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Android, iOS, and web support">
        <Text className="text-base leading-6 text-foreground">
          You can open this project on Android, iOS, and the web. To open the
          web version, press <Text className="font-semibold">w</Text> in the
          terminal running this project.
        </Text>
      </Collapsible>
      <Collapsible title="Images">
        <Text className="text-base leading-6 text-foreground">
          For static images, you can use the{" "}
          <Text className="font-semibold">@2x</Text> and{" "}
          <Text className="font-semibold">@3x</Text> suffixes to provide files
          for different screen densities
        </Text>
        <Image
          source={require("@/assets/images/react-logo.png")}
          className="h-[100px] w-[100px] self-center"
        />
        <ExternalLink href="https://reactnative.dev/docs/images">
          <Text className="text-base leading-[30px] text-link">Learn more</Text>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Light and dark mode">
        <Text className="text-base leading-6 text-foreground">
          This app uses shared design tokens from{" "}
          <Text className="font-semibold">@repo/styles</Text> with Tailwind
          classes. Colors adapt automatically in light and dark mode.
        </Text>
        <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
          <Text className="text-base leading-[30px] text-link">Learn more</Text>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Animations">
        <Text className="text-base leading-6 text-foreground">
          This template includes an example of an animated component. The{" "}
          <Text className="font-semibold">components/HelloWave.tsx</Text>{" "}
          component uses the powerful{" "}
          <Text className="font-semibold font-mono">
            react-native-reanimated
          </Text>{" "}
          library to create a waving hand animation.
        </Text>
        {Platform.select({
          ios: (
            <Text className="text-base leading-6 text-foreground">
              The{" "}
              <Text className="font-semibold">
                components/ParallaxScrollView.tsx
              </Text>{" "}
              component provides a parallax effect for the header image.
            </Text>
          ),
        })}
      </Collapsible>
    </ParallaxScrollView>
  );
}
