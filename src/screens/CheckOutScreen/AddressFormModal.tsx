import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault?: boolean;
}

interface AddressFormModalProps {
  visible: boolean;
  isEditing: boolean;
  addressForm: Address;
  onClose: () => void;
  onSave: () => void;
  onFormChange: (field: keyof Address, value: string | boolean) => void;
  isFormComplete: boolean;
  theme: any;
}

const AddressFormModal: React.FC<AddressFormModalProps> = ({
  visible,
  isEditing,
  addressForm,
  onClose,
  onSave,
  onFormChange,
  isFormComplete,
  theme,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalOverlay}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={[styles.addressModalContent, { backgroundColor: theme.secondaryBackground }]}>
          <View style={[styles.addressModalHeader, { borderBottomColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              {isEditing ? 'Edit Address' : 'Add New Address'}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color={theme.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.addressModalBody} showsVerticalScrollIndicator={false}>
            <Text style={[styles.inputLabel, { color: theme.text }]}>Full Name *</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.inputBackground,
                  color: theme.text,
                  borderColor: theme.border,
                },
              ]}
              value={addressForm.fullName}
              onChangeText={(text) => onFormChange('fullName', text)}
              placeholder="Enter full name"
              placeholderTextColor={theme.secondaryText}
            />

            <Text style={[styles.inputLabel, { color: theme.text }]}>Street Address *</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.inputBackground,
                  color: theme.text,
                  borderColor: theme.border,
                },
              ]}
              value={addressForm.street}
              onChangeText={(text) => onFormChange('street', text)}
              placeholder="Enter street address"
              placeholderTextColor={theme.secondaryText}
            />

            <View style={styles.inputRow}>
              <View style={styles.inputHalf}>
                <Text style={[styles.inputLabel, { color: theme.text }]}>City *</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.inputBackground,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  value={addressForm.city}
                  onChangeText={(text) => onFormChange('city', text)}
                  placeholder="City"
                  placeholderTextColor={theme.secondaryText}
                />
              </View>
              <View style={styles.inputHalf}>
                <Text style={[styles.inputLabel, { color: theme.text }]}>State *</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.inputBackground,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  value={addressForm.state}
                  onChangeText={(text) => onFormChange('state', text)}
                  placeholder="State"
                  placeholderTextColor={theme.secondaryText}
                />
              </View>
            </View>

            <View style={styles.inputRow}>
              <View style={styles.inputHalf}>
                <Text style={[styles.inputLabel, { color: theme.text }]}>Zip Code *</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.inputBackground,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  value={addressForm.zipCode}
                  onChangeText={(text) => onFormChange('zipCode', text)}
                  placeholder="12345"
                  placeholderTextColor={theme.secondaryText}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.inputHalf}>
                <Text style={[styles.inputLabel, { color: theme.text }]}>Phone *</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.inputBackground,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  value={addressForm.phone}
                  onChangeText={(text) => onFormChange('phone', text)}
                  placeholder="09123456789"
                  placeholderTextColor={theme.secondaryText}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <TouchableOpacity
              style={styles.defaultToggle}
              onPress={() => onFormChange('isDefault', !addressForm.isDefault)}
            >
              <View style={styles.defaultToggleLeft}>
                <Ionicons
                  name={addressForm.isDefault ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={addressForm.isDefault ? theme.primary : theme.secondaryText}
                />
                <Text style={[styles.defaultToggleText, { color: theme.text }]}>
                  Set as default address
                </Text>
              </View>
            </TouchableOpacity>
          </ScrollView>

          <View style={[styles.addressModalFooter, { borderTopColor: theme.border }]}>
            <TouchableOpacity
              style={[
                styles.saveAddressButton,
                {
                  backgroundColor: isFormComplete ? theme.primary : theme.inputBackground,
                },
              ]}
              onPress={onSave}
              disabled={!isFormComplete}
            >
              <Text
                style={[
                  styles.saveAddressButtonText,
                  { color: isFormComplete ? '#000' : theme.secondaryText },
                ]}
              >
                {isEditing ? 'Update Address' : 'Save Address'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  addressModalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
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
  addressModalBody: {
    padding: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  inputHalf: {
    flex: 1,
  },
  defaultToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    marginTop: 8,
  },
  defaultToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  defaultToggleText: {
    fontSize: 15,
    fontWeight: '500',
  },
  addressModalFooter: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
  },
  saveAddressButton: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveAddressButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
  },
});

export default AddressFormModal;