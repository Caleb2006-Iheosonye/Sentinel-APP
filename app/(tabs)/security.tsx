import { Colors } from "@/constants/theme";
import { useSettings } from "@/context/settings-context";
import { useToast } from "@/context/toast-context";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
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
  const { ipAddress, port, theme } = useSettings();
  const colorScheme = useColorScheme();
  const { showToast } = useToast();
  async function sendCommand(
    pin: number,
    label: string,
    state: string | number,
    displayOverride?: string,
  ) {
    fetch(`http://${ipAddress}:${port}/blynk?pin=V${pin}&val=${state}`, {
      method: "GET",
    }).catch((error) => {
      // console.error("Error sending command:", error);
    });
    showToast(`${label} → ${displayOverride ?? state}`);
    console.log(`${label} → ${displayOverride ?? state}`);
  }
  return (
    <SafeAreaView
      style={[
        { flex: 1 },
        { paddingHorizontal: 8 },
        { backgroundColor: Colors[colorScheme ?? "light"].background },
      ]}
    >
      <View>
        <Text
          style={[
            { fontSize: 20 },
            { fontWeight: "bold" },
            { color: Colors[colorScheme ?? "light"].text },
            { paddingBottom: 20 },
          ]}
        >
          Security
        </Text>
        <Text
          style={[
            {
              color: Colors[colorScheme ?? "light"].text,
            },
          ]}
        >
          LAST VERIFICATION
        </Text>
        <Text
          style={[
            {
              color: Colors[colorScheme ?? "light"].text,
              marginTop: 10,
            },
          ]}
        >
          SYSTEM COMMANDS
        </Text>
        <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: Colors[colorScheme ?? "light"].card,
              borderRadius: 14,
              padding: 12,
              alignItems: "center",
              gap: 4,
            }}
            onPress={() => sendCommand(11, "Manual Verify", "Face++")}
          >
            <Text style={{ fontSize: 18 }}></Text>
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 11,
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Manual Verify
            </Text>
            <Text
              style={{
                fontSize: 9,

                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_4Face++
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: Colors[colorScheme ?? "light"].rust,
              borderRadius: 14,
              padding: 12,
              alignItems: "center",
              gap: 4,
            }}
            onPress={() => sendCommand(15, "Lockdown", "All Node ")}
          >
            <Text style={{ fontSize: 18 }}></Text>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Lockdown
            </Text>
            <Text
              style={{
                fontSize: 9,

                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              All nodes
            </Text>
          </TouchableOpacity>
        </View>

        <Text
          style={[
            {
              color: Colors[colorScheme ?? "light"].text,
              marginTop: 10,
            },
          ]}
        >
          LIVE SNAPSHOT
        </Text>
      </View>
    </SafeAreaView>
  );
}
