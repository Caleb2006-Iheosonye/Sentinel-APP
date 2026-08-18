import { Colors } from "@/constants/theme";
import { createContext, useContext, useState } from "react";
import { Text, View, useColorScheme } from "react-native";
type ToastContextType = {
  message: string | null;
  showToast: (message: string) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);
const colorScheme = useColorScheme();
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  function showToast(msg: string) {
    setMessage(msg);
    setTimeout(() => {
      setMessage(null);
    }, 2000);
  }
  return (
    <ToastContext.Provider value={{ message, showToast }}>
      {children}

      {message && (
        <View
          style={[
            {
              position: "absolute",
              bottom: 100,
              left: 20,
              right: 20,
              alignItems: "center",
            },
          ]}
        >
          <View
            style={[
              { borderColor: Colors[colorScheme ?? "light"].border },
              {
                backgroundColor: Colors[colorScheme ?? "light"].background,
              },
              {
                borderRadius: 20,
                paddingVertical: 10,
                paddingHorizontal: 20,
              },
            ]}
          >
            <Text style={{ color: Colors[colorScheme ?? "light"].dim }}>
              {message}
            </Text>
          </View>
        </View>
      )}
    </ToastContext.Provider>
  );
}
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside a ToastProvider");
  }
  return context;
}
