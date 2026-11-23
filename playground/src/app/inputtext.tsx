import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const InputText = () => {
  return (
    <View
      style={{
        gap: 10,
      }}
    >
      <TextInput
        style={styles.inputContainer}
        placeholder="Username..."
        autoCapitalize="none"
        autoCorrect={false}
      />

      <TextInput
        style={styles.inputContainer}
        placeholder="Password..."
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry={true}
      />

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: 300,
    height: 40,
    backgroundColor: "#fff",
    borderRadius: 16,
    fontSize: 18,
    paddingLeft: 16,
  },
  btn: {
    width: 300,
    backgroundColor: "blue",
    height: 40,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontSize: 18,
  },
});

export default InputText;
