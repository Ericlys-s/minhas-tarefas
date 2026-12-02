import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TarefasScreen from './screens/TarefasScreen';
import NovaTarefaScreen from './screens/NovaTarefaScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Tarefas">
        <Stack.Screen
          name="Tarefas"
          component={TarefasScreen}
          options={{ title: 'Minhas Tarefas' }}
        />
        <Stack.Screen
          name="NovaTarefa"
          component={NovaTarefaScreen}
          options={{ title: 'Nova Tarefa' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}