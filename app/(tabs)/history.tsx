import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
//import { useTheme } from '@react-navigation/native';
import { Colors } from "@/constants/theme";
import { useSettings } from "@/context/settings-context";
import { useEffect, useState } from "react";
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
type SentinelEvent = { t: string; lvl: 0 | 1 | 2; msg: string };
type Status = "loading" | "error" | "ready";
export default function HistoryScreen() {
  const { ipAddress, port, theme } = useSettings();
  const colorScheme = useColorScheme();

  const [status, setStatus] = useState<Status>("loading");
  const [events, setEvents] = useState<SentinelEvent[]>([]);
  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await fetch(`http://${ipAddress}:${port}/api/status`);
        const data = await response.json();
        setEvents(data.events);
        setStatus("ready");
      } catch (err) {
        console.error(err);
        setStatus("error");
      }
    }
    loadEvents();
  }, [ipAddress, port]);
  //const { colors } = useTheme();
  function getDayLabel(capturedAt: number): string {
    const toDateKey = (d: Date) =>
      `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

    const eventDate = new Date(capturedAt);
    const now = new Date();
    const yesterday = new Date(now.getTime() - 86400000);

    const eventKey = toDateKey(eventDate);
    const todayKey = toDateKey(now);
    const yesterdayKey = toDateKey(yesterday);

    if (eventKey === todayKey) return "Today";
    if (eventKey === yesterdayKey) return "Yesterday";

    return eventDate.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  }
  function formatEventTime(capturedAt: number): string {
    const day = getDayLabel(capturedAt);
    const time = new Date(capturedAt).toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${day}, ${time}`;
  }
  const c = Colors[colorScheme ?? "light"];
  function pipColor(lvl: 0 | 1 | 2) {
    const c = Colors[colorScheme ?? "light"];
    return lvl === 0 ? c.sage : lvl === 1 ? c.tint : c.rust;
  }
  function renderContent() {
    switch (status) {
      case "loading":
        return (
          <View>
            <Text>Loading...</Text>
          </View>
        );
      case "error":
        return (
          <View>
            <Text style={{ color: Colors[colorScheme ?? "light"].muted }}>
              Couldn't reach the device. Check your IP in Settings.
            </Text>
          </View>
        );
      case "ready":
        return (
          <View>
            {events.map((event, index) => (
              <View key={index} style={{ flexDirection: "row", gap: 10 }}>
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: pipColor(event.lvl),
                  }}
                />
                <View>
                  <Text style={{ color: c.muted }}>{event.msg}</Text>
                  <Text style={{ color: c.dim }}>{event.t}</Text>
                </View>
              </View>
            ))}
          </View>
        );
    }
  }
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
      <View style={[{ alignItems: "flex-end" }, { padding: 8 }]}>
        <TouchableOpacity>
          <Text
            style={[
              { color: Colors[colorScheme ?? "light"].muted },
              { borderWidth: 1 },
              { borderColor: Colors[colorScheme ?? "light"].border },
              { borderRadius: 14 },
              { padding: 5 },
              { paddingHorizontal: 10 },
            ]}
          >
            <Text style={{ fontSize: 16 }}>{"\u{2B07}"}</Text> Download log
          </Text>
        </TouchableOpacity>
      </View>
      <View>{renderContent()}</View>
    </SafeAreaView>
  );
}
