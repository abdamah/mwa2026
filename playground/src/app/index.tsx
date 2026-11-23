import { View } from "react-native";
import InputText from "./inputtext";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#8A8AFF",
      }}
    >
      <InputText />
    </View>
  );
}
