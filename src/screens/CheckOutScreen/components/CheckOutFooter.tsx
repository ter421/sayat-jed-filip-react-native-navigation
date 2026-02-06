import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CheckoutFooterProps {
  theme: any;
  total: number;
  isProcessing: boolean;
  disabled: boolean;
  onPlaceOrder: () => void;
}

const CheckoutFooter: React.FC<CheckoutFooterProps> = ({
  theme,
  total,
  isProcessing,
  disabled,
  onPlaceOrder,
}) => {
  return (
    <View style={[styles.footer, { 
      backgroundColor: theme.secondaryBackground,
      borderTopColor: theme.border,
    }]}>
      <View style={styles.footerTotal}>
        <Text style={[styles.footerTotalLabel, { color: theme.secondaryText }]}>
          Total Amount
        </Text>
        <Text style={[styles.footerTotalAmount, { color: theme.primary }]}>
          ${total.toFixed(2)}
        </Text>
      </View>
      
      <TouchableOpacity
        style={[
          styles.checkoutButton,
          { 
            backgroundColor: isProcessing || disabled ? theme.inputBackground : theme.primary,
            opacity: disabled ? 0.6 : 1,
          },
        ]}
        onPress={onPlaceOrder}
        disabled={isProcessing || disabled}
      >
        {isProcessing ? (
          <ActivityIndicator color="#000" />
        ) : (
          <>
            <Ionicons name="checkmark-circle" size={20} color="#FFF" />
            <Text style={styles.checkoutText}>Place Order</Text>
          </>
        )}
      </TouchableOpacity>

      <View style={styles.securePayment}>
        <Ionicons name="lock-closed" size={14} color={theme.secondaryText} />
        <Text style={[styles.secureText, { color: theme.secondaryText }]}>
          Secure Payment Gateway
        </Text>
      </View>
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
  footerTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  footerTotalLabel: {
    fontSize: 14,
  },
  footerTotalAmount: {
    fontSize: 22,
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
    color: '#FFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  securePayment: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  secureText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default CheckoutFooter;