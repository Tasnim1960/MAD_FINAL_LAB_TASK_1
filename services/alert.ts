// services/alert.ts
import { Alert, Platform } from "react-native";

// Alert.alert does nothing on web, so on web we use the browser's alert.
export function showAlert(title: string, message: string) {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}