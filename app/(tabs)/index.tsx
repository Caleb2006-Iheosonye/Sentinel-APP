import { Colors } from "@/constants/theme";
import { useSettings } from "@/context/settings-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fdfdfd",
  },
  navbar: {
    flexDirection: "row",
    width: "100%",
  },
});

type SentinelEvent = { t: string; lvl: 0 | 1 | 2; msg: string };
type StoredEvent = SentinelEvent & { capturedAt: number; session: number };

const ACTION_PREFIXES = ["OVERRIDE:", "REMOTE:", "VOICE:"];

function classify(msg: string): "action" | "sensor" {
  return ACTION_PREFIXES.some((p) => msg.startsWith(p)) ? "action" : "sensor";
}

function stripPrefix(msg: string): string {
  const prefix = ACTION_PREFIXES.find((p) => msg.startsWith(p));
  return prefix ? msg.slice(prefix.length).trim() : msg;
}

function levelColor(lvl: 0 | 1 | 2, colorScheme: "light" | "dark") {
  if (lvl === 2) return Colors[colorScheme].rust;
  if (lvl === 1) return Colors[colorScheme].rust ?? Colors[colorScheme].tint;
  return Colors[colorScheme].sage;
}

function useRecentActivity(limit = 10) {
  const [data, setData] = useState<StoredEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadHistory() {
      const STORAGE_KEY = "sentinel_history_events";
      setLoading(true);
      setError(null);
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) {
          if (!cancelled) setData([]);
          return;
        }
        const parsed: StoredEvent[] = JSON.parse(raw);
        const sorted = [...parsed].sort((a, b) => b.capturedAt - a.capturedAt);
        if (!cancelled) setData(sorted.slice(0, limit));
      } catch (e) {
        if (!cancelled) setError("Couldn't load recent activity.");
        console.error("useRecentActivity parse error:", e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadHistory();
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return { data, loading, error };
}

export default function HomeScreen() {
  const { ipAddress, port, resolvedScheme } = useSettings();

  const c = Colors[resolvedScheme];

  const [status, setStatus] = useState("online");
  const {
    data: recentActivity,
    loading: activityLoading,
    error: activityError,
  } = useRecentActivity(10);

  useEffect(() => {
    getDeviceStatus().then((status) => {
      console.log("devicestatus:", status);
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

  const [node_data, setdata] = useState({
    lpg: 0,
    ch4: 0,
    smoke: 0,
    h2: 0,
    gas: 0,
    sec: 0,
    pir: 0,
    n2: 0,
    n3: 0,
    n4: 0,
  });
  useEffect(() => {
    const poll = () => {
      fetch(`http://${ipAddress}:${port}/api/status`, { cache: "no-store" })
        .then((response) => response.json())
        .then((data) => {
          setdata(data);
        })
        .catch(() => {});
    };
    poll();
    const interval = setInterval(poll, 1000);
    return () => clearInterval(interval);
  }, [ipAddress, port]);

  const lpgMax = 1000;
  const lpgPercent = (node_data.lpg / lpgMax) * 100;
  const smokeMax = 1000;
  const smokePercent = (node_data.smoke / smokeMax) * 100;
  const h2Max = 1000;
  const h2Percent = (node_data.h2 / h2Max) * 100;
  const ch4Max = 1000;
  const ch4Percent = (node_data.ch4 / ch4Max) * 100;

  return (
    <SafeAreaView style={[{ flex: 1 }, { backgroundColor: c.background }]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View
            style={[
              { flexDirection: "row", alignItems: "center", width: "100%" },
              { flex: 1 },
            ]}
          >
            <Text
              style={[
                { fontSize: 20 },
                { fontWeight: "bold" },
                { color: c.text },
              ]}
            >
              SENT
            </Text>
            <Text
              style={[
                { fontSize: 20 },
                { fontWeight: "bold" },
                { color: c.tint },
              ]}
            >
              INEL
            </Text>
          </View>
          <View style={[{ flexDirection: "row" }, { gap: 10 }]}>
            <View style={{ alignItems: "center" }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: node_data.n2 === 1 ? "green" : "red",
                  borderRadius: 5,
                }}
              />
              <Text style={{ color: c.dim }}>n2</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: node_data.n3 === 1 ? "green" : "red",
                  borderRadius: 5,
                }}
              />
              <Text style={{ color: c.dim }}>n3</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: node_data.n4 === 1 ? "green" : "red",
                  borderRadius: 5,
                }}
              />
              <Text style={{ color: c.dim }}>n4</Text>
            </View>
          </View>
        </View>

        <View
          style={{
            // justifyContent: "center",
            alignItems: "flex-start",
            marginTop: 0,
            paddingBottom: 8,
          }}
        >
          <Text style={{ fontSize: 12, color: c.dim }}>Home Intelligence</Text>
        </View>

        {status === "offline" && (
          <View
            style={[
              { padding: 10 },
              { backgroundColor: c.rustDim },
              { flexDirection: "row" },
              { width: "100%" },
              { borderRadius: 14 },
              { paddingBottom: 8 },
            ]}
          >
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={[{ color: c.rust }]}>Can' reach NODE_1</Text>
              <Text style={[{ color: c.rust }]}>
                Check that your phone and the gateway are on the same network
              </Text>
            </View>
            <View style={{ gap: 4, justifyContent: "center" }}>
              <TouchableOpacity
                style={[
                  { borderWidth: 1 },
                  { borderRadius: 14 },
                  { borderColor: c.rust },
                ]}
                onPress={getDeviceStatus}
              >
                <Text
                  style={[
                    { color: c.rust },
                    { textAlign: "center" },
                    { padding: 8 },
                  ]}
                >
                  Retry
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View
          style={[
            { flexDirection: "row", gap: 8 },
            { width: "100%" },
            { paddingTop: 8 },
            { paddingBottom: 8 },
          ]}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: c.card,
              borderRadius: 14,
              padding: 12,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Ionicons
              name="shield"
              size={20}
              color={node_data.sec === 1 ? c.rust : c.sage}
            />
            <Text style={{ fontSize: 9, color: c.dim }}>SECURITY</Text>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: c.sage,
              }}
            >
              {status === "online"
                ? node_data.gas === 1
                  ? "ALERT"
                  : "CLEAR"
                : "-"}
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: c.card,
              borderRadius: 14,
              padding: 12,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 18 }}>
              {" "}
              <Ionicons
                name="flame"
                size={20}
                color={node_data.gas === 1 ? c.rust : c.sage}
              />
            </Text>
            <Text style={{ fontSize: 9, color: c.dim }}>GAS/SMOKE</Text>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: c.sage,
              }}
            >
              {status === "online"
                ? node_data.gas === 1
                  ? "DANGER"
                  : "SAFE"
                : "-"}
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: c.card,
              borderRadius: 14,
              padding: 12,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Ionicons
              name="walk"
              size={20}
              color={node_data.pir === 1 ? c.tint : c.sage}
            />
            <Text style={{ fontSize: 9, color: c.dim }}>MOTION</Text>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: c.sage,
              }}
            >
              {status === "online"
                ? node_data.pir === 1
                  ? "DETECTED"
                  : "CLEAR"
                : "-"}
            </Text>
          </View>
        </View>

        <View>
          <Text style={{ fontSize: 16, color: c.dim }}>
            ENVIRONMENTAL SENSORS
          </Text>
        </View>
        <View
          style={[
            { flexDirection: "row", gap: 8 },
            { width: "100%" },
            { paddingTop: 8 },
            //{ paddingBottom: 8 },
          ]}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: c.card,
              borderRadius: 14,
              padding: 12,
              gap: 4,
            }}
          >
            <View>
              <View style={[{ flexDirection: "row" }]}>
                <Text style={[{ color: c.dim }]}>LPG</Text>
                <View
                  style={[
                    { flexDirection: "row" },
                    { marginLeft: "auto" },
                    { gap: 2 },
                  ]}
                >
                  <Text style={[{ color: c.text }, { fontWeight: "bold" }]}>
                    {node_data.lpg}
                  </Text>
                  <Text style={[{ color: c.dim }]}>ppm</Text>
                </View>
              </View>
            </View>
            <View
              style={{
                height: 3,
                backgroundColor: c.border,
                borderRadius: 2,
                marginTop: 4,
              }}
            >
              <View
                style={{
                  height: 3,
                  width: `${lpgPercent}%`,
                  backgroundColor: c.tint,
                  borderRadius: 2,
                }}
              />
            </View>
            <View>
              <View style={[{ flexDirection: "row" }]}>
                <Text style={[{ color: c.dim }]}>CH4</Text>
                <View
                  style={[
                    { flexDirection: "row" },
                    { marginLeft: "auto" },
                    { gap: 2 },
                  ]}
                >
                  <Text style={[{ color: c.text }, { fontWeight: "bold" }]}>
                    {node_data.ch4}
                  </Text>
                  <Text style={[{ color: c.dim }]}>ppm</Text>
                </View>
              </View>
              <View
                style={{
                  height: 3,
                  backgroundColor: c.border,
                  borderRadius: 2,
                  marginTop: 4,
                }}
              >
                <View
                  style={{
                    height: 3,
                    width: `${ch4Percent}%`,
                    backgroundColor: c.tint,
                    borderRadius: 2,
                  }}
                />
              </View>
            </View>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: c.card,
              borderRadius: 14,
              padding: 12,
              gap: 4,
            }}
          >
            <View>
              <View style={[{ flexDirection: "row" }]}>
                <Text style={[{ color: c.dim }]}>Smoke</Text>
                <View
                  style={[
                    { flexDirection: "row" },
                    { marginLeft: "auto" },
                    { gap: 2 },
                  ]}
                >
                  <Text style={[{ color: c.text }, { fontWeight: "bold" }]}>
                    {node_data.smoke}
                  </Text>
                  <Text style={[{ color: c.dim }]}>ppm</Text>
                </View>
              </View>
              <View
                style={{
                  height: 3,
                  backgroundColor: c.border,
                  borderRadius: 2,
                  marginTop: 4,
                }}
              >
                <View
                  style={{
                    height: 3,
                    width: `${smokePercent}%`,
                    backgroundColor: c.tint,
                    borderRadius: 2,
                  }}
                />
              </View>
            </View>
            <View>
              <View style={[{ flexDirection: "row" }]}>
                <Text style={[{ color: c.dim }]}>H2</Text>
                <View
                  style={[
                    { flexDirection: "row" },
                    { marginLeft: "auto" },
                    { gap: 2 },
                  ]}
                >
                  <Text style={[{ color: c.text }, { fontWeight: "bold" }]}>
                    {node_data.h2}
                  </Text>
                  <Text style={[{ color: c.dim }]}>ppm</Text>
                </View>
              </View>
            </View>
            <View
              style={{
                height: 3,
                backgroundColor: c.border,
                borderRadius: 2,
                marginTop: 4,
              }}
            >
              <View
                style={{
                  height: 3,
                  width: `${h2Percent}%`,
                  backgroundColor: c.tint,
                  borderRadius: 2,
                }}
              />
            </View>
          </View>
        </View>

        <View style={[{ paddingTop: 8 }, { paddingBottom: 8 }]}>
          <Text style={{ fontSize: 16, color: c.dim }}>RECENT ACTIVITY</Text>
        </View>

        <View>
          {activityLoading && (
            <View style={{ paddingVertical: 20, alignItems: "center" }}>
              <ActivityIndicator color={c.tint} />
            </View>
          )}

          {!activityLoading && activityError && (
            <Text style={{ color: c.rust, fontSize: 12 }}>{activityError}</Text>
          )}

          {!activityLoading &&
            !activityError &&
            recentActivity.length === 0 && (
              <View
                style={{
                  backgroundColor: c.card,
                  borderRadius: 14,
                  padding: 16,
                  alignItems: "center",
                }}
              >
                <Text style={{ color: c.dim, fontSize: 12 }}>
                  No activity yet
                </Text>
              </View>
            )}

          {!activityLoading &&
            !activityError &&
            recentActivity.map((item, i) => {
              const type = classify(item.msg);
              return (
                <TouchableOpacity
                  key={`${item.capturedAt}-${i}`}
                  onPress={() => router.push("/history")}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: c.card,
                    borderRadius: 14,
                    padding: 12,
                    marginBottom: 6,
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: levelColor(item.lvl, resolvedScheme),
                    }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        color: Colors[resolvedScheme].text,
                        fontSize: 13,
                      }}
                    >
                      {stripPrefix(item.msg)}
                    </Text>
                    <Text
                      style={{
                        color: Colors[resolvedScheme].dim,
                        fontSize: 11,
                      }}
                    >
                      {item.t} · {type === "action" ? "Action" : "Event"}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
