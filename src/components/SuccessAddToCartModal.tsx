import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../types';

interface SuccessAddToCartModalProps {
  visible: boolean;
  product: Product | null;
  quantity: number;
  theme: any;
}

const SuccessAddToCartModal: React.FC<SuccessAddToCartModalProps> = ({
  visible,
  product,
  quantity,
  theme,
}) => {
  const successScaleAnim = useRef(new Animated.Value(0)).current;
  const successOpacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(successScaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 50,
          friction: 7,
        }),
        Animated.timing(successOpacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      successScaleAnim.setValue(0);
      successOpacityAnim.setValue(0);
    }
  }, [visible, successScaleAnim, successOpacityAnim]);

  if (!product) return null;

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => {}}
    >
      <View style={styles.successOverlay}>
        <Animated.View
          style={[
            styles.successContent,
            {
              backgroundColor: theme.cardBackground,
              opacity: successOpacityAnim,
              transform: [{ scale: successScaleAnim }],
            },
          ]}
        >
          <View style={[styles.successIconContainer, { backgroundColor: theme.success }]}>
            <Ionicons name="checkmark" size={40} color="#FFF" />
          </View>
          <Text style={[styles.successTitle, { color: theme.text }]}>
            Added to Cart!
          </Text>
          <Text style={[styles.successMessage, { color: theme.secondaryText }]}>
            {quantity} {quantity === 1 ? 'item' : 'items'} added successfully
          </Text>
          <View style={[styles.successDetailCard, { backgroundColor: theme.background }]}>
            <Text style={[styles.successDetailLabel, { color: theme.secondaryText }]}>
              {product.name}
            </Text>
            <Text style={[styles.successDetailValue, { color: theme.primary }]}>
              ${(product.price * quantity).toFixed(2)}
            </Text>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  successOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successContent: {
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    maxWidth: 320,
    width: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  successIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  successMessage: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 16,
  },
  successDetailCard: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  successDetailLabel: {
    fontSize: 13,
    marginBottom: 6,
    textAlign: 'center',
  },
  successDetailValue: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default SuccessAddToCartModal;