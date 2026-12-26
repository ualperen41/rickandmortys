import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import AppRoutes from '../../utils/routes';
import AppColors from '../../theme/colors';
import { EpisodeCardProps } from '../../model/ui/episodeCardProps';

const EpisodeCard: React.FC<EpisodeCardProps> = ({ episode }) => {
  const navigation = useNavigation<any>();
  return (
    <Pressable
      onPress={() =>
        navigation.navigate(AppRoutes.EPISODEDETAIL, { episodeId: episode.id })
      }
      style={styles.container}
    >
      <Image
        source={require('../../assets/images/episode.png')}
        style={styles.image}
      />
      <View style={styles.episodeContainer}>
        <Text style={styles.episode}>{episode.episode}</Text>
      </View>
      <View style={{ padding: 15 }}>
        <Text style={styles.name}>{episode.name}</Text>
        <Text style={styles.description}>
          Rick takes Morty to another dimension to find Mega Trees for his
          research, while Jerry and Beth argue over Rick's influence on…
        </Text>
      </View>
    </Pressable>
  );
};

export default EpisodeCard;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    backgroundColor: '#76758D',
    paddingBottom: 20,
    borderRadius: 10,
  },
  image: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    width: '100%',
  },
  name: {
    fontSize: 21,
    color: AppColors.WHITE,
    fontWeight: '700',
    marginVertical: 15,
  },
  description: {
    color: '#C3CAB0',
    fontSize: 16,
  },
  episodeContainer: {
    position: 'absolute',
    backgroundColor: '#6305EF',
    right: 10,
    top: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#9D79FF',
  },
  episode: {
    color: AppColors.WHITE,
  },
});
