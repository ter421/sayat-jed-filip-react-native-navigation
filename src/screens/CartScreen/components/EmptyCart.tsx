import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EmptyCartProps {
  theme: any;
  onBrowsePress: () => void;
}

const EmptyCart: React.FC<EmptyCartProps> = ({ theme, onBrowsePress }) => {
  return (
    <View style={styles.emptyContainer}>
      <Ionicons name="cart-outline" size={100} color={theme.secondaryText} />
      <Text style={[styles.emptyText, { color: theme.text }]}>Your cart is empty</Text>
      <Text style={[styles.emptySubtext, { color: theme.secondaryText }]}>
        Start building your collection
      </Text>
      <TouchableOpacity
        style={[styles.shopButton, { backgroundColor: theme.primary }]}
        onPress={onBrowsePress}
      >
        <Ionicons name="musical-notes" size={20} color="#000" />
        <Text style={styles.shopText}>Browse Guitars</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 15,
    marginBottom: 32,
    textAlign: 'center',
  },
  shopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  shopText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default EmptyCart;