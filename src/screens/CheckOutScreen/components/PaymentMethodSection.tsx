import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PaymentMethod {
  type: 'credit' | 'debit' | 'paypal' | 'cash';
  label: string;
  icon: string;
}

interface PaymentMethodSectionProps {
  theme: any;
  paymentMethods: PaymentMethod[];
  selectedPayment: 'credit' | 'debit' | 'paypal' | 'cash';
  onSelectPayment: (type: 'credit' | 'debit' | 'paypal' | 'cash') => void;
}

const PaymentMethodSection: React.FC<PaymentMethodSectionProps> = ({
  theme,
  paymentMethods,
  selectedPayment,
  onSelectPayment,
}) => {
  return (
    <View style={[styles.section, { backgroundColor: theme.secondaryBackground }]}>
      <View style={styles.sectionHeader}>
        <Ionicons name="card" size={20} color={theme.primary} />
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Payment Method
        </Text>
      </View>
      
      <View style={styles.paymentOptions}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.type}
            style={[
              styles.paymentOption,
              {
                backgroundColor: selectedPayment === method.type 
                  ? `${theme.primary}10` 
                  : theme.cardBackground,
                borderColor: selectedPayment === method.type 
                  ? theme.primary 
                  : theme.border,
              },
            ]}
            onPress={() => onSelectPayment(method.type)}
          >
            <View style={styles.paymentOptionLeft}>
              <Ionicons 
                name={method.icon as any} 
                size={24} 
                color={selectedPayment === method.type ? theme.primary : theme.text} 
              />
              <Text style={[
                styles.paymentLabel, 
                { color: selectedPayment === method.type ? theme.primary : theme.text }
              ]}>
                {method.label}
              </Text>
            </View>
            {selectedPayment === method.type && (
              <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    padding: 16,
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  paymentOptions: {
    gap: 10,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
  },
  paymentOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  paymentLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
});

export default PaymentMethodSection;