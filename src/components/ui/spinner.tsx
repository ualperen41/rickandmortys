import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Colors from '../../theme/colors';
type Props = {};
const Spinner = (props: Props) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={'large'} color={Colors.GRAY} />
    </View>
  );
};

export default Spinner;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
