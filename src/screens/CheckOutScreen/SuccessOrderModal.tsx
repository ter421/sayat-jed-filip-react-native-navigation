import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SuccessOrderModalProps {
  visible: boolean;
  total: number;
  theme: any;
}

const SuccessOrderModal: React.FC<SuccessOrderModalProps> = ({
  visible,
  total,
  theme,
}) => {
  const successScaleAnim = useRef(new Animated.Value(0)).current;
  const successOpacityAnim = useRef(new Animated.Value(0)).current;
  const checkmarkScaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(successOpacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(successScaleAnim, {
          toValue: 1,
          delay: 100,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]).start();

      setTimeout(() => {
        Animated.spring(checkmarkScaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 5,
          useNativeDriver: true,
        }).start();
      }, 300);
    } else {
      successScaleAnim.setValue(0);
      successOpacityAnim.setValue(0);
      checkmarkScaleAnim.setValue(0);
    }
  }, [visible, successScaleAnim, successOpacityAnim, checkmarkScaleAnim]);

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
          <Animated.View
            style={[
              styles.successIconContainer,
              {
                backgroundColor: theme.success,
                transform: [{ scale: checkmarkScaleAnim }],
              },
            ]}
          >
            <Ionicons name="checkmark" size={50} color="#FFF" />
          </Animated.View>
          <Text style={[styles.successTitle, { color: theme.text }]}>
            Order Placed! 🎉
          </Text>
          <Text style={[styles.successMessage, { color: theme.secondaryText }]}>
            Your order has been successfully placed and is being processed.
          </Text>
          <View style={[styles.successTotal, { backgroundColor: theme.inputBackground }]}>
            <Text style={[styles.successTotalLabel, { color: theme.secondaryText }]}>
              Order Total
            </Text>
            <Text style={[styles.successTotalAmount, { color: theme.primary }]}>
              ${total.toFixed(2)}
            </Text>
          </View>
          <View style={styles.successFooter}>
            <Ionicons name="mail-outline" size={16} color={theme.secondaryText} />
            <Text style={[styles.successFooterText, { color: theme.secondaryText }]}>
              Confirmation sent to your email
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
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  successContent: {
    padding: 30,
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
  successIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  successMessage: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  successTotal: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  successTotalLabel: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 4,
  },
  successTotalAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  successFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  successFooterText: {
    fontSize: 13,
  },
});

export default SuccessOrderModal;