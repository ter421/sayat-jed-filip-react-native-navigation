import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EmptyResultsProps {
  theme: any;
  onClearFilters: () => void;
}

const EmptyResults: React.FC<EmptyResultsProps> = ({ theme, onClearFilters }) => {
  return (
    <View style={styles.emptyContainer}>
      <Ionicons name="search-outline" size={80} color={theme.secondaryText} />
      <Text style={[styles.emptyText, { color: theme.text }]}>
        No guitars found
      </Text>
      <Text style={[styles.emptySubtext, { color: theme.secondaryText }]}>
        Try adjusting your filters
      </Text>
      <TouchableOpacity
        style={[styles.clearFiltersButton, { backgroundColor: theme.primary }]}
        onPress={onClearFilters}
      >
        <Text style={styles.clearFiltersButtonText}>Clear All Filters</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    marginBottom: 24,
  },
  clearFiltersButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  clearFiltersButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default EmptyResults;