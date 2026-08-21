import { StyleSheet, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
//import { useTheme } from '@react-navigation/native';
import { Colors } from "@/constants/theme";
import { useSettings } from "@/context/settings-context";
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
export default function HistoryScreen() {
  const { ipAddress, port, theme } = useSettings();
  const colorScheme = useColorScheme();
  //const { colors } = useTheme();
  return (
    <SafeAreaView
      style={[
        { paddingHorizontal: 8 },
        { flex: 1 },
        { backgroundColor: Colors[colorScheme ?? "light"].background },
      ]}
    >
      <View>
        <Text
          style={[styles.text, { color: Colors[colorScheme ?? "light"].text }]}
        >
          History
        </Text>
      </View>
    </SafeAreaView>
  );
}
