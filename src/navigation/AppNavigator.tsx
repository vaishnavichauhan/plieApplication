
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeNavigator from './HomeNavigator';
import AuthNavigator from './AuthNavigator';
import React, { useEffect, useMemo,useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { AuthContext } from '../utils/contexts/authContext';
import { ActivityIndicator, View } from 'react-native';

import { Provider } from 'react-redux';
import { store } from '../redux/store';

const AppNavigator = () => {
  const Stack = createStackNavigator();
   const [userToken, setUserToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  console.log("userToken",userToken);
  
  useEffect(() => {
    const checkSavedToken = async () => {
      try {
        
        const credentials:any = await AsyncStorage.getItem('Verify_Token');
        console.log("cc",credentials);
        
        if (credentials) {
          setUserToken(credentials.password); // The token is securely stored as the password
        }
      } catch (error) {
        console.error('Error reading secure token:', error);
      } finally {
        setIsLoading(false);
      }
    };
    checkSavedToken();
  }, []);

  const authContext = useMemo(() => ({
    userToken,
    isLoading,
    login: async (email: string, password: string) => {
      setIsLoading(true);
      try {
        const response = await axios.post('https://techeruditestaging.com/projects/plie-api/public/api/login', { email, password });
        
        const token = response?.data?.data?.token;
        console.log("token",token);
        
        if (token) {
          await AsyncStorage.setItem('Verify_Token',token);
          setUserToken(token);
        }
      } catch (error) {
       console.log("error..",error);
       
      } finally {
        setIsLoading(false);
      }
    },
    logout: async () => {
      setIsLoading(true);
      try {
        await AsyncStorage.removeItem('Verify_Token');
        setUserToken(null);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
   
  }),[userToken,isLoading]);

  if(isLoading){
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

 
  return (
    <Provider store={store}>

   
    <AuthContext.Provider value={{ ...authContext}}>
      <NavigationContainer >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {userToken === null  ? (
            <Stack.Screen name="Auth" component={AuthNavigator} />
          ) : (
            <Stack.Screen name="Home" component={HomeNavigator} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>
     </Provider>
  )
}

export default AppNavigator