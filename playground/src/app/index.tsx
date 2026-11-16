import { View } from "react-native";
import Input from "./input";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "green",
      }}
    >
      <Input />
    </View>
  );
}
