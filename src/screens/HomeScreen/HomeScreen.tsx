import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { useCart } from '../../contexts/CartContext';
import { useTheme } from '../../contexts/ThemeContext';
import { products, brands } from '../../data/products';
import { Product } from '../../types';
import ProductDetailModal from '../../components/ProductDetailModal';
import FilterModal from './FilterModal';
import HomeHeader from './components/HomeHeader';
import SearchBar from './components/SearchBar';
import ActiveFilters from './components/ActiveFilters';
import ProductCard from './components/ProductCard';
import EmptyResults from './components/EmptyResults';
import styles from './HomeScreenStyles';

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
    return await addToCartWithQuantity(product, quantity);
  };

  const handleQuickAdd = (product: Product) => {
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

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      theme={theme}
      onPress={handleProductPress}
      onQuickAdd={handleQuickAdd}
    />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <HomeHeader
        theme={theme}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        cartItemsCount={getCartItemsCount()}
        onCartPress={() => navigation.navigate('Cart')}
      />

      {/* Search and Filter */}
      <SearchBar
        theme={theme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onFilterPress={() => setFilterModalVisible(true)}
        activeFiltersCount={activeFiltersCount}
      />

      {/* Active Filters */}
      <ActiveFilters
        theme={theme}
        selectedBrands={selectedBrands}
        priceRange={priceRange}
        onBrandRemove={toggleBrandFilter}
        onPriceRangeRemove={() => setPriceRange({ min: 0, max: 5000 })}
      />

      {/* Results Count */}
      <View style={styles.resultsContainer}>
        <Text style={[styles.resultsText, { color: theme.secondaryText }]}>
          {filteredProducts.length} guitar{filteredProducts.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <EmptyResults theme={theme} onClearFilters={clearFilters} />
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