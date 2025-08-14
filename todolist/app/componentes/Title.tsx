import { Text } from "react-native";
import { globalStyles } from "./globalStyles";

interface TitleProps {
  text: string;
}

export default function Title({ text }: TitleProps) {
  return <Text style={globalStyles.title}>{text}</Text>;
}