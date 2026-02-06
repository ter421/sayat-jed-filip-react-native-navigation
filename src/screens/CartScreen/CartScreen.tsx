import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  FlatList,
  SafeAreaView,
  StatusBar,
  Animated,
  Alert,
  Text,
  StyleSheet,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { useCart } from '../../contexts/CartContext';
import { useTheme } from '../../contexts/ThemeContext';
import { CartItem as CartItemType } from '../../types';
import ConfirmDeleteModal from './ConfirmDeleteModal';
import ClearAllConfirmModal from './ClearAllConfirmModal';
import CartHeader from './components/CartHeader';
import CartItem from './components/CartItem';
import CartFooter from './components/CartFooter';
import EmptyCart from './components/EmptyCart';

type CartScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Cart'>;

interface Props {
  navigation: CartScreenNavigationProp;
}

const SWIPE_THRESHOLD = -100;
const DELETE_BUTTON_WIDTH = 80;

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
  const { theme, isDarkMode, toggleTheme } = useTheme();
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

  const handleDecreasePress = (item: CartItemType) => {
    if (item.quantity === 1) {
      setConfirmDeleteItem(item.id);
    } else {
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

  const handleIncreasePress = async (item: CartItemType) => {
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
    
    Animated.timing(swipeAnim, {
      toValue: -400,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      removeFromCart(itemId);
      delete itemAnimations.current[itemId];
      delete swipeAnimations.current[itemId];
    });
  };

  const renderCartItem = ({ item }: { item: CartItemType }) => {
    const animation = getItemAnimation(item.id);
    const swipeAnim = getSwipeAnimation(item.id);

    return (
      <CartItem
        item={item}
        theme={theme}
        animation={animation}
        swipeAnimation={swipeAnim}
        onDecrease={() => handleDecreasePress(item)}
        onIncrease={() => handleIncreasePress(item)}
        onDelete={() => handleSwipeDelete(item.id)}
        deleteButtonWidth={DELETE_BUTTON_WIDTH}
        swipeThreshold={SWIPE_THRESHOLD}
      />
    );
  };

  return (
    <SafeAreaView style={[localStyles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      <CartHeader
        theme={theme}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        itemsCount={cartItems.length}
        onBackPress={() => navigation.goBack()}
        onClearAllPress={() => setShowClearAllConfirm(true)}
      />

      {cartItems.length > 0 && (
        <View style={localStyles.swipeHintContainer}>
          <Text style={[localStyles.swipeHint, { color: theme.secondaryText }]}>
            ← Swipe left to delete
          </Text>
        </View>
      )}

      {cartItems.length === 0 ? (
        <EmptyCart
          theme={theme}
          onBrowsePress={() => navigation.navigate('Home')}
        />
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={localStyles.listContent}
            showsVerticalScrollIndicator={false}
          />

          <CartFooter
            theme={theme}
            subtotal={getCartTotal()}
            total={getCartTotal()}
            onCheckout={() => navigation.navigate('Checkout')}
            onContinueShopping={() => navigation.navigate('Home')}
          />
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

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  swipeHintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 6,
  },
  swipeHint: {
    fontSize: 12,
    fontStyle: 'italic',
  },
  listContent: {
    padding: 16,
    paddingBottom: 20,
  },
});

export default CartScreen;