import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Animated,
  Alert,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { Product } from '../types';
import SuccessAddToCartModal from '../components/SuccessAddToCartModal';
import { styles, SCREEN_HEIGHT } from '../..styles/../components/ProductDetailModalStyles';

interface ProductDetailModalProps {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => Promise<boolean>;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  visible,
  product,
  onClose,
  onAddToCart,
}) => {
  const { theme } = useTheme();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Track if component is mounted
  const isMounted = useRef(true);

  // Animation values
  const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (visible) {
      setQuantity(1);
      setImageError(false);
      setImageLoading(true);
      
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      slideAnim.setValue(SCREEN_HEIGHT);
    }
  }, [visible, slideAnim]);

  if (!product) return null;

  const handleQuantityChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (numericValue === '') {
      setQuantity(1);
      return;
    }
    const num = parseInt(numericValue);
    setQuantity(Math.max(1, Math.min(99, num)));
  };

  const handleAddToCartPress = async () => {
    if (isAdding) return;
    
    setIsAdding(true);

    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    try {
      const success = await onAddToCart(product, quantity);
      
      if (success) {
        // Show success modal
        setShowSuccessModal(true);
        
        // Keep success modal visible for 2 seconds
        setTimeout(() => {
          if (isMounted.current) {
            // Hide success modal
            setShowSuccessModal(false);
            
            // Wait for success modal fade out, then close product modal
            setTimeout(() => {
              if (isMounted.current) {
                setQuantity(1);
                // Animate the product modal sliding down
                handleClose();
              }
            }, 300);
          }
        }, 2000);
      } else {
        Alert.alert(
          'Cannot Add to Cart',
          'Maximum quantity limit reached for this item.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Failed to add item to cart. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsAdding(false);
    }
  };

  const handleIncreasePress = () => {
    if (quantity < 99) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleDecreasePress = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleClose = () => {
    Animated.timing(slideAnim, {
      toValue: SCREEN_HEIGHT,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };

  return (
    <>
      <Modal
        animationType="fade"
        transparent={true}
        visible={visible}
        onRequestClose={handleClose}
      >
        <View style={styles.container}>
          {/* Backdrop */}
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={handleClose}
          />
          
          {/* Modal Content */}
          <Animated.View 
            style={[
              styles.modalContainer, 
              { 
                backgroundColor: theme.background,
                transform: [{ translateY: slideAnim }],
              }
            ]}
          >
            {/* Header */}
            <View style={[styles.header, { borderBottomColor: theme.border }]}>
              <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                <Ionicons name="close" size={28} color={theme.text} />
              </TouchableOpacity>
              <Text style={[styles.headerTitle, { color: theme.text }]}>Product Details</Text>
              <View style={{ width: 28 }} />
            </View>

            {/* Scrollable Content */}
            <ScrollView 
              style={styles.scrollView}
              showsVerticalScrollIndicator={false}
            >
              {/* Product Image */}
              <View style={styles.imageContainer}>
                {imageLoading && !imageError && (
                  <View style={styles.imageLoadingContainer}>
                    <ActivityIndicator size="large" color={theme.primary} />
                  </View>
                )}
                
                {imageError ? (
                  <View style={[styles.imageErrorContainer, { backgroundColor: theme.cardBackground }]}>
                    <Ionicons name="image-outline" size={60} color={theme.secondaryText} />
                    <Text style={[styles.imageErrorText, { color: theme.secondaryText }]}>
                      Image not available
                    </Text>
                  </View>
                ) : (
                  product.image && (
                    <Image
                      source={{ uri: product.image }}
                      style={styles.productImage}
                      resizeMode="cover"
                      onLoadStart={() => setImageLoading(true)}
                      onLoadEnd={() => setImageLoading(false)}
                      onError={() => {
                        setImageError(true);
                        setImageLoading(false);
                      }}
                    />
                  )
                )}
              </View>

              {/* Product Info */}
              <View style={styles.productInfo}>
                <View style={[styles.brandBadge, { backgroundColor: theme.primary }]}>
                  <Text style={styles.brandBadgeText}>{product.brand}</Text>
                </View>

                <Text style={[styles.productName, { color: theme.text }]}>
                  {product.name}
                </Text>

                <View style={styles.categoryRow}>
                  <MaterialIcons name="category" size={16} color={theme.secondaryText} />
                  <Text style={[styles.categoryText, { color: theme.secondaryText }]}>
                    {product.category}
                  </Text>
                </View>

                <View style={styles.priceContainer}>
                  <Text style={[styles.priceLabel, { color: theme.secondaryText }]}>
                    Price
                  </Text>
                  <Text style={[styles.price, { color: theme.primary }]}>
                    ${product.price.toFixed(2)}
                  </Text>
                </View>

                {/* Description */}
                {product.description && (
                  <View style={styles.descriptionContainer}>
                    <View style={styles.descriptionHeader}>
                      <Ionicons name="information-circle-outline" size={20} color={theme.primary} />
                      <Text style={[styles.descriptionTitle, { color: theme.text }]}>
                        Description
                      </Text>
                    </View>
                    <Text style={[styles.description, { color: theme.secondaryText }]}>
                      {product.description}
                    </Text>
                  </View>
                )}

                {/* Features */}
                {product.features && product.features.length > 0 && (
                  <View style={styles.featuresContainer}>
                    {product.features.map((feature, index) => (
                      <View key={index} style={styles.featureItem}>
                        <Ionicons name="checkmark-circle" size={20} color={theme.primary} />
                        <Text style={[styles.featureText, { color: theme.secondaryText }]}>
                          {feature}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Quantity Selector */}
                <View style={styles.quantitySection}>
                  <View style={styles.quantityHeader}>
                    <Text style={[styles.quantityLabel, { color: theme.text }]}>
                      Quantity
                    </Text>
                    <Text style={[styles.quantityLimit, { color: theme.secondaryText }]}>
                      Max: 99
                    </Text>
                  </View>
                  <View style={[
                    styles.quantityContainer,
                    { 
                      backgroundColor: theme.inputBackground,
                      borderColor: theme.border,
                    }
                  ]}>
                    <TouchableOpacity
                      style={[
                        styles.quantityControl,
                        quantity <= 1 && styles.quantityControlDisabled,
                      ]}
                      onPress={handleDecreasePress}
                      disabled={quantity <= 1}
                    >
                      <Ionicons 
                        name="remove" 
                        size={24} 
                        color={quantity <= 1 ? theme.secondaryText : theme.text} 
                      />
                    </TouchableOpacity>
                    
                    <TextInput
                      style={[styles.quantityInput, { color: theme.text }]}
                      value={quantity.toString()}
                      onChangeText={handleQuantityChange}
                      keyboardType="number-pad"
                      maxLength={2}
                    />
                    
                    <TouchableOpacity
                      style={[
                        styles.quantityControl,
                        quantity >= 99 && styles.quantityControlDisabled,
                      ]}
                      onPress={handleIncreasePress}
                      disabled={quantity >= 99}
                    >
                      <Ionicons 
                        name="add" 
                        size={24} 
                        color={quantity >= 99 ? theme.secondaryText : theme.text} 
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Total */}
                <View style={[
                  styles.totalContainer,
                  { backgroundColor: theme.inputBackground }
                ]}>
                  <Text style={[styles.totalLabel, { color: theme.secondaryText }]}>
                    Total Price
                  </Text>
                  <Text style={[styles.totalAmount, { color: theme.primary }]}>
                    ${(product.price * quantity).toFixed(2)}
                  </Text>
                </View>
              </View>
            </ScrollView>

            {/* Footer */}
            <View style={[styles.footer, { borderTopColor: theme.border }]}>
              <Animated.View style={{ transform: [{ scale: buttonScaleAnim }] }}>
                <TouchableOpacity
                  style={[
                    styles.addToCartButton,
                    { 
                      backgroundColor: isAdding ? theme.inputBackground : theme.primary,
                    }
                  ]}
                  onPress={handleAddToCartPress}
                  disabled={isAdding}
                >
                  {isAdding ? (
                    <ActivityIndicator color="#000" />
                  ) : (
                    <>
                      <Ionicons name="cart" size={20} color="#000" />
                      <Text style={styles.addToCartText}>Add to Cart</Text>
                    </>
                  )}
                </TouchableOpacity>
              </Animated.View>
            </View>
          </Animated.View>
        </View>
      </Modal>

      {/* Success Modal */}
      <SuccessAddToCartModal
        visible={showSuccessModal}
        product={product}
        quantity={quantity}
        theme={theme}
      />
    </>
  );
};

export default ProductDetailModal;