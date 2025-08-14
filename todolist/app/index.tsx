import { View, Text, TextInput, Button, StyleSheet, FlatList } from "react-native";
import Title from "./componentes/Title";
import TaskInput from "./componentes/TaskInput";
import TaskItem from "./componentes/TaskItem";
import { globalStyles } from "./componentes/globalStyles";

export default function Index() {
   return (
    <View style={globalStyles.container}>
      <Title text="Tarefas" />
      <TaskInput />
      <FlatList
        data={[{ id: "1" }, { id: "2" }]} // exemplo fixo
        keyExtractor={(item) => item.id}
        renderItem={() => <TaskItem text="Nome da Tarefa" />}
      />
    </View>
  );
}