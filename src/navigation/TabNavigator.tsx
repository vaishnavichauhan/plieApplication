import { Image,View } from 'react-native'
import React from 'react'
import DashboardScreen from '../screens/HomeScreen/DashboardScreen/DashboardScreen';
import { colors, fontSize,  } from '../styles/variables';
import EventScreen from '../screens/HomeScreen/EventScreen/EventScreen';
import FavouriteScreen from '../screens/HomeScreen/FavouriteScreen/FavouriteScreen';
import ProfileScreen from '../screens/HomeScreen/ProfileScreen/ProfileScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { styles } from './NavigationStyles';
import { images } from '../assets';

const TabNavigator = () => {
   const Tab = createBottomTabNavigator();
  const screenOptions = {
    headerShown: false,
    tabBarStyle: {
      backgroundColor: colors.white,
      // height: Platform.OS === 'ios' ? tabHeight1 : tabHeight,
      borderTopWidth: 0,
      shadowColor: 'black',
      shadowOffset: {width: 1, height: 3},
      elevation: 7,
    },
            tabBarLabelStyle:{
            fontSize:fontSize.small,
          },
    tabBarShowLabel: true,
    tabBarActiveTintColor: colors.blue,
  tabBarInactiveTintColor: colors.black,
    
  };
  return (
     <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
         options={{
          tabBarIcon: ({focused}) => (
            <View
              style={[
                styles.tabStyles,
                
              ]}>
              <Image
                source={images.search}
                resizeMode="contain"
                style={[
                  styles.icon,
                  {tintColor: focused ? colors.blue : colors.black},
                ]}
              />
            </View>
          ),
          
        }}
        />
       
       <Tab.Screen
        name="Event"
        component={EventScreen}
          options={{
          tabBarIcon: ({focused}) => (
            <View
              style={[
                styles.tabStyles,
                
              ]}>
              <Image
                source={images.event}
                resizeMode="contain"
                style={[
                  styles.icon,
                  {tintColor: focused ? colors.blue : colors.black},
                ]}
              />
            </View>
          ),
          
        }}
        
        />
       
       <Tab.Screen
        name="Favourite"
        component={FavouriteScreen}
          options={{
          tabBarIcon: ({focused}) => (
            <View
              style={[
                styles.tabStyles,
                
              ]}>
              <Image
                source={images.heart}
                resizeMode="contain"
                style={[
                  styles.icon,
                  {tintColor: focused ? colors.blue : colors.black},
                ]}
              />
            </View>
          ),
          
        }}
        />
       
       <Tab.Screen
        name="Profile"
        component={ProfileScreen}
          options={{
          tabBarIcon: ({focused}) => (
            <View
              style={[
                styles.tabStyles,
                
              ]}>
              <Image
                source={images.user}
                resizeMode="contain"
                style={[
                  styles.icon,
                  {tintColor: focused ? colors.blue : colors.black},
                ]}
              />
            </View>
          ),
          
        }}
        />
       
    </Tab.Navigator>
  )
}

export default TabNavigator