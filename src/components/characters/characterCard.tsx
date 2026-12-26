import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';

import CharacterCardProps from '../../model/ui/characterCardProps';
import Colors from '../../theme/colors';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../utils/contants';
import AppRoutes from '../../utils/routes';
import { useNavigation, type NavigationProp } from '@react-navigation/native';

const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  const navigation = useNavigation<NavigationProp<any>>();
  return (
    <Pressable
      onPress={() => {
        navigation.navigate(AppRoutes.CHARACTERDETAIL, {
          characterId: character.id,
        });
      }}
      style={styles.container}
    >
      <Image source={{ uri: character.image }} style={styles.image} />
      <Text style={styles.name}>{character.name}</Text>
      <Text style={styles.status}>Status:{character.status}</Text>
      <Text style={styles.status}>Gender:{character.gender}</Text>
    </Pressable>
  );
};

export default CharacterCard;

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH / 2 - 10,
    height: SCREEN_HEIGHT * 0.35,
    backgroundColor: Colors.WHITE,
    margin: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  image: {
    width: SCREEN_WIDTH / 2 - 10,
    height: SCREEN_HEIGHT * 0.25,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
  status: {
    fontSize: 16,
    color: Colors.GRAY,
  },
  nameContainer: {
    padding: 8,
    justifyContent: 'space-between',
    flex: 1,
  },
});
