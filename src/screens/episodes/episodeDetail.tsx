import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import { AppDispatch, RootState } from '../../store';
import { useDispatch, useSelector } from 'react-redux';
import { getLocationById } from '../../store/actions/locationActions';
import Spinner from '../../components/ui/spinner';
import defaultScreenStyle from '../../styles/defaultScreenStyle';
import AppColors from '../../theme/colors';
import Avatar from '../../components/ui/avatar';
import { getEpisidoById } from '../../store/actions/epsidosActions';

const EpisodeDetail = ({ route }: { route: any }) => {
  const { episodeId } = route.params;
  const { episode, pendingEpisode } = useSelector(
    (state: RootState) => state.epsidos,
  );
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(getEpisidoById(episodeId));
  }, []);
  return (
    <View style={styles.container}>
      {pendingEpisode ? (
        <Spinner />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <View>
            <Image
              source={require('../../assets/images/pl.jpg')}
              style={{ width: '100%', height: 300, marginBottom: 20 }}
            />
            <View
              style={{
                position: 'absolute',
                bottom: 30,
                paddingHorizontal: 10,
              }}
            >
              <View
                style={{
                  backgroundColor: '#5300CD',
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                  borderRadius: 100,
                  marginBottom: 10,
                }}
              >
                <Text
                  style={{
                    color: AppColors.WHITE,
                    fontSize: 16,
                    textAlign: 'center',
                  }}
                >
                  {episode?.episode}
                </Text>
              </View>
              <Text style={styles.name}>{episode?.name}</Text>
            </View>
          </View>
          <View style={{ padding: 20 }}>
            <Text style={styles.title}>PLANETARY OVERVIEW</Text>
            <Text style={styles.description}>
              The designated origin reality of the central Rick and Morty.
              Characterized by standard terrestrial environments heavily altered
              by frequent interdimensional incursions, stray sci-fi debris, and
              unauthorized portal activity. High atmospheric concentration of
              chaotic energy signatures.
            </Text>
            <View
              style={{
                flexDirection: 'row',
                marginVertical: 25,
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View>
                <Text style={styles.field}>Created</Text>
                <Text style={styles.created}>{episode?.created}</Text>
              </View>
              <View>
                <Text style={styles.field}>Air Date</Text>
                <Text style={styles.type}>{episode?.air_date}</Text>
              </View>
            </View>
          </View>
          <View style={{ padding: 20 }}>
            <Text style={styles.title}>CHARACTERS</Text>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'flex-start',
              }}
            >
              {episode?.characters.map((item, index) => (
                <Avatar resident={item} key={index} />
              ))}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111125',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#fff',
  },
  name: {
    fontSize: 24,
    color: '#B8F642',
    fontWeight: 'bold',
  },
  field: {
    color: AppColors.WHITE,
    marginVertical: 10,
    fontSize: 18,
  },
  created: {
    color: '#B8F642',
    fontWeight: '700',
    fontSize: 18,
  },
  type: {
    color: '#CFBDFF',
    fontWeight: '700',
    fontSize: 18,
  },
});
export default EpisodeDetail;
