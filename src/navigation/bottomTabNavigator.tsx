import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AppRoutes from '../utils/routes';
import Characters from '../screens/characters';
import Locations from '../screens/locations';
import Episodes from '../screens/episodes';
import Settings from '../screens/settings';
import TabBarIcon from '../components/navigaton/tabBarIcon';
import AppColors from '../theme/colors';
const BottomTabNavigator = () => {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => (
          <TabBarIcon
            focused={focused}
            name={route.name}
            color={color}
            size={size}
          />
        ),
        tabBarItemStyle: { justifyContent: 'center', alignItems: 'center' },
        tabBarActiveTintColor: AppColors.FIRTS,
        tabBarInactiveTintColor: AppColors.GRAY,
      })}
    >
      <Tab.Screen name={AppRoutes.CHRACTERS} component={Characters} />
      <Tab.Screen name={AppRoutes.LOCATIONS} component={Locations} />
      <Tab.Screen name={AppRoutes.EPISODES} component={Episodes} />
      <Tab.Screen name={AppRoutes.SETTINGS} component={Settings} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({});
