import RNAnimated from "react-native-reanimated";
import { Text, View } from "react-native-css/components";

export const Animated = {
  ...RNAnimated,
  View: RNAnimated.createAnimatedComponent(View),
  Text: RNAnimated.createAnimatedComponent(Text),
};
