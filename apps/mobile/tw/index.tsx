import { Link as RouterLink } from "expo-router";
import React from "react";
import Animated from "react-native-reanimated";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableHighlight,
  View,
  Image,
} from "react-native-css/components";
import { useCssElement, useNativeVariable } from "react-native-css";

export {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  TouchableHighlight,
  Image,
};

export const Link = (
  props: React.ComponentProps<typeof RouterLink> & { className?: string },
) => {
  return useCssElement(RouterLink, props, { className: "style" });
};

Link.Trigger = RouterLink.Trigger;
Link.Menu = RouterLink.Menu;
Link.MenuAction = RouterLink.MenuAction;
Link.Preview = RouterLink.Preview;

export const useCSSVariable =
  process.env.EXPO_OS !== "web"
    ? useNativeVariable
    : (variable: string) => `var(${variable})`;

export const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);
