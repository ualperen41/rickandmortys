import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { RowProps } from '../../model/ui/rowProps';

const Row: React.FC<RowProps> = ({ title, data }) => {
  return (
    <View style={styles.container}>
      <View>
        <Text>{title}</Text>
      </View>
      <View>
        <Text style={styles.data}>{data}</Text>
      </View>
    </View>
  );
};

export default Row;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  data: {
    fontWeight: 'bold',
  },
});
