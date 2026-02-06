import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface OrderSummarySectionProps {
  theme: any;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

const OrderSummarySection: React.FC<OrderSummarySectionProps> = ({
  theme,
  subtotal,
  shipping,
  tax,
  total,
}) => {
  return (
    <View style={[styles.summarySection, { 
      backgroundColor: theme.cardBackground,
      borderColor: theme.border,
    }]}>
      <View style={styles.summaryRow}>
        <Text style={[styles.summaryLabel, { color: theme.secondaryText }]}>
          Subtotal
        </Text>
        <Text style={[styles.summaryValue, { color: theme.text }]}>
          ${subtotal.toFixed(2)}
        </Text>
      </View>
      
      <View style={styles.summaryRow}>
        <Text style={[styles.summaryLabel, { color: theme.secondaryText }]}>
          Shipping
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={[styles.summaryValue, { color: theme.success }]}>
            FREE
          </Text>
          {shipping > 0 && (
            <View style={[styles.freeTag, { backgroundColor: theme.success }]}>
              <Text style={styles.freeTagText}>SAVE ${shipping.toFixed(2)}</Text>
            </View>
          )}
        </View>
      </View>
      
      <View style={styles.summaryRow}>
        <Text style={[styles.summaryLabel, { color: theme.secondaryText }]}>
          Tax
        </Text>
        <Text style={[styles.summaryValue, { color: theme.text }]}>
          ${tax.toFixed(2)}
        </Text>
      </View>

      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      <View style={styles.totalRow}>
        <Text style={[styles.totalLabel, { color: theme.text }]}>
          Total
        </Text>
        <Text style={[styles.totalAmount, { color: theme.primary }]}>
          ${total.toFixed(2)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  summarySection: {
    padding: 16,
    margin: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  freeTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  freeTagText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    marginVertical: 8,
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default OrderSummarySection;