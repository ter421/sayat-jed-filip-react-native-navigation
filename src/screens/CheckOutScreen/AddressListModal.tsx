import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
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

interface AddressListModalProps {
  visible: boolean;
  addresses: Address[];
  selectedAddress: Address | null;
  onClose: () => void;
  onSelectAddress: (address: Address) => void;
  onAddNew: () => void;
  onEdit: (addressId: string) => void;
  onDelete: (addressId: string) => void;
  theme: any;
}

const AddressListModal: React.FC<AddressListModalProps> = ({
  visible,
  addresses,
  selectedAddress,
  onClose,
  onSelectAddress,
  onAddNew,
  onEdit,
  onDelete,
  theme,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={[styles.addressListModalContent, { backgroundColor: theme.secondaryBackground }]}>
          <View style={[styles.addressModalHeader, { borderBottomColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              Delivery Addresses
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color={theme.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.addressListBody} showsVerticalScrollIndicator={false}>
            {addresses.map((address) => (
              <TouchableOpacity
                key={address.id}
                style={[
                  styles.addressListItem,
                  {
                    backgroundColor: selectedAddress?.id === address.id
                      ? `${theme.primary}10`
                      : theme.cardBackground,
                    borderColor: selectedAddress?.id === address.id
                      ? theme.primary
                      : theme.border,
                  },
                ]}
                onPress={() => onSelectAddress(address)}
              >
                <View style={styles.addressListItemContent}>
                  <View style={styles.addressListHeader}>
                    <Text style={[styles.addressListName, { color: theme.text }]}>
                      {address.fullName}
                    </Text>
                    {address.isDefault && (
                      <View style={[styles.defaultBadge, { backgroundColor: theme.primary }]}>
                        <Text style={styles.defaultBadgeText}>DEFAULT</Text>
                      </View>
                    )}
                  </View>
                  <Text style={[styles.addressListText, { color: theme.secondaryText }]}>
                    {address.street}
                  </Text>
                  <Text style={[styles.addressListText, { color: theme.secondaryText }]}>
                    {address.city}, {address.state} {address.zipCode}
                  </Text>
                  <Text style={[styles.addressListText, { color: theme.secondaryText }]}>
                    {address.phone}
                  </Text>
                  <View style={styles.addressListActions}>
                    <TouchableOpacity
                      style={styles.addressActionButton}
                      onPress={() => onEdit(address.id)}
                    >
                      <Ionicons name="pencil" size={16} color={theme.primary} />
                      <Text style={[styles.addressActionText, { color: theme.primary }]}>
                        Edit
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.addressActionButton}
                      onPress={() => onDelete(address.id)}
                    >
                      <Ionicons name="trash-outline" size={16} color={theme.danger} />
                      <Text style={[styles.addressActionText, { color: theme.danger }]}>
                        Delete
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                {selectedAddress?.id === address.id && (
                  <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
                )}
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={[
                styles.addNewAddressButton,
                { borderColor: theme.primary },
              ]}
              onPress={onAddNew}
            >
              <Ionicons name="add-circle" size={24} color={theme.primary} />
              <Text style={[styles.addNewAddressText, { color: theme.primary }]}>
                Add New Address
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  addressListModalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  addressModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  addressListBody: {
    padding: 16,
  },
  addressListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 12,
  },
  addressListItemContent: {
    flex: 1,
  },
  addressListHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  addressListName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  defaultBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  defaultBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  addressListText: {
    fontSize: 13,
    lineHeight: 18,
  },
  addressListActions: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 12,
  },
  addressActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addressActionText: {
    fontSize: 13,
    fontWeight: '600',
  },
  addNewAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  addNewAddressText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddressListModal;