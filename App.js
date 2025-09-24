import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './components/home';
import HelloWorld from './components/HelloWorld';
import TodoList from './components/todo';
import Counter from './components/Counterounter';
import Calculator from './components/Calculatoralculator';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="HelloWorld" component={HelloWorld} />
        <Stack.Screen name="TodoList" component={TodoList} />
        <Stack.Screen name="Counter" component={Counter} />
        <Stack.Screen name="Calculator" component={Calculator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}