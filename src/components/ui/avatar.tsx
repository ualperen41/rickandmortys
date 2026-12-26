import { View, Text, Image } from 'react-native';
import React, { useState, useEffect } from 'react';
import { getRequest } from '../../service/verbs';
import { Character } from '../../model/data/charactersState';

interface AvatarProps {
  resident: string;
}

const Avatar: React.FC<AvatarProps> = ({ resident }) => {
  const [avatar, setResident] = useState<Character | null>(null);
  const getResident = async () => {
    try {
      const response = await getRequest(resident, {});
      if (response.status === 200) setResident(response.data);
    } catch (error) {}
  };
  useEffect(() => {
    getResident();
  }, [resident]);

  return (
    <View
      style={{
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center',
        width: 70,
      }}
    >
      <View
        style={{
          borderWidth: 3,
          borderColor: 'gray',
          borderRadius: 100,
          width: 66,
          height: 66,
          overflow: 'hidden',
        }}
      >
        {avatar?.image ? (
          <Image
            source={{ uri: avatar.image }}
            style={{
              width: 60,
              height: 60,
              borderRadius: 100,
              resizeMode: 'cover',
            }}
          />
        ) : null}
      </View>
      <Text numberOfLines={1} style={{ color: 'white', marginTop: 10 }}>
        {avatar?.name}
      </Text>
    </View>
  );
};

export default Avatar;
