import React from 'react';
import AppRoutes from '../../utils/routes';
import {
  Home2,
  SearchNormal,
  ShoppingCart,
  Profile,
  Heart,
  People,
  Location,
  Book,
  Setting2,
} from 'iconsax-react-nativejs';

interface Props {
  focused?: boolean;
  name: string;
  color: string;
  size?: number;
}

const TabBarIcon: React.FC<Props> = ({ focused, name, color, size }) => {
  switch (name) {
    case AppRoutes.CHRACTERS:
      return <People size={30} color={color} variant={'Bold'} />;
    case AppRoutes.LOCATIONS:
      return <Location size={30} color={color} variant={'Bold'} />;
    case AppRoutes.EPISODES:
      return <Book size={30} color={color} variant={'Bold'} />;
    case AppRoutes.SETTINGS:
      return <Setting2 size={30} color={color} variant={'Bold'} />;
  }
};

export default TabBarIcon;
