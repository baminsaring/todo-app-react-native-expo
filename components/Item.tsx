import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

type Props = {
  task: any;
  onEdit: (taskId: string, data: string) => void;
  onDelete: (taskId: string) => void;
};

export function Item({ task, onEdit, onDelete }: Props) {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [taskText, setTaskText] = useState<string>(task.text)

  if (isEdit) {
    return (
      <View style={styles.itemContainer}>
        <TextInput
          style={[styles.input, { outlineStyle: 'none' as any }]} 
          onChangeText={setTaskText}
          value={taskText}
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.itemButton}
            onPress={() => {
              setIsEdit(false)
              onEdit(task.id, taskText)
            }}
          >
            <Text style={styles.itemButtonText}>✔️</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.itemButton}
            onPress={() => setIsEdit(false)}
          >
            <Text style={styles.itemButtonText}>❌</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.itemContainer}>
      <Text>{task.text}</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.itemButton}
          onPress={() => setIsEdit(true)}
        >
          <Text style={styles.itemButtonText}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.itemButton}
          onPress={() => onDelete(task.id)}
        >
          <Text style={styles.itemButtonText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flex: 1,
    flexDirection: "row",
    maxHeight: 60,
    padding: 10,
    margin: 5,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 5,
    borderBlockColor: "green",
  },
  buttonContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 5
  },
  itemButton: {
    height: 50,
    padding: 10,
  },
  itemButtonText: {
    fontSize: 18,
  },
  input: {
    height: 60,
    width: '73%',
  }
});
