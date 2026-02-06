import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CartFooterProps {
  theme: any;
  subtotal: number;
  total: number;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

const CartFooter: React.FC<CartFooterProps> = ({
  theme,
  subtotal,
  total,
  onCheckout,
  onContinueShopping,
}) => {
  return (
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
          ${subtotal.toFixed(2)}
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
          ${total.toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.checkoutButton, { backgroundColor: theme.primary }]}
        onPress={onCheckout}
      >
        <Ionicons name="card" size={20} color="#000" />
        <Text style={styles.checkoutText}>Proceed to Checkout</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.continueButton}
        onPress={onContinueShopping}
      >
        <Ionicons name="arrow-back" size={16} color={theme.primary} />
        <Text style={[styles.continueText, { color: theme.primary }]}>
          Continue Shopping
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    padding: 20,
    borderTopWidth: 1,
    elevation: 8,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  checkoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  checkoutText: {
    color: '#000',
    fontSize: 17,
    fontWeight: 'bold',
  },
  continueButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 12,
  },
  continueText: {
    fontSize: 15,
    fontWeight: '600',
  },
});

export default CartFooter;