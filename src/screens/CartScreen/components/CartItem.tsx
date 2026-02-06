import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, Image, Animated, PanResponder, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem as CartItemType } from '../../../types';

interface CartItemProps {
  item: CartItemType;
  theme: any;
  animation: Animated.Value;
  swipeAnimation: Animated.Value;
  onDecrease: () => void;
  onIncrease: () => void;
  onDelete: () => void;
  deleteButtonWidth: number;
  swipeThreshold: number;
}

const CartItem: React.FC<CartItemProps> = ({
  item,
  theme,
  animation,
  swipeAnimation,
  onDecrease,
  onIncrease,
  onDelete,
  deleteButtonWidth,
  swipeThreshold,
}) => {
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, gestureState) => {
      return Math.abs(gestureState.dx) > 5;
    },
    onPanResponderMove: (_, gestureState) => {
      if (gestureState.dx < 0) {
        swipeAnimation.setValue(Math.max(gestureState.dx, -deleteButtonWidth));
      }
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dx < swipeThreshold) {
        // Swipe threshold reached - show delete button
        Animated.spring(swipeAnimation, {
          toValue: -deleteButtonWidth,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }).start();
      } else {
        // Snap back
        Animated.spring(swipeAnimation, {
          toValue: 0,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }).start();
      }
    },
  });

  return (
    <View style={styles.swipeContainer}>
      {/* Delete Button Background */}
      <View style={[styles.deleteButtonContainer, { backgroundColor: theme.danger }]}>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={onDelete}
        >
          <Ionicons name="trash" size={24} color="#FFF" />
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>

      {/* Swipeable Item */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.cartItemCard,
          {
            backgroundColor: theme.cardBackground,
            borderColor: theme.border,
            transform: [
              { scale: animation },
              { translateX: swipeAnimation },
            ],
          },
        ]}
      >
        {item.image && (
          <Image 
            source={{ uri: item.image }} 
            style={styles.itemImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.itemInfo}>
          <Text style={[styles.itemBrand, { color: theme.primary }]}>
            {item.brand}
          </Text>
          <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={2}>
            {item.name}
          </Text>
          <View style={styles.itemFooter}>
            <Text style={[styles.itemPrice, { color: theme.primary }]}>
              ${item.price.toFixed(2)}
            </Text>
          </View>
          
          {/* Horizontal Quantity Controls */}
          <View style={[styles.quantityContainer, { 
            backgroundColor: theme.inputBackground,
            borderColor: theme.border,
          }]}>
            <TouchableOpacity
              style={styles.quantityControl}
              onPress={onDecrease}
            >
              <Ionicons name="remove" size={20} color={theme.text} />
            </TouchableOpacity>
            
            <View style={styles.quantityDisplay}>
              <Text style={[styles.quantity, { color: theme.text }]}>
                {item.quantity}
              </Text>
            </View>
            
            <TouchableOpacity
              style={styles.quantityControl}
              onPress={onIncrease}
            >
              <Ionicons name="add" size={20} color={theme.text} />
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.itemTotalContainer}>
          <Text style={[styles.itemSubtotal, { color: theme.secondaryText }]}>
            Total
          </Text>
          <Text style={[styles.itemTotal, { color: theme.primary }]}>
            ${(item.price * item.quantity).toFixed(2)}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  swipeContainer: {
    marginBottom: 12,
    position: 'relative',
  },
  deleteButtonContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },
  deleteButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  deleteButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  cartItemCard: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    marginRight: 14,
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemBrand: {
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 20,
  },
  itemFooter: {
    marginBottom: 8,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 10,
    borderWidth: 1,
    overflow: 'hidden',
  },
  quantityControl: {
    padding: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityDisplay: {
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemTotalContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  itemSubtotal: {
    fontSize: 11,
    marginBottom: 4,
  },
  itemTotal: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CartItem;