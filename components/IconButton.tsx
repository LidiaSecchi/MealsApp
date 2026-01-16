import { Ionicons } from "@expo/vector-icons";
import { Pressable, PressableProps } from "react-native";

const IconButton = ({ onPress }: PressableProps) => {
  return (
    <Pressable onPress={onPress}>
      <Ionicons name="heart-outline" size={24} color="white" />
    </Pressable>
  );
};

export default IconButton;
