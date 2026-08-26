import { Colors } from "@/constants/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  Alert,
  Dimensions,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  useColorScheme,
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
  const { width, height } = Dimensions.get("window");
  const [theme, setTheme] = useState("On");
  const colorScheme = useColorScheme();
  //const { ipAddress, port, theme } = useSettings();
  const [ipAddress, setIpAddress] = useState("");
  const [port, setport] = useState("");
  useEffect(() => {
    const fetchSettingsData = async () => {
      const savedData = await AsyncStorage.getItem("settingsData");
      if (savedData) {
        const { ipAddress, port, theme } = JSON.parse(savedData);
        setIpAddress(ipAddress);
        setport(port);
        setTheme(theme);
      }
    };
    fetchSettingsData();
  }, []);

  const settingsData = {
    ipAddress: ipAddress,
    port: port,
    theme: theme,
  };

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
          },
          style: "cancel",
        },
        {
          text: "OK",
          onPress: async () => {
            console.log("OK Pressed");
            Keyboard.dismiss();
            await AsyncStorage.setItem(
              "settingsData",
              JSON.stringify(settingsData),
            );
            console.log("Data saved to AsyncStorage:", settingsData);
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
          { backgroundColor: Colors[colorScheme ?? "light"].background },
        ]}
      >
        <View
          style={[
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
            Settings
          </Text>
        </View>
        <View
          style={[
            { flex: 1 },
            { backgroundColor: Colors[colorScheme ?? "light"].background },
          ]}
        >
          <Text
            style={[
              { fontSize: 16 },
              { color: Colors[colorScheme ?? "light"].text },
              { fontWeight: "bold" },
            ]}
          >
            GATEWAY CONNECTION
          </Text>
          <Text
            style={[
              { marginTop: 12 },
              { fontSize: 16 },
              { color: Colors[colorScheme ?? "light"].text },
            ]}
          >
            NODE_1 IP address
          </Text>
          <TextInput
            style={[
              { marginTop: 10 },
              { fontSize: 14 },
              { color: Colors[colorScheme ?? "light"].text },
              { borderWidth: 1 },
              { borderColor: Colors[colorScheme ?? "light"].border },
              { borderRadius: 14 },
              { padding: 12 },
            ]}
            keyboardType="numeric"
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            placeholder="Enter IP address"
            placeholderTextColor={Colors[colorScheme ?? "light"].tint}
            value={ipAddress}
            onChangeText={setIpAddress}
          />
          <Text
            style={[
              { fontSize: 16 },
              { color: Colors[colorScheme ?? "light"].text },
              { marginTop: 12 },
            ]}
          >
            Port
          </Text>
          <TextInput
            style={[
              { fontSize: 14 },
              { color: Colors[colorScheme ?? "light"].text },
              { borderWidth: 1 },
              { borderColor: Colors[colorScheme ?? "light"].border },
              { borderRadius: 14 },
              { padding: 12 },
              { marginTop: 10 },
            ]}
            keyboardType="numeric"
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            placeholder="Enter ip port"
            placeholderTextColor={Colors[colorScheme ?? "light"].tint}
            value={port}
            onChangeText={setport}
          />

          <TouchableOpacity
            style={[
              { borderWidth: 1 },
              { borderColor: Colors[colorScheme ?? "light"].border },
              { borderRadius: 14 },
              { padding: 12 },
              { marginTop: 10 },
              { justifyContent: "center" },
              { alignItems: "center" },
              { backgroundColor: Colors[colorScheme ?? "light"].tint },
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
              { color: Colors[colorScheme ?? "light"].text },
              { marginTop: 10 },
              { fontWeight: "bold" },
            ]}
          >
            APEARANCE
          </Text>
          <TouchableOpacity
            style={[
              { borderWidth: 1 },
              { borderColor: Colors[colorScheme ?? "light"].border },
              { borderRadius: 14 },
              { padding: 12 },
              { marginTop: 10 },
              {
                flexDirection: "row",
                alignItems: "center",
                width: "100%",
              },
              { justifyContent: "space-between" },
            ]}
            onPress={async () => {
              const newTheme = theme === "On" ? "Off" : "On";
              setTheme(newTheme);
              console.log("THEME CHANGED TO:", newTheme);
              await AsyncStorage.setItem(
                "settingsData",
                JSON.stringify({
                  ...settingsData,
                  theme: newTheme,
                }),
              );
              console.log("Data saved to AsyncStorage:", {
                ...settingsData,
                theme: newTheme,
              });
            }}
          >
            <Text
              style={{
                color: Colors[colorScheme ?? "light"].text,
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
              color: Colors[colorScheme ?? "light"].text,
              marginTop: 10,
              fontWeight: "bold",
            }}
          >
            ABOUT
          </Text>
          <View
            style={{
              backgroundColor: Colors[colorScheme ?? "light"].card,
              borderRadius: 14,
              padding: 12,
              marginTop: 10,
              gap: 2,
            }}
          >
            <Text
              style={{
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              {"SENTINEL Home Intelligence"}
            </Text>
            <Text
              style={{
                color: Colors[colorScheme ?? "light"].text,
              }}
            >
              {"Connected to NODE_1 gateway"}
            </Text>
            <Text
              style={{
                color: Colors[colorScheme ?? "light"].text,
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
