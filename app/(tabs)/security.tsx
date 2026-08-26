import { Colors } from "@/constants/theme";
import { useSettings } from "@/context/settings-context";
import { useToast } from "@/context/toast-context";
import { useEffect, useRef, useState } from "react";

import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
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
  const [lightboxOpen, setLightboxOpen] = useState(false);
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
    showToast(`${label} ➡︎ ${displayOverride ?? state}`);
    console.log(`${label} ➡︎ ${displayOverride ?? state}`);
  }
  const [nodeData, setNodeData] = useState({
    n4: 0,
    face: "Unknown|0%|-",
    img: "",
  });
  const [snapshotTs, setSnapshotTs] = useState(Date.now());
  const [faceImgTs, setFaceImgTs] = useState(Date.now());
  const prevImgRef = useRef(nodeData.img);
  useEffect(() => {
    const poll = () => {
      fetch(`http://${ipAddress}:${port}/api/status`, { cache: "no-store" })
        .then((response) => response.json())
        .then((data) => {
          console.log("Device status:", data);
          setNodeData(data);
          setSnapshotTs(Date.now()); // forces /snapshot.jpg to refresh each poll
          if (data.img !== prevImgRef.current) {
            prevImgRef.current = data.img;
            setFaceImgTs(Date.now()); // face card only refreshes on a real new photo
          }
        })
        .catch(() => {
          //console.error("Error fetching device status");
        });
    };
    poll();
    const interval = setInterval(poll, 3000);
    return () => clearInterval(interval);
  }, [ipAddress, port]);
  const [name, confidence, location] = nodeData?.face?.split("|") ?? [
    "Unknown",
    "0%",
    "-",
  ];
  var accessState = "";
  if (name == "Unknown" || name == "API error" || name == "Camera error") {
    accessState = "ACCESS DENIED";
  } else {
    accessState = "ACCESS GRANTED";
  }

  function face_verify() {
    switch (nodeData.n4) {
      case 0:
        return (
          <View
            style={{
              gap: 5,
            }}
          >
            <View>
              <Text
                style={{
                  fontWeight: "bold",
                  color: Colors[colorScheme ?? "light"].dim,
                }}
              >
                Camera is unavialable
              </Text>
            </View>
            <View>
              <Text
                style={{
                  fontSize: 11,
                  color: Colors[colorScheme ?? "light"].dim,
                }}
              >
                Confidence: {confidence} • {location}
              </Text>
            </View>
            <View
              style={[
                { borderRadius: 14 },
                { backgroundColor: Colors[colorScheme ?? "light"].sageDim },
              ]}
            >
              <Text
                style={{
                  fontSize: 10,
                  color: Colors[colorScheme ?? "light"].sage,
                  padding: 8,
                }}
              >
                Status: -
              </Text>
            </View>
          </View>
        );
      case 1:
        if (name == "Unknown") {
          return (
            <View
              style={{
                gap: 5,
              }}
            >
              <View>
                <Text
                  style={{
                    fontWeight: "bold",
                    color: Colors[colorScheme ?? "light"].rust,
                  }}
                >
                  Intruder detected
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 11,
                    color: Colors[colorScheme ?? "light"].dim,
                  }}
                >
                  Confidence: {confidence} • {location}
                </Text>
              </View>
              <View
                style={[
                  { borderRadius: 14 },
                  { backgroundColor: Colors[colorScheme ?? "light"].rustDim },
                ]}
              >
                <Text
                  style={{
                    fontSize: 10,
                    color: Colors[colorScheme ?? "light"].rust,
                  }}
                >
                  Status: {accessState}
                </Text>
              </View>
            </View>
          );
        } else if (name == "API error" || name == "Camera error") {
          return (
            <View
              style={{
                gap: 5,
              }}
            >
              <View>
                <Text
                  style={{
                    fontWeight: "bold",
                    color: Colors[colorScheme ?? "light"].rustDim,
                  }}
                >
                  Connection error
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 11,
                    color: Colors[colorScheme ?? "light"].dim,
                  }}
                >
                  Confidence: {confidence} • {location}
                </Text>
              </View>
              <View
                style={[
                  { borderRadius: 14 },
                  { backgroundColor: Colors[colorScheme ?? "light"].sageDim },
                ]}
              >
                <Text
                  style={{
                    fontSize: 10,
                    color: Colors[colorScheme ?? "light"].sage,
                  }}
                >
                  Status: -
                </Text>
              </View>
            </View>
          );
        } else {
          return (
            <View
              style={{
                gap: 5,
              }}
            >
              <View>
                <Text
                  style={{
                    fontWeight: "bold",
                    color: Colors[colorScheme ?? "light"].rustDim,
                  }}
                >
                  {name}
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 11,
                    color: Colors[colorScheme ?? "light"].dim,
                  }}
                >
                  Confidence: {confidence} • {location}
                </Text>
              </View>
              <View
                style={[
                  { borderRadius: 14 },
                  { backgroundColor: Colors[colorScheme ?? "light"].sageDim },
                ]}
              >
                <Text
                  style={{
                    fontSize: 10,
                    color: Colors[colorScheme ?? "light"].sage,
                  }}
                >
                  Status: {accessState}
                </Text>
              </View>
            </View>
          );
        }
      default:
        return null;
    }
  }
  const insets = useSafeAreaInsets();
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
      </View>
      <View>
        <Text
          style={[
            {
              color: Colors[colorScheme ?? "light"].text,
            },
          ]}
        >
          LAST VERIFICATION
        </Text>
      </View>
      <View>
        <View
          style={[
            { padding: 10 },
            { backgroundColor: Colors[colorScheme ?? "light"].sageDim },
            { flexDirection: "row" },
            { width: "100%" },
            { borderRadius: 14 },
            { gap: 10 },
          ]}
        >
          <View
            style={{
              flex: 0.2,
              gap: 4,
              justifyContent: "center",
            }}
          >
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 10,
                backgroundColor: Colors[colorScheme ?? "light"].card,
                overflow: "hidden",
              }}
            >
              {nodeData.img ? (
                <Image
                  source={{
                    uri: `${nodeData.img}${nodeData.img.includes("?") ? "&" : "?"}t=${faceImgTs}`,
                  }}
                  style={{ width: "100%", height: "100%" }}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontSize: 50 }}>{"\u{1F464}"}</Text>
                </View>
              )}
            </View>
          </View>
          <View
            style={{
              flex: 1,
              gap: 4,
            }}
          >
            {face_verify()}
          </View>
        </View>
      </View>
      <View>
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
      </View>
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
            backgroundColor: Colors[colorScheme ?? "light"].rustDim,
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
              color: Colors[colorScheme ?? "light"].rust,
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
      <View>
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

      <TouchableOpacity
        style={{ flex: 0.75 }}
        onPress={() => setLightboxOpen(true)}
      >
        {nodeData.n4 ? (
          <Image
            source={{
              uri: `http://${ipAddress}:${port}/snapshot.jpg?t=${snapshotTs}`,
            }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        ) : (
          <View
            style={[
              { borderRadius: 14 },
              { backgroundColor: Colors[colorScheme ?? "light"].card },
              { flex: 1 },
              { alignItems: "center" },
              { justifyContent: "center" },
            ]}
          >
            <Text style={[{ color: Colors[colorScheme ?? "light"].dim }]}>
              Snapshot preview
            </Text>
          </View>
        )}
      </TouchableOpacity>
      <Modal
        visible={lightboxOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setLightboxOpen(false)}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.9)",
            justifyContent: "center",
            alignItems: "center",
          }}
          activeOpacity={1}
          onPress={() => setLightboxOpen(false)}
        >
          <TouchableOpacity
            style={{
              position: "absolute",
              top: insets.top,
              right: 20,
              zIndex: 10,
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: "rgba(255,255,255,0.15)",
              alignItems: "center",
              justifyContent: "center",
            }}
            onPress={() => setLightboxOpen(false)}
          >
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
              ✕
            </Text>
          </TouchableOpacity>

          {nodeData.n4 ? (
            <Image
              source={{
                uri: `http://${ipAddress}:${port}/snapshot.jpg?t=${snapshotTs}`,
              }}
              style={{ width: "100%", height: "70%" }}
              resizeMode="contain"
            />
          ) : (
            <Text style={{ color: "#888" }}>Camera unavailable</Text>
          )}
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}
