import { Ionicons } from "@expo/vector-icons";
import { Pressable, PressableProps } from "react-native";

const IconButton = ({
  onPress,
  icon,
  color,
  size,
}: PressableProps & {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  size: number;
}) => {
  return (
    <Pressable onPress={onPress}>
      <Ionicons name={icon} size={size} color={color} />
    </Pressable>
  );
};

export default IconButton;
