import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import AppRoutes from '../../utils/routes';
import { LocationCardProps } from '../../model/ui/locationCardProps';

const LocationCard: React.FC<LocationCardProps> = ({ location }) => {
  const navigation = useNavigation<any>();
  return (
    <Pressable
      onPress={() =>
        navigation.navigate(AppRoutes.LOCATIONDETAIL, {
          locationId: location.id,
        })
      }
      style={styles.card}
    >
      <Text style={styles.name}>{location.name}</Text>
      <Text style={styles.type}>{location.type}</Text>
      <Text style={styles.dimension}>{location.dimension}</Text>
    </Pressable>
  );
};

export default LocationCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  type: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  dimension: {
    fontSize: 14,
    color: '#666',
  },
});
