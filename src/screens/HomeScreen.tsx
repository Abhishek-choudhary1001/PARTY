import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  Modal,
  Image,
  useWindowDimensions,
} from 'react-native';
import Tabs from '../components/Tabs';
import DishCard from '../components/DishCard';
import dishesJson from '../data/dishes.json';
import type { Dish } from '../types';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

export default function HomeScreen(): React.ReactElement {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { width, height } = useWindowDimensions();
  const isSmallScreen = width < 380;

  const [searchText, setSearchText] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [dishType, setDishType] = useState<'VEG' | 'NON_VEG' | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [readMoreDish, setReadMoreDish] = useState<Dish | null>(null);

  const dishes = dishesJson as Dish[];

  const filtered: Dish[] = dishes.filter((d) =>
    (!activeCategory || d.mealType === activeCategory) &&
    (!dishType || d.type === dishType) &&
    d.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const toggleSelect = (id: number) =>
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const selectedCounts: Record<string, number> = {
    Starter: selectedIds.filter((id) => dishes.find((d) => d.id === id)?.mealType === 'Starter').length,
    'Main Course': selectedIds.filter((id) => dishes.find((d) => d.id === id)?.mealType === 'Main Course').length,
    Dessert: selectedIds.filter((id) => dishes.find((d) => d.id === id)?.mealType === 'Dessert').length,
    Sides: selectedIds.filter((id) => dishes.find((d) => d.id === id)?.mealType === 'Sides').length,
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Search + Filters */}
      <View className="px-4 pt-3">
        <TextInput
          placeholder="Search dish for your party..."
          value={searchText}
          onChangeText={setSearchText}
          className="bg-white rounded-xl px-4"
          style={{
            height: isSmallScreen ? 42 : 48,
            borderWidth: 1,
            borderColor: '#e5e7eb',
            fontSize: isSmallScreen ? 13 : 15,
          }}
        />

        <Tabs active={activeCategory} onSelect={(cat) => setActiveCategory(cat)} selectedCounts={selectedCounts} />

        {/* Veg / Non-Veg Toggle */}
        <View className="flex-row items-center justify-between px-1 mb-2">
          <Text className="text-gray-700" style={{ fontSize: isSmallScreen ? 12 : 14 }}>
            Main Courses Selected ({selectedCounts['Main Course']})
          </Text>
          <View className="flex-row">
            <TouchableOpacity
              onPress={() => setDishType(dishType === 'VEG' ? null : 'VEG')}
              className={`mr-2 px-2 py-1 rounded ${dishType === 'VEG' ? 'bg-emerald-500' : 'bg-gray-200'}`}
            >
              <Text className={dishType === 'VEG' ? 'text-white text-sm' : 'text-black text-sm'}>Veg</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setDishType(dishType === 'NON_VEG' ? null : 'NON_VEG')}
              className={`px-2 py-1 rounded ${dishType === 'NON_VEG' ? 'bg-red-500' : 'bg-gray-200'}`}
            >
              <Text className={dishType === 'NON_VEG' ? 'text-white text-sm' : 'text-black text-sm'}>Non-Veg</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Dish List */}
      <FlatList<Dish>
        data={filtered}
        keyExtractor={(i) => i.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120 }}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            onPress={() => navigation.navigate('Ingredient', { dishId: item.id })}
            onToggleSelect={() => toggleSelect(item.id)}
            isSelected={selectedIds.includes(item.id)}
            onOpenReadMore={() => setReadMoreDish(item)}
          />
        )}
      />

      {/* Bottom Bar */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-white px-4 py-3 border-t"
        style={{ height: isSmallScreen ? 64 : 74 }}
      >
        <View className="flex-row justify-between items-center">
          <Text className="font-medium" style={{ fontSize: isSmallScreen ? 14 : 16 }}>
            Total Dish Selected {selectedIds.length}
          </Text>
          <TouchableOpacity
            className="bg-black px-5 py-3 rounded-full"
            onPress={() => {
              /* continue action */
            }}
          >
            <Text className="text-white font-semibold">Continue</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Read More Modal */}
      <Modal visible={!!readMoreDish} animationType="slide" transparent>
        <View className="flex-1 justify-end">
          <View className="bg-white rounded-t-2xl p-4" style={{ minHeight: height * 0.6 }}>
            {/* Header */}
            <View className="flex-row justify-between items-center">
              <Text className="text-lg font-semibold">{readMoreDish?.name}</Text>
              <TouchableOpacity onPress={() => setReadMoreDish(null)}>
                <Text className="text-gray-600">Close</Text>
              </TouchableOpacity>
            </View>

            {/* Dish Image */}
            {readMoreDish?.image && (
              <Image
                source={{ uri: readMoreDish.image }}
                style={{
                  width: '100%',
                  height: isSmallScreen ? 130 : 160,
                  borderRadius: 12,
                  marginTop: 12,
                }}
                resizeMode="cover"
              />
            )}

            {/* Description */}
            <Text className="text-sm text-gray-700 mt-3">{readMoreDish?.description}</Text>

            {/* Ingredients */}
            <View className="mt-4">
              <Text className="text-sm font-medium">Ingredients</Text>
              {(readMoreDish?.ingredients || []).map((ing: string, idx: number) => (
                <Text key={idx} className="text-sm text-gray-700 mt-1">
                  • {ing}
                </Text>
              ))}
            </View>

            {/* Actions */}
            <View className="flex-row justify-end mt-6">
              <TouchableOpacity
                className="mr-3 px-4 py-2 bg-amber-500 rounded-full"
                onPress={() => {
                  /* add/remove logic */
                }}
              >
                <Text className="text-white">Add</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setReadMoreDish(null)}
                className="px-4 py-2 border rounded-full"
              >
                <Text>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
