import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Animated,
  Alert,
  PanResponder,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { useCart } from '../../contexts/CartContext';
import { useTheme } from '../../contexts/ThemeContext';
import { CartItem } from '../../types';
import ConfirmDeleteModal from '../../screens/CartScreen/ConfirmDeleteModal';
import ClearAllConfirmModal from '../../screens/CartScreen/ClearAllConfirmModal';
import { styles, DELETE_BUTTON_WIDTH } from '../../screens/CartScreen/CartScreenStyles';

type CartScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Cart'>;

interface Props {
  navigation: CartScreenNavigationProp;
}

const SWIPE_THRESHOLD = -100;

const CartScreen: React.FC<Props> = ({ navigation }) => {
  const { 
    cartItems, 
    increaseQuantity, 
    decreaseQuantity, 
    removeFromCart, 
    clearCart, 
    getCartTotal,
    error 
  } = useCart();
  const { theme, isDarkMode } = useTheme();
  const [confirmDeleteItem, setConfirmDeleteItem] = useState<string | null>(null);
  const [showClearAllConfirm, setShowClearAllConfirm] = useState(false);

  // Track which item is being animated
  const itemAnimations = useRef<{ [key: string]: Animated.Value }>({});
  const swipeAnimations = useRef<{ [key: string]: Animated.Value }>({});

  const getItemAnimation = (itemId: string) => {
    if (!itemAnimations.current[itemId]) {
      itemAnimations.current[itemId] = new Animated.Value(1);
    }
    return itemAnimations.current[itemId];
  };

  const getSwipeAnimation = (itemId: string) => {
    if (!swipeAnimations.current[itemId]) {
      swipeAnimations.current[itemId] = new Animated.Value(0);
    }
    return swipeAnimations.current[itemId];
  };

  // Show error alerts
  useEffect(() => {
    if (error) {
      Alert.alert('Cart Error', error, [{ text: 'OK' }]);
    }
  }, [error]);

  const handleDecreasePress = (item: CartItem) => {
    if (item.quantity === 1) {
      // Show confirmation modal when quantity is 1
      setConfirmDeleteItem(item.id);
    } else {
      // Animate the item
      const animation = getItemAnimation(item.id);
      Animated.sequence([
        Animated.timing(animation, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.spring(animation, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();

      decreaseQuantity(item.id);
    }
  };

  const handleIncreasePress = async (item: CartItem) => {
    // Animate the item
    const animation = getItemAnimation(item.id);
    Animated.sequence([
      Animated.timing(animation, {
        toValue: 1.05,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(animation, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    const success = await increaseQuantity(item.id);
    if (!success) {
      Alert.alert(
        'Limit Reached',
        'Maximum quantity (99) reached for this item.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleConfirmDelete = () => {
    if (confirmDeleteItem) {
      removeFromCart(confirmDeleteItem);
      setConfirmDeleteItem(null);
    }
  };

  const handleClearAllPress = () => {
    clearCart();
    setShowClearAllConfirm(false);
  };

  const handleSwipeDelete = (itemId: string) => {
    const swipeAnim = getSwipeAnimation(itemId);
    
    // Animate swipe back and fade out
    Animated.parallel([
      Animated.timing(swipeAnim, {
        toValue: -400,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      removeFromCart(itemId);
    });
  };

  const renderCartItem = ({ item }: { item: CartItem }) => {
    const animation = getItemAnimation(item.id);
    const swipeAnim = getSwipeAnimation(item.id);

    const panResponder = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 5;
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          swipeAnim.setValue(Math.max(gestureState.dx, -DELETE_BUTTON_WIDTH));
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < SWIPE_THRESHOLD) {
          // Swipe threshold reached - show delete button
          Animated.spring(swipeAnim, {
            toValue: -DELETE_BUTTON_WIDTH,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }).start();
        } else {
          // Snap back
          Animated.spring(swipeAnim, {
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
            onPress={() => handleSwipeDelete(item.id)}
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
                { translateX: swipeAnim },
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
                onPress={() => handleDecreasePress(item)}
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
                onPress={() => handleIncreasePress(item)}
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

  const EmptyCart = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="cart-outline" size={100} color={theme.secondaryText} />
      <Text style={[styles.emptyText, { color: theme.text }]}>Your cart is empty</Text>
      <Text style={[styles.emptySubtext, { color: theme.secondaryText }]}>
        Start building your collection
      </Text>
      <TouchableOpacity
        style={[styles.shopButton, { backgroundColor: theme.primary }]}
        onPress={() => navigation.navigate('Home')}
      >
        <Ionicons name="musical-notes" size={20} color="#000" />
        <Text style={styles.shopText}>Browse Guitars</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      <View style={[styles.header, { 
        backgroundColor: theme.secondaryBackground,
        borderBottomColor: theme.border,
      }]}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.title, { color: theme.text }]}>Your Cart</Text>
          <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
            {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
          </Text>
        </View>
        {cartItems.length > 0 ? (
          <TouchableOpacity 
            onPress={() => setShowClearAllConfirm(true)}
            style={styles.clearAllButton}
          >
            <Ionicons name="trash-outline" size={24} color={theme.danger} />
          </TouchableOpacity>
        ) : (
          <View style={styles.clearAllButton} />
        )}
      </View>

      {cartItems.length > 0 && (
        <View style={styles.swipeHintContainer}>
          <Ionicons name="arrow-back" size={14} color={theme.secondaryText} />
          <Text style={[styles.swipeHint, { color: theme.secondaryText }]}>
            Swipe left to delete
          </Text>
        </View>
      )}

      {cartItems.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          <View style={[styles.footer, { 
            backgroundColor: theme.secondaryBackground,
            borderTopColor: theme.border,
          }]}>
            <View style={styles.summaryRow}>
              <View style={styles.summaryLabelContainer}>
                <Ionicons name="pricetag-outline" size={18} color={theme.secondaryText} />
                <Text style={[styles.summaryLabel, { color: theme.secondaryText }]}>
                  Subtotal
                </Text>
              </View>
              <Text style={[styles.summaryValue, { color: theme.text }]}>
                ${getCartTotal().toFixed(2)}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <View style={styles.summaryLabelContainer}>
                <Ionicons name="car-outline" size={18} color={theme.secondaryText} />
                <Text style={[styles.summaryLabel, { color: theme.secondaryText }]}>
                  Shipping
                </Text>
              </View>
              <Text style={[styles.summaryValue, { color: theme.success }]}>
                FREE
              </Text>
            </View>

            <View style={[styles.totalContainer, { borderTopColor: theme.border }]}>
              <Text style={[styles.totalLabel, { color: theme.text }]}>Total</Text>
              <Text style={[styles.totalAmount, { color: theme.primary }]}>
                ${getCartTotal().toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.checkoutButton, { backgroundColor: theme.primary }]}
              onPress={() => navigation.navigate('Checkout')}
            >
              <Ionicons name="card" size={20} color="#000" />
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.continueButton}
              onPress={() => navigation.navigate('Home')}
            >
              <Ionicons name="arrow-back" size={16} color={theme.primary} />
              <Text style={[styles.continueText, { color: theme.primary }]}>
                Continue Shopping
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Modals */}
      <ConfirmDeleteModal
        visible={confirmDeleteItem !== null}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDeleteItem(null)}
        theme={theme}
      />

      <ClearAllConfirmModal
        visible={showClearAllConfirm}
        itemCount={cartItems.length}
        onConfirm={handleClearAllPress}
        onCancel={() => setShowClearAllConfirm(false)}
        theme={theme}
      />
    </SafeAreaView>
  );
};

export default CartScreen;