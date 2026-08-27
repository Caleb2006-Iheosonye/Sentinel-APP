import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

type SettingsContextType = {
  ipAddress: string;
  port: string;
  theme: string;
  resolvedScheme: "light" | "dark";
  setIpAddress: (value: string) => Promise<void>;
  setPort: (value: string) => Promise<void>;
  setTheme: (value: "On" | "Off") => Promise<void>;
};

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined,
);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [ipAddress, setIpAddress] = useState("");
  const [port, setPort] = useState("");
  const [theme, setTheme] = useState("On");

  useEffect(() => {
    const fetchSettingsData = async () => {
      const savedData = await AsyncStorage.getItem("settingsData");
      if (savedData) {
        const { ipAddress, port, theme } = JSON.parse(savedData);
        setIpAddress(ipAddress);
        setPort(port);
        setTheme(theme);
      }
    };
    fetchSettingsData();
  }, []);

  async function settingStatus(settings: {
    ipAddress: string;
    port: string;
    theme: string;
  }) {
    await AsyncStorage.setItem("settingsData", JSON.stringify(settings));
  }

  async function Ip_id(value: string) {
    setIpAddress(value);
    await settingStatus({ ipAddress: value, port, theme });
  }

  async function Port_id(value: string) {
    setPort(value);
    await settingStatus({ ipAddress, port: value, theme });
  }

  async function theme_id(value: "On" | "Off") {
    setTheme(value);
    await settingStatus({ ipAddress, port, theme: value });
  }

  const systemScheme = useColorScheme() ?? "light";
  const resolvedScheme =
    theme === "On" ? systemScheme : systemScheme === "dark" ? "light" : "dark";

  return (
    <SettingsContext.Provider
      value={{
        ipAddress,
        port,
        theme,
        resolvedScheme,
        setIpAddress: Ip_id,
        setPort: Port_id,
        setTheme: theme_id,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used inside a SettingsProvider");
  }
  return context;
}
