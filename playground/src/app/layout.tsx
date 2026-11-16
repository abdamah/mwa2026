import { StyleSheet, Text, View } from "react-native";

const Layout = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Layout</Text>
      <Text style={styles.text}>DOM</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "green",
    borderRadius: 10,
    width: 300,
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 100,
  },
  text: {
    color: "blue",
    fontSize: 34,
    fontStyle: "italic",
    fontWeight: "900",
  },
});

export default Layout;
