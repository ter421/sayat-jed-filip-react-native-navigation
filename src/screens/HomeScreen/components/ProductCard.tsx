import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../../../types';

interface ProductCardProps {
  product: Product;
  theme: any;
  onPress: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  theme,
  onPress,
  onQuickAdd,
}) => {
  return (
    <TouchableOpacity 
      style={[styles.productCard, { 
        backgroundColor: theme.cardBackground,
        borderColor: theme.border,
        shadowColor: theme.shadow,
      }]}
      activeOpacity={0.9}
      onPress={() => onPress(product)}
    >
      {product.image && (
        <Image 
          source={{ uri: product.image }} 
          style={styles.productImage}
          resizeMode="cover"
        />
      )}
      <View style={styles.productDetails}>
        <View style={styles.brandTag}>
          <Text style={[styles.brandText, { color: theme.primary }]}>{product.brand}</Text>
        </View>
        <Text style={[styles.productName, { color: theme.text }]} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={[styles.productCategory, { color: theme.secondaryText }]}>
          {product.category}
        </Text>
        <View style={styles.priceRow}>
          <Text style={[styles.productPrice, { color: theme.primary }]}>
            ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
          <TouchableOpacity
            style={[
              styles.addButton, 
              { backgroundColor: theme.primary }
            ]}
            onPress={(e) => {
              e.stopPropagation();
              onQuickAdd(product);
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="add" size={16} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  productCard: {
    flex: 1,
    margin: 8,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    maxWidth: '47%',
  },
  productImage: {
    width: '100%',
    height: 140,
    backgroundColor: '#f0f0f0',
  },
  productDetails: {
    padding: 12,
  },
  brandTag: {
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  brandText: {
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
    minHeight: 36,
  },
  productCategory: {
    fontSize: 11,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProductCard;