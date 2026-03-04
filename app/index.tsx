import { useState } from "react";
import { Text, View, StyleSheet, Alert } from "react-native";
import uuid from 'react-native-uuid';

import { InputContainer } from "@/components/InputContainer";
import { ItemsList } from "@/components/ItemsList";

type Task = {
  id: string;
  text: string;
}

export default function Index() {

  const [tasks, setTasks] = useState<Task[]>([])

  const onAdd = (task: string) => {

    if (task.trim() === '') {
      Alert.alert('Alert!', 'Add a task, it cannot be empty.');
      return
    }

    const newTask: Task = {
      id: uuid.v4(),
      text: task
    }

    setTasks(prevTask => [...prevTask, newTask])
  }

  const onEdit = (taskId: string, data: string) => {
    const filterTasks = tasks.map((task) => 
      task.id === taskId ? {...task, text: data} : task
    )
    setTasks(filterTasks)
  }

  const onDelete = (taskId: string) => {
    const filterTask = tasks.filter((task) => task.id !== taskId )
    setTasks(filterTask)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Todo App</Text>
      <InputContainer onClickAdd={onAdd}/>
      <Text style={styles.subHeaderText}>Tasks</Text>
      <ItemsList data={tasks} onEdit={onEdit} onDelete={onDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    padding: 10,
  },
  headerText: {
    fontSize: 25,
    fontWeight: 'bold',
    paddingTop: 18,
    marginBottom: 5,
  },
  subHeaderText: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});
