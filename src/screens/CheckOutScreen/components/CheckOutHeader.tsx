import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CheckoutHeaderProps {
  theme: any;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onBackPress: () => void;
}

const CheckoutHeader: React.FC<CheckoutHeaderProps> = ({
  theme,
  isDarkMode,
  toggleTheme,
  onBackPress,
}) => {
  return (
    <View style={[styles.header, { 
      backgroundColor: theme.secondaryBackground,
      borderBottomColor: theme.border,
    }]}>
      <TouchableOpacity 
        onPress={onBackPress}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color={theme.text} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: theme.text }]}>Checkout</Text>
      <TouchableOpacity
        style={[styles.themeButton, { backgroundColor: theme.cardBackground }]}
        onPress={toggleTheme}
      >
        <Ionicons 
          name={isDarkMode ? 'sunny' : 'moon'} 
          size={20} 
          color={theme.text} 
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 4,
    width: 40,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  themeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CheckoutHeader;