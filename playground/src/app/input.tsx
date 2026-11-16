import { Text, TextInput, TouchableOpacity, View } from "react-native";

const Input = () => {
  return (
    <View
      style={{
        gap: 10,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          gap: 10,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: "white",
          }}
        >
          Username:
        </Text>
        <TextInput
          style={{
            width: 300,
            height: 40,
            backgroundColor: "white",
            borderRadius: 16,
            fontSize: 18,
          }}
        />
      </View>

      <TouchableOpacity
        style={{
          width: 300,
          height: 40,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "blue",
          borderRadius: 16,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
          }}
        >
          Sign In
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Input;
