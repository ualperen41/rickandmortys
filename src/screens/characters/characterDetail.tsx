import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { AppDispatch, RootState } from '../../store';
import { useDispatch, useSelector } from 'react-redux';
import { getCharacterById } from '../../store/actions/charatersActions';
import Spinner from '../../components/ui/spinner';
import defaultScreenStyle from '../../styles/defaultScreenStyle';
import Row from '../../components/ui/row';

const CharacterDetail = ({ route }: { route: any }) => {
  const { characterId } = route.params;
  const dispatch: AppDispatch = useDispatch();
  const { character, pendingCharacter } = useSelector(
    (state: RootState) => state.characters,
  );
  useEffect(() => {
    dispatch(
      getCharacterById({
        id: characterId,
      }),
    );
  }, [characterId]);
  return (
    <View style={defaultScreenStyle.container}>
      {pendingCharacter ? (
        <Spinner />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <Image source={{ uri: character?.image }} style={styles.image} />
          <View style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
            <Row title={'NAME'} data={character?.name} />
            <Row title={'STATUS'} data={character?.status} />
            <Row title={'SPECIES'} data={character?.species} />
            <Row title={'GENDER'} data={character?.gender} />
            <Row title={'TYPE'} data={character?.type} />
            <Row title={'ORIGIN'} data={character?.origin.name} />
            <Row title={'LOCATION'} data={character?.location.name} />
            <Row title={'EPISODES'} data={character?.episode.length} />
          </View>
        </ScrollView>
      )}
      <Text style={styles.name}>{characterId}</Text>
    </View>
  );
};

export default CharacterDetail;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
});
