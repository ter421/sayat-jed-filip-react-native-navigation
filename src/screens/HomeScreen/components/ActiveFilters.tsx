import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ActiveFiltersProps {
  theme: any;
  selectedBrands: string[];
  priceRange: { min: number; max: number };
  onBrandRemove: (brand: string) => void;
  onPriceRangeRemove: () => void;
}

const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  theme,
  selectedBrands,
  priceRange,
  onBrandRemove,
  onPriceRangeRemove,
}) => {
  const hasActiveFilters = selectedBrands.length > 0 || priceRange.min > 0 || priceRange.max < 5000;

  if (!hasActiveFilters) {
    return null;
  }

  return (
    <View style={styles.activeFiltersContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.activeFiltersScroll}
      >
        {selectedBrands.map((brand) => (
          <View
            key={brand}
            style={[styles.activeFilterChip, { backgroundColor: theme.primary }]}
          >
            <Text style={styles.activeFilterText}>{brand}</Text>
            <TouchableOpacity onPress={() => onBrandRemove(brand)}>
              <Ionicons name="close" size={16} color="#000" />
            </TouchableOpacity>
          </View>
        ))}
        {(priceRange.min > 0 || priceRange.max < 5000) && (
          <View style={[styles.activeFilterChip, { backgroundColor: theme.primary }]}>
            <Text style={styles.activeFilterText}>
              ${priceRange.min} - ${priceRange.max}
            </Text>
            <TouchableOpacity onPress={onPriceRangeRemove}>
              <Ionicons name="close" size={16} color="#000" />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  activeFiltersContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  activeFiltersScroll: {
    gap: 8,
  },
  activeFilterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    gap: 6,
  },
  activeFilterText: {
    color: '#000',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default ActiveFilters;