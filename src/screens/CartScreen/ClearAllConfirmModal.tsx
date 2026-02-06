import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ClearAllConfirmModalProps {
  visible: boolean;
  itemCount: number;
  onConfirm: () => void;
  onCancel: () => void;
  theme: any;
}

const ClearAllConfirmModal: React.FC<ClearAllConfirmModalProps> = ({
  visible,
  itemCount,
  onConfirm,
  onCancel,
  theme,
}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.confirmOverlay}>
        <View style={[styles.confirmContent, { backgroundColor: theme.cardBackground }]}>
          <View style={[styles.confirmIconContainer, { backgroundColor: `${theme.danger}20` }]}>
            <Ionicons name="warning" size={40} color={theme.danger} />
          </View>
          <Text style={[styles.confirmTitle, { color: theme.text }]}>Clear Cart?</Text>
          <Text style={[styles.confirmMessage, { color: theme.secondaryText }]}>
            This will remove all {itemCount} item{itemCount !== 1 ? 's' : ''} from your cart. This action cannot be undone.
          </Text>
          <View style={styles.confirmActions}>
            <TouchableOpacity
              style={[
                styles.confirmButton,
                styles.cancelButton,
                { borderColor: theme.border },
              ]}
              onPress={onCancel}
            >
              <Text style={[styles.cancelText, { color: theme.text }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.confirmButton, { backgroundColor: theme.danger }]}
              onPress={onConfirm}
            >
              <Text style={styles.deleteText}>Clear All</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  confirmOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  confirmContent: {
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  confirmIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  confirmTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  confirmMessage: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  confirmActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  confirmButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    borderWidth: 2,
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
  },
  deleteText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ClearAllConfirmModal;