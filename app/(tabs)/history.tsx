import { Colors } from "@/constants/theme";
import { useSettings } from "@/context/settings-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { useEffect, useRef, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
type SentinelEvent = { t: string; lvl: 0 | 1 | 2; msg: string };
type StoredEvent = SentinelEvent & { capturedAt: number; session: number };
type Status = "loading" | "error" | "ready";

const STORAGE_KEY = "sentinel_history_events";
const MAX_EVENTS = 500;

function toMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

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

function pipColor(lvl: 0 | 1 | 2, c: typeof Colors.light) {
  return lvl === 0 ? c.sage : lvl === 1 ? c.tint : c.rust;
}
type LogEvent = StoredEvent;
// type itemprops ={event: storedEvent}; it can also be written as this
type ItemProps = { event: LogEvent; c: typeof Colors.light };

const EventRow = ({ event, c }: ItemProps) => (
  <View style={styles.row}>
    <View style={[styles.pip, { backgroundColor: pipColor(event.lvl, c) }]} />
    <View>
      <Text style={{ color: c.text }}>{event.msg}</Text>
      <Text style={{ color: c.dim, fontSize: 12 }}>
        {formatEventTime(event.capturedAt)}
      </Text>
    </View>
  </View>
);
const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    gap: 10,
    paddingVertical: 8,
  },
  pip: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 5,
  },
});

