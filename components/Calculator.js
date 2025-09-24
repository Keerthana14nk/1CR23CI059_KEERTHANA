import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function Calculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  const parseInputs = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) {
      Alert.alert('Invalid Input', 'Please enter valid numbers.');
      return [null, null];
    }
    return [a, b];
  };

  const handleOperation = (type) => {
    const [a, b] = parseInputs();
    if (a === null || b === null) return;

    let res;
    switch (type) {
      case 'add':
        res = a + b;
        break;
      case 'subtract':
        res = a - b;
        break;
      case 'multiply':
        res = a * b;
        break;
      case 'divide':
        if (b === 0) {
          Alert.alert('Math Error', 'Cannot divide by zero.');
          return;
        }
        res = a / b;
        break;
      default:
        res = 'Unknown operation';
    }
    setResult(res.toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Arithmetic Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter first number"
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter second number"
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
      />

      <View style={styles.buttonRow}>
        <Button title="Add" onPress={() => handleOperation('add')} />
        <Button title="Subtract" onPress={() => handleOperation('subtract')} />
      </View>

      <View style={styles.buttonRow}>
        <Button title="Multiply" onPress={() => handleOperation('multiply')} />
        <Button title="Divide" onPress={() => handleOperation('divide')} />
      </View>

      {result !== null && (
        <Text style={styles.result}>Result: {result}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f0f8ff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 18,
    backgroundColor: '#fff',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  result: {
    marginTop: 25,
    fontSize: 22,
    textAlign: 'center',
    color: '#007AFF',
    fontWeight: '600',
  },
});