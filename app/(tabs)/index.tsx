import { Colors } from "@/constants/theme";
//import { useTheme } from "@react-navigation/native";
import { useSettings } from "@/context/settings-context";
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
    //justifyContent: "space-between",
    //alignItems: "flex-start",
    //paddingTop: 20,
    //paddingHorizontal: 16,
    //paddingBottom: 9,
    // backgroundColor: { light: "#1aa8d3", dark: "#13c3f8" },
    width: "100%",
  },
});

export default function HomeScreen() {
  //const { colors } = useTheme();
  const { ipAddress, port, theme } = useSettings();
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
      const response = await fetch(`http://${ipAddress}:${port}/api/status`, {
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
  const lpgValue = 120;
  const lpgMax = 1000;
  const lpgPercent = (lpgValue / lpgMax) * 100;
  return (
    <SafeAreaView
      style={[
        { paddingHorizontal: 8 },
        { flex: 1 },
        { backgroundColor: Colors[colorScheme ?? "light"].background },
      ]}
    >
      <View style={{ flexDirection: "row" }}>
        <View
          style={[
            {
              flexDirection: "row",
              alignItems: "center",
              width: "100%",
            },
            { flex: 1 },
          ]}
        >
          <Text
            style={[
              { fontSize: 20 },
              { fontWeight: "bold" },
              { color: Colors[colorScheme ?? "light"].text },
            ]}
          >
            SENT
          </Text>
          <Text
            style={[
              { fontSize: 20 },
              { fontWeight: "bold" },
              { color: Colors[colorScheme ?? "light"].tint },
            ]}
          >
            INEL
          </Text>
        </View>
        <Text
          style={[
            { fontSize: 20 },
            { fontWeight: "bold" },
            {
              color: status === "online" ? "green" : "red",
            },
          ]}
        >
          {status}
        </Text>
      </View>

      <View
        style={{
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <Text
          style={{ fontSize: 12, color: Colors[colorScheme ?? "light"].text }}
        >
          Home Intellingence
        </Text>
        <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
          <View
            style={{
              flex: 1,
              backgroundColor: Colors[colorScheme ?? "light"].card,
              borderRadius: 14,
              padding: 12,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 18 }}>-</Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              SECURITY
            </Text>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].sage,
              }}
            >
              CLEAR
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: Colors[colorScheme ?? "light"].card,
              borderRadius: 14,
              padding: 12,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 18 }}>-</Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              GAS/SMOKE
            </Text>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].sage,
              }}
            >
              SAFE
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: Colors[colorScheme ?? "light"].card,
              borderRadius: 14,
              padding: 12,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 18 }}>-</Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              MOTION
            </Text>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].sage,
              }}
            >
              ACTIVE
            </Text>
          </View>
        </View>
      </View>
      <View>
        <Text
          style={{ fontSize: 16, color: Colors[colorScheme ?? "light"].text }}
        >
          ENVIRONMENTAL SENSORS
        </Text>
      </View>
      <View
        style={[
          { flexDirection: "row", gap: 8 },
          { width: "100%" },
          { padding: 8 },
        ]}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: Colors[colorScheme ?? "light"].card,
            borderRadius: 14,
            padding: 12,
            gap: 4,
          }}
        >
          <View>
            <View style={[{ flexDirection: "row" }]}>
              <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                LPG
              </Text>
              <View
                style={[
                  { flexDirection: "row" },
                  { marginLeft: "auto" },
                  { gap: 2 },
                ]}
              >
                <Text
                  style={[
                    { color: Colors[colorScheme ?? "light"].text },
                    { fontWeight: "bold" },
                  ]}
                >
                  120
                </Text>
                <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                  ppm
                </Text>
              </View>
            </View>
          </View>
          <View
            style={{
              height: 3,
              backgroundColor: Colors[colorScheme ?? "light"].border,
              borderRadius: 2,
              marginTop: 4,
            }}
          >
            <View
              style={{
                height: 3,
                width: `${lpgPercent}%`,
                backgroundColor: Colors[colorScheme ?? "light"].tint,
                borderRadius: 2,
              }}
            />
          </View>
          <View>
            <View style={[{ flexDirection: "row" }]}>
              <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                CH4
              </Text>
              <View
                style={[
                  { flexDirection: "row" },
                  { marginLeft: "auto" },
                  { gap: 2 },
                ]}
              >
                <Text
                  style={[
                    { color: Colors[colorScheme ?? "light"].text },
                    { fontWeight: "bold" },
                  ]}
                >
                  120
                </Text>
                <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                  ppm
                </Text>
              </View>
            </View>
            <View
              style={{
                height: 3,
                backgroundColor: Colors[colorScheme ?? "light"].border,
                borderRadius: 2,
                marginTop: 4,
              }}
            >
              <View
                style={{
                  height: 3,
                  width: `${lpgPercent}%`,
                  backgroundColor: Colors[colorScheme ?? "light"].tint,
                  borderRadius: 2,
                }}
              />
            </View>
          </View>
        </View>

        <View
          style={{
            flex: 1,
            backgroundColor: Colors[colorScheme ?? "light"].card,
            borderRadius: 14,
            padding: 12,
            gap: 4,
          }}
        >
          <View>
            <View style={[{ flexDirection: "row" }]}>
              <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                Smoke
              </Text>
              <View
                style={[
                  { flexDirection: "row" },
                  { marginLeft: "auto" },
                  { gap: 2 },
                ]}
              >
                <Text
                  style={[
                    { color: Colors[colorScheme ?? "light"].text },
                    { fontWeight: "bold" },
                  ]}
                >
                  120
                </Text>
                <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                  ppm
                </Text>
              </View>
            </View>
            <View
              style={{
                height: 3,
                backgroundColor: Colors[colorScheme ?? "light"].border,
                borderRadius: 2,
                marginTop: 4,
              }}
            >
              <View
                style={{
                  height: 3,
                  width: `${lpgPercent}%`,
                  backgroundColor: Colors[colorScheme ?? "light"].tint,
                  borderRadius: 2,
                }}
              />
            </View>
          </View>
          <View>
            <View style={[{ flexDirection: "row" }]}>
              <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                H2
              </Text>
              <View
                style={[
                  { flexDirection: "row" },
                  { marginLeft: "auto" },
                  { gap: 2 },
                ]}
              >
                <Text
                  style={[
                    { color: Colors[colorScheme ?? "light"].text },
                    { fontWeight: "bold" },
                  ]}
                >
                  120
                </Text>
                <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                  ppm
                </Text>
              </View>
            </View>
          </View>
          <View
            style={{
              height: 3,
              backgroundColor: Colors[colorScheme ?? "light"].border,
              borderRadius: 2,
              marginTop: 4,
            }}
          >
            <View
              style={{
                height: 3,
                width: `${lpgPercent}%`,
                backgroundColor: Colors[colorScheme ?? "light"].tint,
                borderRadius: 2,
              }}
            />
          </View>
        </View>
      </View>
      <Text
        style={{ fontSize: 16, color: Colors[colorScheme ?? "light"].text }}
      >
        RECENT ACTIVITY
      </Text>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      ></View>
    </SafeAreaView>
  );
}
