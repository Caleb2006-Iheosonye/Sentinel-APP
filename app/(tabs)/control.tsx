import { Colors } from "@/constants/theme";
import { useSettings } from "@/context/settings-context";
import { useToast } from "@/context/toast-context";

import Slider from "@react-native-community/slider";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const styles = StyleSheet.create({
  "top-bar": {
    flex: 1,
    //ustifyContent: "top",
    //alignItems: "left  ",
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
  const { ipAddress, port, theme } = useSettings();
  const [brightness, setBrightness] = useState(0);
  const value = (brightness / 255) * 100;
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
    showToast(`${label} ➡︎ ${displayOverride ?? state}`);
    console.log(`${label} ➡︎ ${displayOverride ?? state}`);
  }
  const colorScheme = useColorScheme();
  return (
    // remember to add coloring for when the button is pressed and hover feature on the card
    <ScrollView>
      <SafeAreaView
        style={[
          { paddingHorizontal: 8 },
          { flex: 1 },
          { backgroundColor: Colors[colorScheme ?? "light"].background },
          { paddingBottom: 50 },
        ]}
      >
        <Text
          style={[
            { fontSize: 20 },
            { fontWeight: "bold" },
            { color: Colors[colorScheme ?? "light"].text },
            { paddingBottom: 20 },
          ]}
        >
          Control
        </Text>
        <Text
          style={[
            { color: Colors[colorScheme ?? "light"].dim },
            { marginBottom: 8 },
          ]}
        >
          DOORS & VALVES
        </Text>
        <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
          <View
            style={{
              flex: 1,
              backgroundColor: Colors[colorScheme ?? "light"].card,
              borderRadius: 14,
              padding: 12,
              gap: 4,
            }}
          >
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Main Door
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_2
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(20, "Main Door", "Open")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Open
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(21, "Main Door", "Closed")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Close
                </Text>
              </TouchableOpacity>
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Back Door
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_2
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(22, "Back Door", "Open")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Open
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(23, "Back Door", "Closed")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Close
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View
          style={[
            { flexDirection: "row", gap: 8 },
            { width: "100%" },
            { marginTop: 8 },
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Gas Valve
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_3
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(24, "Gas Valve", "Open")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Open
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(25, "Gas Valve", "Closed")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Close
                </Text>
              </TouchableOpacity>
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Vent Fan
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_3
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(26, "Vent Fan", "ON")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  ON
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(27, "Vent Fan", "OFF")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  OFF
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Text
          style={[
            { color: Colors[colorScheme ?? "light"].dim },
            { marginTop: 8 },
            { marginBottom: 8 },
          ]}
        >
          APPLIANCES
        </Text>
        <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
          <View
            style={{
              flex: 1,
              backgroundColor: Colors[colorScheme ?? "light"].card,
              borderRadius: 14,
              padding: 12,
              gap: 4,
            }}
          >
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Kitchen Light
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_1
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(30, "Kitchen Light", "ON")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  ON
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(31, "Kitchen Light", "OFF")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  OFF
                </Text>
              </TouchableOpacity>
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Bedroom Light
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_1
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(32, "Bedroom Light", "ON")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  ON
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(33, "Bedroom Light", "OFF")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  OFF
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View
          style={[
            { flexDirection: "row", gap: 8 },
            { width: "100%" },
            { marginTop: 8 },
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Palor Light
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_1
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(34, "Palor Light", "ON")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  ON
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(35, "Palor light", "OFF")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  OFF
                </Text>
              </TouchableOpacity>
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Cooling Fan
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_1
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(38, "Cooling Fan", "ON")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  ON
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(39, "Cooling Fan", "OFF")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  OFF
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View
          style={[
            { flexDirection: "row", gap: 8 },
            { width: "100%" },
            { marginTop: 8 },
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Palor Blinds
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_1
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(42, "Palor Blinds", "Open")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Open
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(43, "Palor Blinds", "Closed")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Close
                </Text>
              </TouchableOpacity>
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Bedroom Blinds
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_1
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(40, "Bedroom Blinds", "Open")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Open
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(41, "Bedroom Blinds", "Closed")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  Close
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View
          style={[
            { flexDirection: "row", gap: 8 },
            { width: "100%" },
            { marginTop: 8 },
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
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              Outside Light
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: Colors[colorScheme ?? "light"].dim,
              }}
            >
              NODE_1
            </Text>

            <View style={[{ flexDirection: "row", gap: 8 }, { width: "100%" }]}>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(36, "Outside Light", "ON")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  ON
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  { flex: 1 },
                  { marginTop: 10 },
                  { borderWidth: 1 },
                  { borderColor: Colors[colorScheme ?? "light"].border },
                  {
                    backgroundColor: Colors[colorScheme ?? "light"].background,
                  },
                  { borderRadius: 14 },
                  { padding: 12 },
                ]}
                onPress={() => sendCommand(37, "Outside Light", "OFF")}
              >
                <Text
                  style={[
                    {
                      fontSize: 11,
                      fontWeight: "bold",
                      color: Colors[colorScheme ?? "light"].dim,
                    },
                  ]}
                >
                  OFF
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Text
          style={[
            { color: Colors[colorScheme ?? "light"].dim },
            { marginTop: 10 },
          ]}
        >
          CAMERA FLASH
        </Text>
        <View
          style={[
            {
              flex: 1,
              backgroundColor: Colors[colorScheme ?? "light"].card,
              borderRadius: 14,
              padding: 12,
            },
            { width: "100%" },
          ]}
        >
          <View style={{ flexDirection: "row" }}>
            <View>
              <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
                Brightness
              </Text>
            </View>
            <Text
              style={[
                { color: Colors[colorScheme ?? "light"].tint },
                { marginLeft: "auto" },
              ]}
            >
              {value.toFixed(0)}%
            </Text>
          </View>
          <View>
            <Slider
              style={[{ width: "100%", height: 40 }]}
              value={brightness}
              onValueChange={setBrightness}
              onSlidingComplete={(val) => {
                const rounded = Math.round(val);
                const pct = `${((rounded / 255) * 100).toFixed(0)}%`;
                sendCommand(28, "Flash", rounded, pct);
              }}
              minimumValue={0}
              maximumValue={255}
              minimumTrackTintColor={Colors[colorScheme ?? "light"].tint}
              maximumTrackTintColor={Colors[colorScheme ?? "light"].dim}
              thumbTintColor={Colors[colorScheme ?? "light"].tint}
            />
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
