import { Colors } from "@/constants/theme";
import {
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
  const colorScheme = useColorScheme();
  return (
    // remember to add coloring for when the button is pressed and hover feature on the card
    <SafeAreaView
      style={[
        { paddingHorizontal: 8 },
        { flex: 1 },
        { backgroundColor: Colors[colorScheme ?? "light"].background },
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
            🛡️ Main Door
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
            🛡️ Back Door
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
            🛡️ Gas Valve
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
            🛡️ Vent Fan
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
            🛡️ Kitchen Light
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
            🛡️ Bedroom Light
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
            🛡️ Cooling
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
            🛡️ Bedroom Blinds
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
                { backgroundColor: Colors[colorScheme ?? "light"].background },
                { borderRadius: 14 },
                { padding: 12 },
              ]}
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
      <Text
        style={[
          { color: Colors[colorScheme ?? "light"].dim },
          { marginTop: 10 },
        ]}
      >
        CAMERA FLASH
      </Text>
    </SafeAreaView>
  );
}
