import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Image, Animated, Easing, Dimensions } from 'react-native';
import { AnimatedContainer } from './AnimatedContainer';
import type { Dish } from '../types';

interface Props {
  dish: Dish;
  onPress: () => void;
  onToggleSelect: () => void;
  isSelected: boolean;
  onOpenReadMore?: () => void;
}

export default function DishCard({
  dish,
  onPress,
  onToggleSelect,
  isSelected,
  onOpenReadMore
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const screenWidth = Dimensions.get('window').width;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.92,
        duration: 110,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 220,
        easing: Easing.bounce,
        useNativeDriver: true
      })
    ]).start();
  }, [isSelected]);

  const iconSource =
    dish.type === 'VEG'
      ? require('../../assets/veg.png')
      : require('../../assets/nonveg.png');

  return (
    <AnimatedContainer
      className="bg-white rounded-xl p-3 mb-3"
      animatedStyle={{
        transform: [{ scale }],
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2
      }}
    >
      <View className="flex-row items-center">
        {/* Text + Buttons */}
        <View className="flex-1 pr-2">
          <TouchableOpacity activeOpacity={0.9} onPress={onOpenReadMore ?? onPress}>
            <View className="flex-row items-center">
              <Image source={iconSource} style={{ width: 14, height: 14, marginRight: 8 }} />
              <Text className="text-base font-semibold text-black">{dish.name}</Text>
            </View>
            <Text className="text-sm text-gray-600 mt-2" numberOfLines={2}>
              {dish.description}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onPress} className="mt-2">
            <Text className="text-amber-600 font-medium">Ingredient</Text>
          </TouchableOpacity>
        </View>

        {/* Thumbnail */}
        <View style={{ width: screenWidth > 400 ? 88 : 72, alignItems: 'flex-end' }}>
          {dish.image ? (
            <Image
              source={{ uri: dish.image }}
              style={{
                width: screenWidth > 400 ? 88 : 72,
                height: screenWidth > 400 ? 88 : 72,
                borderRadius: 12
              }}
            />
          ) : (
            <View
              style={{
                width: screenWidth > 400 ? 88 : 72,
                height: screenWidth > 400 ? 88 : 72,
                borderRadius: 12,
                backgroundColor: '#eee'
              }}
            />
          )}

          {/* Add/Remove Button */}
          <View style={{ position: 'absolute', right: -6, bottom: -6 }}>
            <TouchableOpacity
              onPress={onToggleSelect}
              className={`px-3 py-1 rounded-full ${isSelected ? 'bg-red-500' : 'bg-emerald-500'}`}
            >
              <Text className="text-white text-sm">{isSelected ? 'Remove' : 'Add +'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </AnimatedContainer>
  );
}
