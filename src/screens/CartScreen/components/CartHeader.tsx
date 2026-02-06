import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CartHeaderProps {
  theme: any;
  isDarkMode: boolean;
  toggleTheme: () => void;
  itemsCount: number;
  onBackPress: () => void;
  onClearAllPress: () => void;
}

const CartHeader: React.FC<CartHeaderProps> = ({
  theme,
  isDarkMode,
  toggleTheme,
  itemsCount,
  onBackPress,
  onClearAllPress,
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
      <View style={styles.headerCenter}>
        <Text style={[styles.title, { color: theme.text }]}>Your Cart</Text>
        <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
          {itemsCount} item{itemsCount !== 1 ? 's' : ''}
        </Text>
      </View>
      <View style={styles.headerRight}>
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
        {itemsCount > 0 ? (
          <TouchableOpacity 
            onPress={onClearAllPress}
            style={styles.clearAllButton}
          >
            <Ionicons name="trash-outline" size={24} color={theme.danger} />
          </TouchableOpacity>
        ) : (
          <View style={styles.clearAllButton} />
        )}
      </View>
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
  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: 80,
    justifyContent: 'flex-end',
  },
  themeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearAllButton: {
    padding: 4,
    width: 32,
    alignItems: 'flex-end',
  },
});

export default CartHeader;