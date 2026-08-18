import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
type SettingsContextType = {
  ipAddress: string;
  port: string;
  theme: string;
  setIpAddress: (value: string) => void;
  setPort: (value: string) => void;
  setTheme: (value: "On" | "Off") => void;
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
  function Ip_id(value: string) {
    setIpAddress(value);
    settingStatus({ ipAddress: value, port, theme });
  }

  function Port_id(value: string) {
    setPort(value);
    settingStatus({ ipAddress, port: value, theme });
  }

  function theme_id(value: "On" | "Off") {
    setTheme(value);
    settingStatus({ ipAddress, port, theme: value });
  }
  return (
    <SettingsContext.Provider
      value={{
        ipAddress,
        port,
        theme,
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
