import { View } from "react-native";
import MyInput from "./myinput";

export default function Index() {
  return (
    <View
      style={{
        flex: 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#8A8AFF",
      }}
    >
      <MyInput />
    </View>
  );
}
