import {
  Text,
  TouchableOpacity,
  StyleSheet,
  TouchableOpacityProps,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import React from 'react';
import AppColors from '../../theme/colors';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  customStyle?: StyleProp<ViewStyle>;
  customTextStyle?: StyleProp<TextStyle>;
}

const Button: React.FC<ButtonProps> = props => {
  const { title, customStyle, customTextStyle } = props;
  return (
    <TouchableOpacity style={[style.container, customStyle]} {...props}>
      <Text style={[style.title, customTextStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};
const style = StyleSheet.create({
  container: {
    backgroundColor: AppColors.FIRTS,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  },
  title: {
    fontSize: 18,
    color: AppColors.WHITE,
    fontWeight: '500',
  },
});
export default Button;
