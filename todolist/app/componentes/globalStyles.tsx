import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff"
  },
  taskInputContainer:{
    flexDirection: "row",
    alignItems:"center",
    justifyContent: "space-between",
     marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    width: "70%",
    borderRadius: 5
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5
  },
  label: {
    marginLeft: 8,
    fontSize: 16
  }
});