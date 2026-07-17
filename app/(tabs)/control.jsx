import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-web";
const styles = StyleSheet.create({
  "top-bar": {
    flex: 1,
    //ustifyContent: "top",
    alignItems: "left  ",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fdfdfd",
  },
  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
    // backgroundColor: { light: "#1aa8d3", dark: "#13c3f8" },
  },
});
export default function ControlScreen() {
  const colorScheme = useColorScheme();
  return (
    <SafeAreaView
      style={{
        backgroundColor: Colors[colorScheme ?? "light"].background,
      }}
    >
      <View>
        <Text
          style={[
            styles.text,
            { color: Colors[colorScheme ?? "light"].text },
            { paddingTop: 20 },
            { paddingBottom: 25 },
          ]}
        >
          Control
        </Text>
        <Text
          style={[
            styles.text,
            { color: Colors[colorScheme ?? "light"].text },
            { paddingTop: 20 },
            { paddingBottom: 25 },
          ]}
        >
          DOORS & VALVES
        </Text>
        <Text
          style={[
            styles.text,
            { color: Colors[colorScheme ?? "light"].text },
            { paddingTop: 20 },
            { paddingBottom: 25 },
          ]}
        >
          APPLIANCES
        </Text>
        <Text
          style={[
            styles.text,
            { color: Colors[colorScheme ?? "light"].text },
            { paddingTop: 20 },
            { paddingBottom: 25 },
          ]}
        >
          CAMERA FLASH
        </Text>
      </View>
    </SafeAreaView>
  );
}
