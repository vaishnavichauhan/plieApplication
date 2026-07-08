import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/AuthScreen/LoginScreen/LoginScreen';
import SignupScreen from '../screens/AuthScreen/SignUpScreen/SignupScreen';

const AuthNavigator = () => {
   const Stack = createStackNavigator();
  return (
    <>
      <Stack.Navigator screenOptions={{headerShown: false}}>
      
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="SignupScreen" component={SignupScreen} />
         </Stack.Navigator>
    </>
  )
}

export default AuthNavigator