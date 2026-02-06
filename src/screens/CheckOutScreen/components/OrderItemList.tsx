import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem } from '../../../types';

interface OrderItemsListProps {
  theme: any;
  cartItems: CartItem[];
}

const OrderItemsList: React.FC<OrderItemsListProps> = ({ theme, cartItems }) => {
  const renderCheckoutItem = ({ item, index }: { item: CartItem; index: number }) => (
    <View style={[styles.checkoutItemCard, { 
      backgroundColor: theme.cardBackground,
      borderColor: theme.border,
    }]}>
      <View style={[styles.itemNumber, { backgroundColor: theme.primary }]}>
        <Text style={styles.itemNumberText}>{index + 1}</Text>
      </View>
      {item.image && (
        <Image 
          source={{ uri: item.image }} 
          style={styles.itemImage}
          resizeMode="cover"
        />
      )}
      <View style={styles.itemDetails}>
        <Text style={[styles.itemBrand, { color: theme.primary }]}>
          {item.brand}
        </Text>
        <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.itemMeta}>
          <View style={styles.metaRow}>
            <Ionicons name="cube-outline" size={14} color={theme.secondaryText} />
            <Text style={[styles.itemQuantity, { color: theme.secondaryText }]}>
              Qty: {item.quantity}
            </Text>
          </View>
          <Text style={[styles.itemUnitPrice, { color: theme.secondaryText }]}>
            ${item.price.toFixed(2)} each
          </Text>
        </View>
      </View>
      <View style={styles.priceDetails}>
        <Text style={[styles.itemTotal, { color: theme.primary }]}>
          ${(item.price * item.quantity).toFixed(2)}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.itemsSection}>
      <View style={styles.itemsSectionHeader}>
        <View style={styles.sectionHeader}>
          <Ionicons name="list" size={20} color={theme.primary} />
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Order Items
          </Text>
        </View>
        <Text style={[styles.itemsCount, { color: theme.secondaryText }]}>
          {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
        </Text>
      </View>
      
      <FlatList
        data={cartItems}
        renderItem={renderCheckoutItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  itemsSection: {
    padding: 16,
  },
  itemsSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemsCount: {
    fontSize: 13,
  },
  checkoutItemCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
  },
  itemNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  itemNumberText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: '#f0f0f0',
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemBrand: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    lineHeight: 18,
  },
  itemMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  itemQuantity: {
    fontSize: 12,
  },
  itemUnitPrice: {
    fontSize: 11,
  },
  priceDetails: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OrderItemsList;