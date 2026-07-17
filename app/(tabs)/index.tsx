import { Colors } from "@/constants/theme";
//import { useTheme } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const styles = StyleSheet.create({
  /*"top-bar": {
    flex: 1,
    //justifyContent: "center",
    alignItems: "flex-start",
  },*/
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fdfdfd",
  },
  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    //alignItems: "flex-start",
    paddingTop: 20,
    paddingHorizontal: 16,
    paddingBottom: 9,
    // backgroundColor: { light: "#1aa8d3", dark: "#13c3f8" },
    width: "100%",
  },
});

export default function HomeScreen() {
  //const { colors } = useTheme();
  const [status, setStatus] = useState("online");
  const colorScheme = useColorScheme();
  useEffect(() => {
    getDeviceStatus().then((status) => {
      console.log("devicestatus:", status);
      //setStatus(status);
    });
  }, []);
  async function getDeviceStatus() {
    const abortController = new AbortController();
    const timeoutId = setTimeout(() => {
      abortController.abort();
    }, 3000);
    try {
      const response = await fetch("http://192.168.4.1:8080", {
        signal: abortController.signal,
      });
      await response.json();
      setStatus("online");
    } catch (error) {
      console.error("Error fetching device status:", error);
      setStatus("offline");
    } finally {
      clearTimeout(timeoutId);
    }
  }

  if (status === "online") {
    console.log("Device is online");
  } else {
    console.log("Device is offline");
  }
  return (
    <SafeAreaView
      style={{
        backgroundColor: Colors[colorScheme ?? "light"].background,
      }}
    >
      <view>
        <View style={styles.navbar}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text
              style={[
                styles.text,
                { color: Colors[colorScheme ?? "light"].text },
              ]}
            >
              SENT
            </Text>
            <Text
              style={[
                styles.text,
                { color: Colors[colorScheme ?? "light"].tint },
              ]}
            >
              INEL
            </Text>
          </View>
          <Text
            style={[
              styles.text,
              {
                color: status === "online" ? "green" : "red",
                alignSelf: "flex-end",
              },
            ]}
          >
            {status}
          </Text>
        </View>
        <view
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <Text
            style={{ fontSize: 12, color: Colors[colorScheme ?? "light"].text }}
          >
            Home Intellingence
          </Text>
        </view>
        <view
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <Text
            style={{ fontSize: 16, color: Colors[colorScheme ?? "light"].text }}
          >
            ENVIRONMENTAL SENSORS
          </Text>
        </view>
        <view
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <Text
            style={{ fontSize: 16, color: Colors[colorScheme ?? "light"].text }}
          >
            RECENT ACTIVITY
          </Text>
        </view>
      </view>
    </SafeAreaView>
  );
}
