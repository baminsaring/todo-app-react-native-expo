import { useState } from "react";
import { View,Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
    onClickAdd: (data: string) => void
}

export function InputContainer({ onClickAdd }: Props) {

  const [task, setTask] = useState<string>('')

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        onChangeText={setTask}
        placeholder="Enter your text"
        value={task}
      />
      <TouchableOpacity 
        style={styles.addButton} 
        onPress={ () => {
          setTask('')
          onClickAdd(task)
        }}
      >
        <Text style={styles.buttonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: 'center',
    width: '100%',
    marginBottom: 35,
    marginTop: 20,
    gap: 5,
  },
  input: {
    height: 40,
    width: "80%",
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
  },
  addButton: {
    textAlign: "center",
    height: 42,
    padding: 8,
    paddingHorizontal: 40,
    borderRadius: 5,
    backgroundColor: "green",
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});
