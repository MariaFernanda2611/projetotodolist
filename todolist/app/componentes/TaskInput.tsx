import { View, TextInput, Button } from "react-native";
import { globalStyles } from "./globalStyles";

export default function TaskInput() {

  return (
    <View style={globalStyles.taskInputContainer}>
      <TextInput style={globalStyles.input} placeholder="Digite uma tarefa"/>
      <Button color="#841584" title="Adicionar" onPress={() => {}} />
    </View>
  );
}