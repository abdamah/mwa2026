//Code Refactoring

import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const MyInput = () => {
  return (
    <View style={styles.maintContainer}>
      {/**username */}
      <View style={styles.inputContainer}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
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
          autoCapitalize="none"
        />
      </View>

      {/**password */}
      <View style={styles.inputContainer}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Password:
        </Text>
        <TextInput
          style={{
            width: 300,
            height: 40,
            backgroundColor: "white",
            borderRadius: 16,
            fontSize: 18,
          }}
          autoCapitalize="none"
        />
      </View>
      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  maintContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    width: 400,
  },

  inputContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  btn: {
    width: 400,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "blue",
    height: 40,
    borderRadius: 16,
  },
  btnText: {
    color: "white",
    fontSize: 18,
  },
});

export default MyInput;
