import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Address {
  id: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault?: boolean;
}

interface DeliveryAddressSectionProps {
  theme: any;
  selectedAddress: Address | null;
  onChangeAddress: () => void;
}

const DeliveryAddressSection: React.FC<DeliveryAddressSectionProps> = ({
  theme,
  selectedAddress,
  onChangeAddress,
}) => {
  return (
    <View style={[styles.section, { backgroundColor: theme.secondaryBackground }]}>
      <View style={styles.sectionHeader}>
        <Ionicons name="location" size={20} color={theme.primary} />
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Delivery Address
        </Text>
      </View>
      
      {selectedAddress ? (
        <View style={[styles.addressCard, { 
          backgroundColor: theme.cardBackground,
          borderColor: theme.border,
        }]}>
          <Text style={[styles.addressName, { color: theme.text }]}>
            {selectedAddress.fullName}
          </Text>
          <Text style={[styles.addressText, { color: theme.secondaryText }]}>
            {selectedAddress.street}
          </Text>
          <Text style={[styles.addressText, { color: theme.secondaryText }]}>
            {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode}
          </Text>
          <Text style={[styles.addressText, { color: theme.secondaryText }]}>
            {selectedAddress.phone}
          </Text>
          <TouchableOpacity 
            style={styles.changeButton}
            onPress={onChangeAddress}
          >
            <Ionicons name="pencil" size={16} color={theme.primary} />
            <Text style={[styles.changeButtonText, { color: theme.primary }]}>
              Change Address
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.addressCard, { 
            backgroundColor: theme.cardBackground,
            borderColor: theme.primary,
            borderStyle: 'dashed',
          }]}
          onPress={onChangeAddress}
        >
          <View style={styles.noAddressContainer}>
            <Ionicons name="add-circle" size={32} color={theme.primary} />
            <Text style={[styles.noAddressText, { color: theme.text }]}>
              Add Delivery Address
            </Text>
          </View>
        </TouchableOpacity>
      )}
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
  addressCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  addressName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  addressText: {
    fontSize: 14,
    lineHeight: 20,
  },
  changeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 12,
  },
  changeButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  noAddressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    justifyContent: 'center',
    paddingVertical: 12,
  },
  noAddressText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DeliveryAddressSection;