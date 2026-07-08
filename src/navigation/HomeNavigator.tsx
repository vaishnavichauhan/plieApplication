
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import TabNavigator from './TabNavigator';


const HomeNavigator = () => {
    const Stack = createStackNavigator();
  return (
    <>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="TabNavigator" component={TabNavigator} />
      </Stack.Navigator>
    </>
  )
}

export default HomeNavigator