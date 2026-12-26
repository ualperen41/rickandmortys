import { FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { getEpisidos } from '../../store/actions/epsidosActions';
import { setFilters } from '../../store/slices/epsidosSlice';
import defaultScreenStyle from '../../styles/defaultScreenStyle';
import Spinner from '../../components/ui/spinner';
import EpisodeCard from '../../components/episodes/episodeCard';
import SearchBar from '../../components/ui/searchBar';
import AppRoutes from '../../utils/routes';

const Episodes: React.FC = () => {
  const navigation = useNavigation<any>();
  const { params, episidos, pending, error } = useSelector(
    (state: RootState) => state.epsidos,
  );
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(getEpisidos({ page: 1 }));
  }, [dispatch]);
  return (
    <View style={defaultScreenStyle.container}>
      <SearchBar
        value={params.name}
        placeholder="Search Episode"
        onChangeText={text => dispatch(setFilters({ name: text || null }))}
        onSubmit={() => dispatch(getEpisidos(params))}
        onFilterPress={() => navigation.navigate(AppRoutes.FILTEREPISODE)}
      />
      {pending ? (
        <Spinner />
      ) : (
        <FlatList
          data={episidos}
          keyExtractor={item => item?.id?.toString()}
          ListEmptyComponent={
            error ? (
              <Text style={styles.emptyText}>{error}</Text>
            ) : undefined
          }
          renderItem={({ item }) => <EpisodeCard episode={item} />}
        />
      )}
    </View>
  );
};

export default Episodes;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyText: {
    color: 'red',
    textAlign: 'center',
    margin: 30,
  },
});
