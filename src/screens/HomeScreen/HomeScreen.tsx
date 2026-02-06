import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { useCart } from '../../contexts/CartContext';
import { useTheme } from '../../contexts/ThemeContext';
import { products, brands } from '../../data/products';
import { Product } from '../../types';
import ProductDetailModal from '../../components/ProductDetailModal';
import FilterModal from '../../screens/HomeScreen/FilterModal';
import styles from '../..screens/../HomeScreen/HomeScreenStyles';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { addToCartWithQuantity, getCartItemsCount, error } = useCart();
  const { theme, isDarkMode, toggleTheme } = useTheme();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: 0, max: 5000 });
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [productModalVisible, setProductModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high' | 'brand'>('name');

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      // Search filter
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Brand filter
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);

      // Price filter
      const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max;

      return matchesSearch && matchesBrand && matchesPrice;
    });

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'brand':
        filtered.sort((a, b) => a.brand.localeCompare(b.brand));
        break;
      case 'name':
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [searchQuery, selectedBrands, priceRange, sortBy]);

  // Show error alert if cart operations fail
  React.useEffect(() => {
    if (error) {
      Alert.alert('Cart Error', error, [{ text: 'OK' }]);
    }
  }, [error]);

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
    setProductModalVisible(true);
  };

  const handleAddToCartFromModal = async (product: Product, quantity: number) => {
    // Use the batch add method
    return await addToCartWithQuantity(product, quantity);
  };

  const handleQuickAdd = (product: Product) => {
    // Open product detail modal for quantity selection
    handleProductPress(product);
  };

  const toggleBrandFilter = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setPriceRange({ min: 0, max: 5000 });
    setSearchQuery('');
    setSortBy('name');
  };

  const activeFiltersCount = 
    selectedBrands.length + 
    (priceRange.min > 0 || priceRange.max < 5000 ? 1 : 0);

  const renderProduct = ({ item }: { item: Product }) => {
    return (
      <TouchableOpacity 
        style={[styles.productCard, { 
          backgroundColor: theme.cardBackground,
          borderColor: theme.border,
          shadowColor: theme.shadow,
        }]}
        activeOpacity={0.9}
        onPress={() => handleProductPress(item)}
      >
        {item.image && (
          <Image 
            source={{ uri: item.image }} 
            style={styles.productImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.productDetails}>
          <View style={styles.brandTag}>
            <Text style={[styles.brandText, { color: theme.primary }]}>{item.brand}</Text>
          </View>
          <Text style={[styles.productName, { color: theme.text }]} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={[styles.productCategory, { color: theme.secondaryText }]}>
            {item.category}
          </Text>
          <View style={styles.priceRow}>
            <Text style={[styles.productPrice, { color: theme.primary }]}>
              ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
            <TouchableOpacity
              style={[
                styles.addButton, 
                { backgroundColor: theme.primary }
              ]}
              onPress={(e) => {
                e.stopPropagation();
                handleQuickAdd(item);
              }}
              activeOpacity={0.7}
            >
              <Ionicons name="add" size={16} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const EmptyResults = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="search-outline" size={80} color={theme.secondaryText} />
      <Text style={[styles.emptyText, { color: theme.text }]}>
        No guitars found
      </Text>
      <Text style={[styles.emptySubtext, { color: theme.secondaryText }]}>
        Try adjusting your filters
      </Text>
      <TouchableOpacity
        style={[styles.clearFiltersButton, { backgroundColor: theme.primary }]}
        onPress={clearFilters}
      >
        <Text style={styles.clearFiltersButtonText}>Clear All Filters</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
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
            onPress={() => navigation.navigate('Cart')}
          >
            <Ionicons name="cart" size={22} color={theme.text} />
            {getCartItemsCount() > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{getCartItemsCount()}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search and Filter */}
      <View style={styles.searchContainer}>
        <View style={[
          styles.searchInputContainer,
          { 
            backgroundColor: theme.inputBackground,
            borderColor: theme.border,
          }
        ]}>
          <Ionicons 
            name="search" 
            size={20} 
            color={theme.secondaryText} 
            style={styles.searchIcon}
          />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search guitars..."
            placeholderTextColor={theme.secondaryText}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={theme.secondaryText} />
            </TouchableOpacity>
          )}
        </View>
        
        <TouchableOpacity
          style={[
            styles.filterButton,
            { backgroundColor: theme.primary }
          ]}
          onPress={() => setFilterModalVisible(true)}
        >
          <Ionicons name="options" size={22} color="#000" />
          {activeFiltersCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Active Filters */}
      {(selectedBrands.length > 0 || priceRange.min > 0 || priceRange.max < 5000) && (
        <View style={styles.activeFiltersContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.activeFiltersScroll}
          >
            {selectedBrands.map((brand) => (
              <View
                key={brand}
                style={[styles.activeFilterChip, { backgroundColor: theme.primary }]}
              >
                <Text style={styles.activeFilterText}>{brand}</Text>
                <TouchableOpacity onPress={() => toggleBrandFilter(brand)}>
                  <Ionicons name="close" size={16} color="#000" />
                </TouchableOpacity>
              </View>
            ))}
            {(priceRange.min > 0 || priceRange.max < 5000) && (
              <View style={[styles.activeFilterChip, { backgroundColor: theme.primary }]}>
                <Text style={styles.activeFilterText}>
                  ${priceRange.min} - ${priceRange.max}
                </Text>
                <TouchableOpacity onPress={() => setPriceRange({ min: 0, max: 5000 })}>
                  <Ionicons name="close" size={16} color="#000" />
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>
        </View>
      )}

      {/* Results Count */}
      <View style={styles.resultsContainer}>
        <Text style={[styles.resultsText, { color: theme.secondaryText }]}>
          {filteredProducts.length} guitar{filteredProducts.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <EmptyResults />
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        sortBy={sortBy}
        selectedBrands={selectedBrands}
        priceRange={priceRange}
        brands={brands}
        onClose={() => setFilterModalVisible(false)}
        onSortChange={setSortBy}
        onBrandToggle={toggleBrandFilter}
        onPriceRangeChange={setPriceRange}
        onClearFilters={clearFilters}
        onApplyFilters={() => setFilterModalVisible(false)}
        theme={theme}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        visible={productModalVisible}
        product={selectedProduct}
        onClose={() => {
          setProductModalVisible(false);
          setSelectedProduct(null);
        }}
        onAddToCart={handleAddToCartFromModal}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;