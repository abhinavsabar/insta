// screens/RootNavigator.js
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './HomeScreen';
import { ThemeContext } from '../context/ThemeContext';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <NavigationContainer
      // theme={{
      //   colors: {
      //     background: theme.background,
      //     text: theme.text,
      //     card: theme.surface,
      //     primary: theme.primary,
      //   },
      // }}
    >
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: theme.surface },
          headerTintColor: theme.text,
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
