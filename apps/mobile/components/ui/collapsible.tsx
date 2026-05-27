import { PropsWithChildren, useState } from "react";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { Pressable, Text, useCSSVariable, View } from "@/tw";

export function Collapsible({
  children,
  title,
}: PropsWithChildren & { title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const iconColor = useCSSVariable("--text-secondary") ?? "#60646c";

  return (
    <View>
      <Pressable
        className="flex-row items-center gap-1.5"
        onPress={() => setIsOpen((value) => !value)}
      >
        <IconSymbol
          name="chevron.right"
          size={18}
          weight="medium"
          color={iconColor}
          style={{ transform: [{ rotate: isOpen ? "90deg" : "0deg" }] }}
        />
        <Text className="text-base font-semibold leading-6 text-foreground">
          {title}
        </Text>
      </Pressable>
      {isOpen ? <View className="ml-6 mt-1.5">{children}</View> : null}
    </View>
  );
}
