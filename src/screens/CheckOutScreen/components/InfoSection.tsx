import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface InfoSectionProps {
  theme: any;
}

const InfoSection: React.FC<InfoSectionProps> = ({ theme }) => {
  return (
    <View style={[styles.infoSection, { 
      backgroundColor: `${theme.primary}10`,
      borderColor: theme.primary,
    }]}>
      <Ionicons name="information-circle" size={24} color={theme.primary} />
      <View style={styles.infoTextContainer}>
        <Text style={[styles.infoText, { color: theme.text }]}>
          Your order will be processed within 1-2 business days. 
          You'll receive a confirmation email shortly.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  infoSection: {
    flexDirection: 'row',
    padding: 16,
    margin: 16,
    marginTop: 8,
    borderRadius: 12,
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 18,
  },
});

export default InfoSection;