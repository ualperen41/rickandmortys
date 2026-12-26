import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppRoutes from '../utils/routes';
import BottomTabNavigator from './bottomTabNavigator';
import CharacterDetail from '../screens/characters/characterDetail';
import LocationDetail from '../screens/locations/locationDetail';
import EpisodeDetail from '../screens/episodes/episodeDetail';
import FilterCharacter from '../screens/characters/filterCharacter';
import FilterLocation from '../screens/locations/filterLocation';
import FilterEpisode from '../screens/episodes/filterEpisode';
const RootNavigator = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen
        options={{
          headerShown: false,
        }}
        name={AppRoutes.TABMENU}
        component={BottomTabNavigator}
      />
      <Stack.Screen
        name={AppRoutes.CHARACTERDETAIL}
        component={CharacterDetail}
      />
      <Stack.Screen
        name={AppRoutes.LOCATIONDETAIL}
        component={LocationDetail}
      />
      <Stack.Screen
        name={AppRoutes.EPISODEDETAIL}
        component={EpisodeDetail}
      />
      <Stack.Screen
        name={AppRoutes.FILTER}
        component={FilterCharacter}
      />
      <Stack.Screen
        name={AppRoutes.FILTERLOCATION}
        component={FilterLocation}
      />
      <Stack.Screen
        name={AppRoutes.FILTEREPISODE}
        component={FilterEpisode}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
