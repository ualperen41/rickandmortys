import { FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { getLocations } from '../../store/actions/locationActions';
import { setFilters } from '../../store/slices/locationSlice';
import defaultScreenStyle from '../../styles/defaultScreenStyle';
import Spinner from '../../components/ui/spinner';
import LocationsCard from '../../components/locations/locationCard';
import SearchBar from '../../components/ui/searchBar';
import AppRoutes from '../../utils/routes';

const Locations: React.FC = () => {
  const navigation = useNavigation<any>();
  const { locations, pending, error, params } = useSelector(
    (state: RootState) => state.locations,
  );
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(getLocations({ page: 1 }));
  }, [dispatch]);
  return (
    <View style={defaultScreenStyle.container}>
      <SearchBar
        value={params.name}
        placeholder="Search Location"
        onChangeText={text => dispatch(setFilters({ name: text || null }))}
        onSubmit={() => dispatch(getLocations(params))}
        onFilterPress={() => navigation.navigate(AppRoutes.FILTERLOCATION)}
      />
      {pending ? (
        <Spinner />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={locations}
          keyExtractor={item => item?.id?.toString()}
          ListEmptyComponent={
            error ? (
              <Text style={styles.emptyText}>{error}</Text>
            ) : undefined
          }
          renderItem={({ item }) => <LocationsCard location={item} />}
        />
      )}
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: 'red',
    textAlign: 'center',
    margin: 30,
  },
});

//make this component available to the app
export default Locations;
