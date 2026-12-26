//import liraries
import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import {
  getCharacters,
  getMoreCharacters,
} from '../../store/actions/charatersActions';
import defaultScreenStyle from '../../styles/defaultScreenStyle';
import Spinner from '../../components/ui/spinner';
import CharacterCard from '../../components/characters/characterCard';
import SearchBar from '../../components/ui/searchBar';
import { setFilters, setPage } from '../../store/slices/characterSlice';
import AppRoutes from '../../utils/routes';
// create a component
const Charaters: React.FC = () => {
  const navigation = useNavigation<any>();
  const { characters, pending, params, pendingMoreData } = useSelector(
    (state: RootState) => state.characters,
  );
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(getCharacters({ page: 1 }));
  }, [dispatch]);
  const handleMoreData = () => {
    if (pendingMoreData) return;
    const nextPage = params.page + 1;
    dispatch(setPage({ page: nextPage }));
    dispatch(getMoreCharacters({ ...params, page: nextPage }));
  };
  return (
    <View style={defaultScreenStyle.container}>
      <SearchBar
        value={params.name}
        placeholder="Search Character"
        onChangeText={text => dispatch(setFilters({ name: text || null }))}
        onSubmit={() => dispatch(getCharacters(params))}
        onFilterPress={() => navigation.navigate(AppRoutes.FILTER)}
      />
      {pending ? (
        <Spinner />
      ) : (
        <FlatList
          onEndReached={handleMoreData}
          onEndReachedThreshold={0.5}
          numColumns={2}
          data={characters}
          renderItem={({ item }) => <CharacterCard character={item} />}
          keyExtractor={item => item?.id?.toString()}
          ListFooterComponent={
            pendingMoreData ? (
              <View style={styles.footerLoader}>
                <Spinner />
              </View>
            ) : undefined
          }
        />
      )}
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  footerLoader: {
    paddingVertical: 20,
  },
});

//make this component available to the app
export default Charaters;
