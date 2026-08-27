import { Colors } from "@/constants/theme";
import { useSettings } from "@/context/settings-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import {
  Alert,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// eslint-disable-next-line import/no-unresolved
// @ts-ignore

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
    //paddingTop: 50,
    //paddingHorizontal: 16,
    paddingBottom: 10,
    // backgroundColor: { light: "#1aa8d3", dark: "#13c3f8" },
  },
});

export default function SettingsScreen() {
  const { ipAddress, port, theme, setIpAddress, setPort, setTheme } =
    useSettings();
  const [draftIp, setDraftIp] = useState(ipAddress);
  const [draftPort, setDraftPort] = useState(port);
  const { resolvedScheme } = useSettings();
  const c = Colors[resolvedScheme];

  const TwoButtonAlert = () =>
    Alert.alert(
      "IP update",
      "Are you sure you want to update your IP address",
      [
        {
          text: "Cancel",
          onPress: () => {
            console.log("Cancel Pressed");
            Keyboard.dismiss();
            setDraftIp(ipAddress); // discard — snap draft back to last saved value
            setDraftPort(port);
          },
          style: "cancel",
        },
        {
          text: "OK",
          onPress: async () => {
            console.log("OK Pressed");
            Keyboard.dismiss();
            await setIpAddress(draftIp); // wait for it to actually finish saving
            await setPort(draftPort);

            const fresh = await AsyncStorage.getItem("settingsData");
            console.log(
              "Fresh from AsyncStorage:",
              fresh ? JSON.parse(fresh) : null,
            );
          },
        },
      ],
    );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView
        style={[
          { flex: 1 },
          { paddingHorizontal: 8 },
          { backgroundColor: c.background },
        ]}
      >
        <View style={[{ backgroundColor: c.background }]}>
          <Text
            style={[
              { fontSize: 20 },
              { fontWeight: "bold" },
              { color: c.text },
              { paddingBottom: 8 },
            ]}
          >
            Settings
          </Text>
        </View>
        <View style={[{ flex: 1 }, { backgroundColor: c.background }]}>
          <Text
            style={[{ fontSize: 16 }, { color: c.dim }, { fontWeight: "bold" }]}
          >
            GATEWAY CONNECTION
          </Text>
          <Text style={[{ marginTop: 8 }, { fontSize: 16 }, { color: c.dim }]}>
            NODE_1 IP address
          </Text>
          <TextInput
            style={[
              { marginTop: 8 },
              { fontSize: 14 },
              { color: c.text },
              { borderWidth: 1 },
              { borderColor: c.border },
              { borderRadius: 14 },
              { padding: 12 },
            ]}
            keyboardType="numeric"
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            placeholder="Enter IP address"
            placeholderTextColor={c.tint}
            value={draftIp}
            onChangeText={setDraftIp}
          />
          <Text style={[{ fontSize: 16 }, { color: c.dim }, { marginTop: 8 }]}>
            Port
          </Text>
          <TextInput
            style={[
              { fontSize: 14 },
              { color: c.text },
              { borderWidth: 1 },
              { borderColor: c.border },
              { borderRadius: 14 },
              { padding: 12 },
              { marginTop: 8 },
            ]}
            keyboardType="numeric"
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            placeholder="Enter ip port"
            placeholderTextColor={c.tint}
            value={draftPort}
            onChangeText={setDraftPort}
          />

          <TouchableOpacity
            style={[
              { borderWidth: 1 },
              { borderColor: c.border },
              { borderRadius: 14 },
              { padding: 12 },
              { marginTop: 8 },
              { justifyContent: "center" },
              { alignItems: "center" },
              { backgroundColor: c.tint },
            ]}
            onPress={TwoButtonAlert}
          >
            <Text style={[{ color: "#000000" }, { fontWeight: "bold" }]}>
              Save & test connection
            </Text>
          </TouchableOpacity>
          <Text />
          <Text
            style={[
              { fontSize: 16 },
              { color: c.dim },
              { marginTop: 8 },
              { fontWeight: "bold" },
            ]}
          >
            APEARANCE
          </Text>
          <TouchableOpacity
            style={[
              { borderWidth: 1 },
              { borderColor: c.border },
              { borderRadius: 14 },
              { padding: 12 },
              { marginTop: 8 },
              {
                flexDirection: "row",
                alignItems: "center",
                width: "100%",
              },
              { justifyContent: "space-between" },
            ]}
            onPress={async () => {
              const newTheme = theme === "On" ? "Off" : "On";
              await setTheme(newTheme);

              const fresh = await AsyncStorage.getItem("settingsData");
              console.log(
                "Fresh from AsyncStorage:",
                fresh ? JSON.parse(fresh) : null,
              );
            }}
          >
            <Text
              style={{
                color: c.text,
                fontWeight: "bold",
              }}
            >
              Use system default theme
            </Text>
            <Text
              style={[
                { fontSize: 16 },
                { fontWeight: "bold" },
                {
                  color: theme === "On" ? "green" : "red",
                },
              ]}
            >
              {theme}
            </Text>
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 16,
              color: c.dim,
              marginTop: 8,
              fontWeight: "bold",
            }}
          >
            ABOUT
          </Text>
          <View
            style={{
              backgroundColor: c.card,
              borderRadius: 14,
              padding: 12,
              marginTop: 8,
              gap: 2,
            }}
          >
            <Text
              style={{
                color: c.text,
              }}
            >
              {"SENTINEL Home Intelligence"}
            </Text>
            <Text
              style={{
                color: c.text,
              }}
            >
              {"Connected to NODE_1 gateway"}
            </Text>
            <Text
              style={{
                color: c.text,
              }}
            >
              {"Version 0.1--dev build"}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}
