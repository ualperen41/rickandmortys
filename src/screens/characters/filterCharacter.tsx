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
import { resetFilter, setFilters } from '../../store/slices/characterSlice';
import Button from '../../components/ui/button';
import { getCharacters } from '../../store/actions/charatersActions';
const FilterCharacter = ({ navigation }: { navigation: any }) => {
  const { status, genders, params } = useSelector(
    (state: RootState) => state.characters,
  );
  const dispatch: AppDispatch = useDispatch();
  return (
    <View style={defaultScreenStyle.container}>
      <ScrollView>
        <View
          style={{
            marginVertical: 10,
          }}
        >
          <Text
            style={{
              fontSize: 21,
              fontWeight: 'bold',
            }}
          >
            Status
          </Text>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              marginTop: 10,
            }}
          >
            {status.map((item, index) => (
              <TouchableOpacity
                onPress={() => dispatch(setFilters({ status: item.value }))}
                style={[
                  styles.itemContainer,
                  params.status == item.value
                    ? styles.activeContainer
                    : styles.pasiveContainer,
                ]}
                key={index}
              >
                <Text
                  style={[
                    styles.textItem,
                    params.status == item.value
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
        <View
          style={{
            marginVertical: 10,
          }}
        >
          <Text
            style={{
              fontSize: 21,
              fontWeight: 'bold',
            }}
          >
            Gender
          </Text>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              marginTop: 10,
            }}
          >
            {genders.map((item, index) => (
              <TouchableOpacity
                onPress={() => dispatch(setFilters({ gender: item.value }))}
                style={[
                  styles.itemContainer,
                  params.gender == item.value
                    ? styles.activeContainer
                    : styles.pasiveContainer,
                ]}
                key={index}
              >
                <Text
                  style={[
                    styles.textItem,
                    params.gender == item.value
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
      <View
        style={{
          flexDirection: 'row',
          minHeight: 110,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flex: 1 }}>
          <Button
            onPress={() => {
              const initialParams = { page: 1 };
              dispatch(
                resetFilter({
                  gender: null,
                  status: null,
                }),
              );
              dispatch(getCharacters(initialParams));
              navigation.goBack();
            }}
            customStyle={{
              backgroundColor: '#efefef',
            }}
            customTextStyle={{
              color: AppColors.BLACK,
            }}
            title="Reset Filter"
          />
        </View>
        <View style={{ flex: 1 }}>
          <Button
            onPress={() => {
              dispatch(getCharacters(params));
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
});
export default FilterCharacter;
