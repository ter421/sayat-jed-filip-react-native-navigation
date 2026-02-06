import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface FilterModalProps {
  visible: boolean;
  sortBy: 'name' | 'price-low' | 'price-high' | 'brand';
  selectedBrands: string[];
  priceRange: { min: number; max: number };
  brands: string[];
  onClose: () => void;
  onSortChange: (value: 'name' | 'price-low' | 'price-high' | 'brand') => void;
  onBrandToggle: (brand: string) => void;
  onPriceRangeChange: (range: { min: number; max: number }) => void;
  onClearFilters: () => void;
  onApplyFilters: () => void;
  theme: any;
}

const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  sortBy,
  selectedBrands,
  priceRange,
  brands,
  onClose,
  onSortChange,
  onBrandToggle,
  onPriceRangeChange,
  onClearFilters,
  onApplyFilters,
  theme,
}) => {
  const quickPriceRanges = [
    { label: 'Under $500', min: 0, max: 500 },
    { label: '$500 - $1000', min: 500, max: 1000 },
    { label: '$1000 - $2000', min: 1000, max: 2000 },
    { label: '$2000+', min: 2000, max: 5000 },
  ];

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={[styles.modalContent, { backgroundColor: theme.secondaryBackground }]}>
          <View style={[styles.modalHeader, { borderBottomColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Filters & Sort</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color={theme.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            {/* Sort Section */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Sort By</Text>
            <View style={styles.sortContainer}>
              {[
                { label: 'Name (A-Z)', value: 'name' as const },
                { label: 'Price: Low to High', value: 'price-low' as const },
                { label: 'Price: High to Low', value: 'price-high' as const },
                { label: 'Brand', value: 'brand' as const },
              ].map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.sortOption,
                    {
                      backgroundColor: sortBy === option.value ? theme.primary : theme.inputBackground,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() => onSortChange(option.value)}
                >
                  <Text
                    style={[
                      styles.sortOptionText,
                      { color: sortBy === option.value ? '#000' : theme.text },
                    ]}
                  >
                    {option.label}
                  </Text>
                  {sortBy === option.value && (
                    <Ionicons name="checkmark-circle" size={20} color="#000" />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* Brand Filter */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Brands</Text>
            <View style={styles.brandContainer}>
              {brands.map((brand) => (
                <TouchableOpacity
                  key={brand}
                  style={[
                    styles.brandChip,
                    {
                      backgroundColor: selectedBrands.includes(brand) ? theme.primary : theme.inputBackground,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() => onBrandToggle(brand)}
                >
                  <Text
                    style={[
                      styles.brandChipText,
                      { color: selectedBrands.includes(brand) ? '#000' : theme.text },
                    ]}
                  >
                    {brand}
                  </Text>
                  {selectedBrands.includes(brand) && (
                    <Ionicons name="checkmark-circle" size={18} color="#000" />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* Price Range */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Price Range</Text>
            <View style={styles.priceRangeContainer}>
              <View style={styles.priceInputContainer}>
                <Text style={[styles.priceLabel, { color: theme.secondaryText }]}>Min</Text>
                <TextInput
                  style={[
                    styles.priceInput,
                    {
                      backgroundColor: theme.inputBackground,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  value={priceRange.min.toString()}
                  onChangeText={(text) => {
                    const value = parseInt(text) || 0;
                    onPriceRangeChange({ ...priceRange, min: Math.max(0, value) });
                  }}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={theme.secondaryText}
                />
              </View>
              <Text style={[styles.priceSeparator, { color: theme.text }]}>-</Text>
              <View style={styles.priceInputContainer}>
                <Text style={[styles.priceLabel, { color: theme.secondaryText }]}>Max</Text>
                <TextInput
                  style={[
                    styles.priceInput,
                    {
                      backgroundColor: theme.inputBackground,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  value={priceRange.max.toString()}
                  onChangeText={(text) => {
                    const value = parseInt(text) || 5000;
                    onPriceRangeChange({ ...priceRange, max: Math.min(5000, value) });
                  }}
                  keyboardType="numeric"
                  placeholder="5000"
                  placeholderTextColor={theme.secondaryText}
                />
              </View>
            </View>

            {/* Quick Price Ranges */}
            <View style={styles.quickPriceContainer}>
              {quickPriceRanges.map((range) => (
                <TouchableOpacity
                  key={range.label}
                  style={[
                    styles.quickPriceChip,
                    {
                      backgroundColor:
                        priceRange.min === range.min && priceRange.max === range.max
                          ? theme.primary
                          : theme.inputBackground,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() => onPriceRangeChange({ min: range.min, max: range.max })}
                >
                  <Text
                    style={[
                      styles.quickPriceText,
                      {
                        color:
                          priceRange.min === range.min && priceRange.max === range.max
                            ? '#000'
                            : theme.text,
                      },
                    ]}
                  >
                    {range.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View style={[styles.modalFooter, { borderTopColor: theme.border }]}>
            <TouchableOpacity
              style={[
                styles.clearButton,
                {
                  backgroundColor: theme.background,
                  borderColor: theme.border,
                },
              ]}
              onPress={onClearFilters}
            >
              <Text style={[styles.clearButtonText, { color: theme.text }]}>Clear All</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.applyButton, { backgroundColor: theme.primary }]}
              onPress={onApplyFilters}
            >
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalBody: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 12,
  },
  sortContainer: {
    gap: 8,
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
  },
  sortOptionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  brandContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  brandChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  brandChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  priceRangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priceInputContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 12,
    marginBottom: 6,
  },
  priceInput: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    fontSize: 14,
    borderWidth: 1,
  },
  priceSeparator: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  quickPriceContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  quickPriceChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  quickPriceText: {
    fontSize: 12,
    fontWeight: '600',
  },
  modalFooter: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  clearButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  applyButton: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#000',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default FilterModal;