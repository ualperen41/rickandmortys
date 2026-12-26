import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import React from 'react';
import defaultScreenStyle from '../../styles/defaultScreenStyle';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import AppColors from '../../theme/colors';
import { resetFilter, setFilters } from '../../store/slices/locationSlice';
import Button from '../../components/ui/button';
import { getLocations } from '../../store/actions/locationActions';

const FilterLocation = ({ navigation }: { navigation: any }) => {
  const { types, dimensions, params } = useSelector(
    (state: RootState) => state.locations,
  );
  const dispatch: AppDispatch = useDispatch();

  return (
    <View style={defaultScreenStyle.container}>
      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Type</Text>
          <View style={styles.chipList}>
            {types.map(item => (
              <TouchableOpacity
                onPress={() =>
                  dispatch(
                    setFilters({
                      type: params.type === item.value ? null : item.value,
                    }),
                  )
                }
                style={[
                  styles.itemContainer,
                  params.type === item.value
                    ? styles.activeContainer
                    : styles.pasiveContainer,
                ]}
                key={item.id}
              >
                <Text
                  style={[
                    styles.textItem,
                    params.type === item.value
                      ? styles.activeItemText
                      : styles.pasiveItemText,
                  ]}
                >
                  {item.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dimension</Text>
          <View style={styles.chipList}>
            {dimensions.map(item => (
              <TouchableOpacity
                onPress={() =>
                  dispatch(
                    setFilters({
                      dimension:
                        params.dimension === item.value ? null : item.value,
                    }),
                  )
                }
                style={[
                  styles.itemContainer,
                  params.dimension === item.value
                    ? styles.activeContainer
                    : styles.pasiveContainer,
                ]}
                key={item.id}
              >
                <Text
                  style={[
                    styles.textItem,
                    params.dimension === item.value
                      ? styles.activeItemText
                      : styles.pasiveItemText,
                  ]}
                >
                  {item.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.buttonWrapper}>
          <Button
            onPress={() => {
              const initialParams = { page: 1 };
              dispatch(
                resetFilter({
                  name: null,
                  type: null,
                  dimension: null,
                }),
              );
              dispatch(getLocations(initialParams));
              navigation.goBack();
            }}
            customStyle={styles.resetButton}
            customTextStyle={styles.resetButtonText}
            title="Reset Filter"
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            onPress={() => {
              dispatch(getLocations(params));
              navigation.goBack();
            }}
            title="Filter"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
  },
  chipList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  activeContainer: {
    backgroundColor: AppColors.FIRTS,
  },
  pasiveContainer: {
    backgroundColor: '#efefef',
  },
  itemContainer: {
    padding: 15,
    paddingHorizontal: 20,
    margin: 5,
    marginVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  textItem: {
    fontSize: 16,
  },
  activeItemText: {
    color: AppColors.WHITE,
  },
  pasiveItemText: {},
  footer: {
    flexDirection: 'row',
    minHeight: 110,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonWrapper: {
    flex: 1,
  },
  resetButton: {
    backgroundColor: '#efefef',
  },
  resetButtonText: {
    color: AppColors.BLACK,
  },
});

export default FilterLocation;
