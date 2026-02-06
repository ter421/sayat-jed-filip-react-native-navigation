import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface FeaturesSectionProps {
  theme: any;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ theme }) => {
  return (
    <View style={styles.featuresSection}>
      <View style={styles.featureItem}>
        <Ionicons name="shield-checkmark" size={28} color={theme.primary} />
        <Text style={[styles.featureText, { color: theme.secondaryText }]}>
          Secure Payment
        </Text>
      </View>
      <View style={styles.featureItem}>
        <Ionicons name="refresh" size={28} color={theme.primary} />
        <Text style={[styles.featureText, { color: theme.secondaryText }]}>
          Easy Returns
        </Text>
      </View>
      <View style={styles.featureItem}>
        <Ionicons name="headset" size={28} color={theme.primary} />
        <Text style={[styles.featureText, { color: theme.secondaryText }]}>
          24/7 Support
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  featuresSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 12,
  },
  featureItem: {
    alignItems: 'center',
    gap: 6,
  },
  featureText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default FeaturesSection;