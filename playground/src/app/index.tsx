import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

//GENERIC->TEMPLATE

export default function Index() {
  const [username, setUsername] = useState("");
  const [passsword, setPassword] = useState("");

  // console.log("username: ", username);
  // console.log("passsword: ", passsword);

  const handleLogin = () => {
    if (username.includes("a") && passsword === "abc123")
      Alert.alert("Login successfully!");
    else Alert.alert("Error");
  };

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        // backgroundColor: "#8A8AFF",
        gap: 30,
      }}
    >
      <TextInput
        placeholder="Enter your username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
        style={{
          width: 300,
          height: 40,
          backgroundColor: "#fff",
          borderRadius: 16,
          fontSize: 18,
          paddingHorizontal: 10,
        }}
      />
      {/***Password */}
      <TextInput
        placeholder="Enter your password"
        value={passsword}
        onChangeText={setPassword}
        secureTextEntry={true}
        style={{
          width: 300,
          height: 40,
          backgroundColor: "#fff",
          borderRadius: 16,
          fontSize: 18,
          paddingHorizontal: 10,
        }}
      />

      <TouchableOpacity
        style={{
          justifyContent: "center",
          alignItems: "center",
          width: 300,
          height: 40,
          borderRadius: 16,
          backgroundColor: "blue",
        }}
        onPress={handleLogin}
      >
        <Text
          style={{
            fontSize: 18,
            color: "#fff",
          }}
        >
          Log In
        </Text>
      </TouchableOpacity>
    </View>
  );
}
