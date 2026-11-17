import { StyleSheet, Text, View } from "react-native";

const MyLayout = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>MyLayout</Text>

      <Text style={styles.text}>DOM</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "red",
    width: 300,
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    borderRadius: 16,
  },
  text: {
    color: "white",
    fontSize: 34,
  },
});

export default MyLayout;
