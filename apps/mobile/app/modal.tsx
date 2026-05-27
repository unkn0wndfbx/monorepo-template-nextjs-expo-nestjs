import { Link, Text, View } from "@/tw";

export default function ModalScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background p-5">
      <Text className="text-[32px] font-bold leading-8 text-foreground">
        This is a modal
      </Text>
      <Link
        href="/"
        dismissTo
        className="mt-4 py-4"
      >
        <Text className="text-base leading-[30px] text-link">
          Go to home screen
        </Text>
      </Link>
    </View>
  );
}