export default function HistoryScreen() {
  const { ipAddress, port, resolvedScheme } = useSettings();

  const c = Colors[resolvedScheme];

  const [status, setStatus] = useState<Status>("loading");
  const [events, setEvents] = useState<StoredEvent[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // tracks device uptime (in minutes) and current "boot session" across polls
  const lastMaxMinutesRef = useRef<number>(-1);
  const sessionRef = useRef<number>(0);

  // load whatever was saved locally before the first fetch even resolves
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setEvents(JSON.parse(raw));
      } catch (err) {
        console.error("Failed to load stored history:", err);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    async function loadEvents() {
      const abortController = new AbortController();
      const timeoutId = setTimeout(() => {
        abortController.abort();
      }, 2000);
      try {
        const response = await fetch(`http://${ipAddress}:${port}/api/status`, {
          signal: abortController.signal,
        });

        const data = await response.json();

        const incoming: SentinelEvent[] = data.events ?? [];

        if (incoming.length > 0) {
          const incomingMaxMinutes = Math.max(
            ...incoming.map((e) => toMinutes(e.t)),
          );

          // uptime went backwards since last poll -> device rebooted
          if (
            lastMaxMinutesRef.current !== -1 &&
            incomingMaxMinutes < lastMaxMinutesRef.current
          ) {
            sessionRef.current += 1;
          }
          lastMaxMinutesRef.current = incomingMaxMinutes;

          setEvents((prev) => {
            const seen = new Set(
              prev.map((e) => `${e.session}-${e.t}-${e.lvl}-${e.msg}`),
            );

            const newOnes: StoredEvent[] = incoming
              .filter(
                (e) =>
                  !seen.has(`${sessionRef.current}-${e.t}-${e.lvl}-${e.msg}`),
              )
              .map((e) => ({
                ...e,
                capturedAt: Date.now(),
                session: sessionRef.current,
              }));

            if (newOnes.length === 0) return prev;

            const merged = [...newOnes, ...prev]
              .sort((a, b) => b.capturedAt - a.capturedAt)
              .slice(0, MAX_EVENTS);

            AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(merged)).catch(
              (err) => console.error("Failed to save history:", err),
            );

            return merged;
          });
        }

        setStatus("ready");
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          // expected — device unreachable/slow, not a real bug
        } else {
          console.error(err);
        }
        setStatus("error");
      } finally {
        clearTimeout(timeoutId);
      }
    }

    loadEvents();
    const interval = setInterval(loadEvents, 3000);
    return () => clearInterval(interval);
  }, [hydrated, ipAddress, port]);

  function renderContent() {
    switch (status) {
      case "loading":
        return (
          <View
            style={[
              { borderRadius: 20 },
              { backgroundColor: c.card },
              { flex: 1 },
              { justifyContent: "center" },
              { alignItems: "center" },
              { marginBottom: 10 },
            ]}
          >
            <Text style={{ color: c.muted }}>Loading...</Text>
          </View>
        );
      case "error":
        return (
          <View
            style={[
              { borderRadius: 20 },
              { backgroundColor: c.card },
              { flex: 1 },
              { justifyContent: "center" },
              { alignItems: "center" },
              { marginBottom: 10 },
            ]}
          >
            <Text style={{ color: c.muted }}>
              Couldn't reach the device. Check your IP in Settings.
            </Text>
          </View>
        );
      case "ready":
        if (events.length === 0) {
          return (
            <View
              style={[
                { borderRadius: 20 },
                { backgroundColor: c.card },
                { flex: 1 },
                { justifyContent: "center" },
                { alignItems: "center" },
                { marginBottom: 10 },
              ]}
            >
              <Text style={{ color: c.muted }}>No events yet.</Text>
            </View>
          );
        }
        return (
          <View
            style={[
              { borderRadius: 20 },
              { backgroundColor: c.card },
              { flex: 1 },
              { marginBottom: 10 },
            ]}
          >
            <FlatList
              data={events}
              renderItem={({ item }) => <EventRow event={item} c={c} />}
              keyExtractor={(item) =>
                `${item.session}-${item.t}-${item.lvl}-${item.msg}-${item.capturedAt}`
              }
            />
          </View>
        );
    }
  }
  async function handleExport() {
    const lines = events.map((e) => {
      const iso = new Date(e.capturedAt).toISOString();
      const level = e.lvl === 0 ? "Info" : e.lvl === 1 ? "Warning" : "Danger";
      // escape commas/quotes in the message so the CSV doesn't break
      const safeMsg = `"${e.msg.replace(/"/g, '""')}"`;
      return `${iso},${level},${safeMsg}`;
    });
    const csv = ["Timestamp,Level,Message", ...lines].join("\n");

    try {
      const fileUri = FileSystem.cacheDirectory + "sentinel_history.csv";

      // remove any stale copy first so we always share a fresh file
      const info = await FileSystem.getInfoAsync(fileUri);
      if (info.exists) {
        await FileSystem.deleteAsync(fileUri, { idempotent: true });
      }

      await FileSystem.writeAsStringAsync(fileUri, csv, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      const info2 = await FileSystem.getInfoAsync(fileUri);
      if (info2.exists) {
        console.log("Actual file on disk:", info2.uri, info2.size);
      } else {
        console.log("File does not exist:", info2.uri);
      }
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(fileUri, {
          mimeType: "text/csv",
          dialogTitle: "Export history",
          UTI: "public.comma-separated-values-text",
        });
      } else {
        console.warn("Sharing not available on this device");
      }
    } catch (err) {
      console.error("Export failed:", err);
    }
  }
  return (
    <SafeAreaView
      style={[
        { paddingHorizontal: 8 },
        { flex: 1 },
        { backgroundColor: c.background },
      ]}
    >
      <View>
        <Text
          style={[
            { fontSize: 20 },
            { fontWeight: "bold" },
            { color: c.text },
            { paddingBottom: 8 },
          ]}
        >
          History
        </Text>
      </View>
      <View style={[{ alignItems: "flex-end" }, { paddingBottom: 8 }]}>
        <TouchableOpacity onPress={handleExport}>
          <Text
            style={{
              color: c.muted,
              borderWidth: 1,
              borderColor: c.border,
              borderRadius: 14,
              padding: 5,
              paddingHorizontal: 10,
            }}
          >
            <Text style={{ fontSize: 16 }}>{"\u{2B07}"}</Text> Download log
          </Text>
        </TouchableOpacity>
      </View>

      {renderContent()}
    </SafeAreaView>
  );
}
