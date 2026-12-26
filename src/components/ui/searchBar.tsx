import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Filter } from 'iconsax-react-nativejs';
import AppColors from '../../theme/colors';

interface SearchBarProps {
  value?: string | null;
  placeholder: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  onFilterPress: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  placeholder,
  onChangeText,
  onSubmit,
  onFilterPress,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value ?? ''}
        onSubmitEditing={onSubmit}
        keyboardType="default"
        returnKeyLabel="Ara"
        returnKeyType="search"
        onChangeText={onChangeText}
        placeholder={placeholder}
        style={styles.input}
      />
      <TouchableOpacity onPress={onFilterPress} style={styles.filterButton}>
        <Filter size={30} color={AppColors.WHITE} />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 20,
  },
  input: {
    backgroundColor: '#F2EFFF',
    padding: 10,
    paddingVertical: 15,
    flex: 1,
    fontSize: 18,
    borderWidth: 0.5,
    borderColor: AppColors.GRAY,
    borderRadius: 8,
  },
  filterButton: {
    backgroundColor: AppColors.FIRTS,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    borderRadius: 8,
  },
});
