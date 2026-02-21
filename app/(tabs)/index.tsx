import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { styles } from './styles';
export default function HomeScreen() {
  
  const [enteredGoal, setEnteredGoal] = useState('');

  
  const [goals, setGoals] = useState<{ id: string; title: string }[]>([]);

  
  function addGoalHandler() {
    if (enteredGoal.trim() === '') return;

    setGoals((currentGoals) => [
      ...currentGoals,
      { id: Math.random().toString(), title: enteredGoal },
    ]);

    setEnteredGoal('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My To-Do List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter your goal..."
          value={enteredGoal}
          onChangeText={setEnteredGoal}
        />
        <Button title="Add" onPress={addGoalHandler} />
      </View>

      <FlatList
        data={goals}
        keyExtractor={(item) => item.id}
        renderItem={(itemData) => (
          <View style={styles.goalItem}>
            <Text style={styles.goalText}>{itemData.item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

