import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { getLocationById } from '../../store/actions/locationActions';
import Spinner from '../../components/ui/spinner';
import AppColors from '../../theme/colors';
import Avatar from '../../components/ui/avatar';

const LocationDetail = ({ route }: { route: any }) => {
  const { locationId } = route.params;
  const { location, pendingLocation } = useSelector(
    (state: RootState) => state.locations,
  );
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(
      getLocationById({
        id: locationId,
      }),
    );
  }, [dispatch, locationId]);
  return (
    <View style={styles.container}>
      {pendingLocation ? (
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
                  {location?.dimension}
                </Text>
              </View>
              <Text style={styles.name}>{location?.name}</Text>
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
                gap: 12,
              }}
            >
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={styles.field}>Created</Text>
                <Text style={styles.created} numberOfLines={1}>
                  {location?.created}
                </Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.field}>Type</Text>
                <Text style={styles.type}>{location?.type}</Text>
              </View>
            </View>
          </View>
          <View style={{ padding: 20 }}>
            <Text style={styles.title}>NOTABLE RESIDENTS</Text>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'flex-start',
              }}
            >
              {location?.residents?.map(item => (
                <Avatar resident={item} key={item} />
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
    fontSize: 16,
  },
  type: {
    color: '#CFBDFF',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default LocationDetail;
