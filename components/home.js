import React from 'react';
import { View, Button, StyleSheet, Text, ScrollView } from 'react-native';

export default function Home({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome to MAD1 App Hub</Text>

      <Button title="Hello World" onPress={() => navigation.navigate('HelloWorld')} />
      <Button title="To-Do List" onPress={() => navigation.navigate('TodoList')} />
      <Button title="Counter" onPress={() => navigation.navigate('Counter')} />
      <Button title="Calculator" onPress={() => navigation.navigate('Calculator')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    justifyContent: 'center',
    alignItems: 'stretch',
    gap: 15,
    backgroundColor: '#f0f8ff',
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
});