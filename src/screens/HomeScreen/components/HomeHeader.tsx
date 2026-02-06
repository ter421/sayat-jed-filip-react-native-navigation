import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HomeHeaderProps {
  theme: any;
  isDarkMode: boolean;
  toggleTheme: () => void;
  cartItemsCount: number;
  onCartPress: () => void;
}

const HomeHeader: React.FC<HomeHeaderProps> = ({
  theme,
  isDarkMode,
  toggleTheme,
  cartItemsCount,
  onCartPress,
}) => {
  return (
    <View style={[styles.header, { backgroundColor: theme.background }]}>
      <View style={styles.headerLeft}>
        <Text style={[styles.greeting, { color: theme.secondaryText }]}>
          Welcome to
        </Text>
        <Text style={[styles.appName, { color: theme.text }]}>
          Guitar Shop
        </Text>
      </View>
      <View style={styles.headerActions}>
        <TouchableOpacity
          style={[styles.themeButton, { backgroundColor: theme.cardBackground }]}
          onPress={toggleTheme}
        >
          <Ionicons 
            name={isDarkMode ? 'sunny' : 'moon'} 
            size={22} 
            color={theme.text} 
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.headerCartButton, { backgroundColor: theme.cardBackground }]}
          onPress={onCartPress}
        >
          <Ionicons name="cart" size={22} color={theme.text} />
          {cartItemsCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartItemsCount}</Text>
            </View>
          )}
        </TouchableOpacity>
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
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 14,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCartButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF4757',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  cartBadgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});

export default HomeHeader;