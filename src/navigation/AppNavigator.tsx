import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UsersListScreen from '../features/users/UsersListScreen';
import UserDetailScreen from '../features/users/UserDetailScreen';
import TodosScreen from '../features/todos/TodosScreen';
import { User } from '../types/user';

export type RootStackParamList = {
  Users: undefined;
  UserDetail: { user: User };
  Todos: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Users"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6366F1',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
      }}
    >
      <Stack.Screen
        name="Users"
        component={UsersListScreen}
        options={{ title: 'Users' }}
      />
      <Stack.Screen
        name="UserDetail"
        component={UserDetailScreen}
        options={{ title: 'User Details' }}
      />
      <Stack.Screen
        name="Todos"
        component={TodosScreen}
        options={{ title: 'Todos' }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;

