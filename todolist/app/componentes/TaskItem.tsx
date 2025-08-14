import { View, Text } from "react-native";
import Checkbox from "expo-checkbox";
import { globalStyles } from "./globalStyles";

interface TaskItemProps {
  text: string;
}

export default function TaskItem({ text }: TaskItemProps) {
  return (
    <View style={globalStyles.item}>
      <Checkbox value={false} onValueChange={() => {}} />
      <Text style={globalStyles.label}>{text}</Text>
    </View>
  );
}