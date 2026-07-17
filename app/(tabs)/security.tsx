import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const styles = StyleSheet.create({
  "top-bar": {
    flex: 1,
    //ustifyContent: "top"   alignItems: "flex-start",             ",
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
export default function SecurityScreen() {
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
            {
              color: Colors[colorScheme ?? "light"].text,
              paddingTop: 20,
              paddingBottom: 25,
            },
          ]}
        >
          Security
        </Text>
        <Text
          style={[
            styles.text,
            {
              color: Colors[colorScheme ?? "light"].text,
              paddingTop: 20,
              paddingBottom: 25,
            },
          ]}
        >
          LAST VERIFICATION
        </Text>
        <Text
          style={[
            styles.text,
            {
              color: Colors[colorScheme ?? "light"].text,
              paddingTop: 20,
              paddingBottom: 25,
            },
          ]}
        >
          SYSTEM COMMANDS
        </Text>
        <Text
          style={[
            styles.text,
            {
              color: Colors[colorScheme ?? "light"].text,
              paddingTop: 20,
              paddingBottom: 25,
            },
          ]}
        >
          LIVE SNAPSHOT
        </Text>
      </View>
    </SafeAreaView>
  );
}
