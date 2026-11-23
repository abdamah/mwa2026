import { StyleSheet, Text, View } from "react-native";

const Flex = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Flex</Text>

      <Text style={styles.redText}>DOM</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 300,
    backgroundColor: "#0E0EC4",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },

  redText: {
    fontSize: 34,
    color: "red",
  },
  text: {
    fontSize: 34,
    color: "#ccc",
  },
});

export default Flex;
