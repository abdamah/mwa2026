import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (username.includes("@") && password == "abc123") {
      Alert.alert("Success!!!!");
      setUsername("");
      setPassword("");
    } else Alert.alert("Failed!!!!");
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
      <Input
        placeholder="Enter your username"
        value={username}
        onChangeValue={setUsername}
        capitalize="none"
        secure={false}
      />

      {/*** ut passsord */}
      <Input
        placeholder="Enter your password"
        value={password}
        onChangeValue={setPassword}
        capitalize="none"
        secure={true}
      />

      <TouchableOpacity
        style={{
          width: 300,
          height: 40,
          borderRadius: 16,
          backgroundColor: "blue",
          justifyContent: "center",
          alignItems: "center",
        }}
        onPress={handleSubmit}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
          }}
        >
          Submit
        </Text>
      </TouchableOpacity>
    </View>
  );
}

interface InputTextProps {
  value?: string;
  onChangeValue?: (value: string) => void;
  placeholder?: string;
}

const InputText = ({ value, placeholder, onChangeValue }: InputTextProps) => {
  return (
    <TextInput
      style={{
        width: 300,
        height: 40,
        borderRadius: 16,
        backgroundColor: "#fff",
        fontSize: 18,
        paddingHorizontal: 10,
      }}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeValue}
      secureTextEntry={true}
    />
  );
};

type InputProps = {
  value: string;
  onChangeValue: (value: string) => void;
  placeholder?: string;
  secure?: boolean;
  capitalize: "none";
  correct?: boolean;
};

const Input = ({
  value,
  onChangeValue,
  placeholder,
  secure,
  capitalize,
  correct,
}: InputProps) => {
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeValue}
      secureTextEntry={secure}
      autoCapitalize={capitalize}
      autoCorrect={correct}
      placeholder={placeholder}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    width: 350,
    height: 60,
    borderRadius: 18,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    fontSize: 24,
  },
});
