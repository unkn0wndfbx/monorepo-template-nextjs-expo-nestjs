import { Button } from "@/atoms/Button";
import { Text, View } from "@/tw";
import { Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView
      className="flex w-full flex-col items-center justify-start overflow-hidden bg-background"
      style={{
        flex: 1,
      }}
    >
      <View className="w-full gap-4 p-4">
        <Text className="font-sans text-base leading-6 text-foreground">
          When you&apos;re ready, run
        </Text>
        <Button
          onPress={() => Alert.alert("Hello from your mobile app!")}
          variant="primary"
        >
          Get started
        </Button>
      </View>
    </SafeAreaView>
  );
}
