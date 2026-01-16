import { useEffect, useState } from "react";
import {
  View,
  Pressable,
  Text,
  StyleSheet,
  useWindowDimensions,
  Platform,
  PressableProps,
} from "react-native";
// import { useNavigation } from "@react-navigation/native";

const CategoryGridTile = ({
  title,
  color,
  onPress,
  ...restPressableProps
}: {
  title: string;
  color: string;
} & PressableProps) => {
  //   const navigation = useNavigation();
  const [ratioWindow, setRatioWindow] = useState(1);
  const { width, height } = useWindowDimensions();

  useEffect(() => {
    setRatioWindow(width / height);
  }, [width, height]);

  return (
    <View
      style={[
        styles.container,
        {
          height: ratioWindow > 1 ? height / 2 : height / 5,
        },
      ]}
    >
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        android_ripple={{ color: "#DEDEDE", foreground: true }}
        onPress={onPress}
        {...restPressableProps}
      >
        <View style={[styles.innerContainer, { backgroundColor: color }]}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
};

export default CategoryGridTile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16,
    height: 150,
    borderRadius: 8,
    elevation: 4,
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 4,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
  },
  button: {
    flex: 1,
  },
  buttonPressed: {
    opacity: 0.5,
  },
  innerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
  },
});
