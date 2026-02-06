import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { useCart } from '../../contexts/CartContext';
import { useTheme } from '../../contexts/ThemeContext';
import { CartItem } from '../../types';
import SuccessOrderModal from '../../screens/CheckOutScreen/SuccessOrderModal';
import AddressListModal from '../../screens/CheckOutScreen/AddressListModal';
import AddressFormModal from '../../screens/CheckOutScreen/AddressFormModal';
import styles from '../..screens/../CheckOutScreen/CheckOutScreenStyles';

type CheckoutScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Checkout'>;

interface Props {
  navigation: CheckoutScreenNavigationProp;
}

interface Address {
  id: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault?: boolean;
}

interface PaymentMethod {
  type: 'credit' | 'debit' | 'paypal' | 'cash';
  label: string;
  icon: string;
}

const CheckoutScreen: React.FC<Props> = ({ navigation }) => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { theme, isDarkMode } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showAddressFormModal, setShowAddressFormModal] = useState(false);
  const [showAddressListModal, setShowAddressListModal] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  
  // Saved addresses state (in real app, load from AsyncStorage)
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([
    {
      id: '1',
      fullName: 'Juan Dela Cruz',
      street: 'Sesame Street',
      city: 'CityNaSiya',
      state: 'Bukidnon',
      zipCode: '5000',
      phone: '09123456789',
      isDefault: true,
    },
    {
      id: '2',
      fullName: 'John Lowell Magsalang',
      street: 'Happy Street',
      city: 'New York',
      state: 'Cubao',
      zipCode: '3000',
      phone: '09257050055',
      isDefault: false,
    },
  ]);
  
  // Currently selected address
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(
    savedAddresses.find(addr => addr.isDefault) || savedAddresses[0] || null
  );
  
  // Form state for adding/editing address
  const [addressForm, setAddressForm] = useState<Omit<Address, 'id'>>({
    fullName: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    isDefault: false,
  });

  // Payment method state
  const [selectedPayment, setSelectedPayment] = useState<'credit' | 'debit' | 'paypal' | 'cash'>('credit');

  const paymentMethods: PaymentMethod[] = [
    { type: 'credit', label: 'Credit Card', icon: 'card' },
    { type: 'debit', label: 'Debit Card', icon: 'card-outline' },
    { type: 'paypal', label: 'PayPal', icon: 'logo-paypal' },
    { type: 'cash', label: 'Cash on Delivery', icon: 'cash' },
  ];

  const subtotal = getCartTotal();
  const shipping = 0; // Free shipping
  const tax = 0; // No tax
  const total = subtotal + shipping + tax;

  const isFormComplete = () => {
    return addressForm.fullName && addressForm.street && addressForm.city && 
           addressForm.state && addressForm.zipCode && addressForm.phone;
  };

  const handleOpenAddressForm = (addressId?: string) => {
    if (addressId) {
      const addressToEdit = savedAddresses.find(addr => addr.id === addressId);
      if (addressToEdit) {
        setEditingAddressId(addressId);
        setAddressForm({
          fullName: addressToEdit.fullName,
          street: addressToEdit.street,
          city: addressToEdit.city,
          state: addressToEdit.state,
          zipCode: addressToEdit.zipCode,
          phone: addressToEdit.phone,
          isDefault: addressToEdit.isDefault,
        });
      }
    } else {
      setEditingAddressId(null);
      setAddressForm({
        fullName: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        phone: '',
        isDefault: savedAddresses.length === 0, // Auto-set as default if no addresses
      });
    }
    setShowAddressListModal(false);
    setShowAddressFormModal(true);
  };

  const handleSaveAddress = () => {
    if (!isFormComplete()) return;

    if (editingAddressId) {
      // Update existing address
      setSavedAddresses(prev => prev.map(addr => {
        if (addr.id === editingAddressId) {
          return { ...addressForm, id: editingAddressId };
        }
        // If setting new default, unset others
        if (addressForm.isDefault && addr.isDefault) {
          return { ...addr, isDefault: false };
        }
        return addr;
      }));
      
      // Update selected address if editing the current one
      if (selectedAddress?.id === editingAddressId) {
        setSelectedAddress({ ...addressForm, id: editingAddressId });
      }
    } else {
      // Add new address
      const newAddress: Address = {
        ...addressForm,
        id: Date.now().toString(),
      };
      
      setSavedAddresses(prev => {
        const updated = addressForm.isDefault
          ? prev.map(addr => ({ ...addr, isDefault: false }))
          : prev;
        return [...updated, newAddress];
      });
      
      // Auto-select if first address or set as default
      if (savedAddresses.length === 0 || addressForm.isDefault) {
        setSelectedAddress(newAddress);
      }
    }

    setShowAddressFormModal(false);
    setEditingAddressId(null);
  };

  const handleDeleteAddress = (addressId: string) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setSavedAddresses(prev => prev.filter(addr => addr.id !== addressId));
            if (selectedAddress?.id === addressId) {
              const remaining = savedAddresses.filter(addr => addr.id !== addressId);
              setSelectedAddress(remaining[0] || null);
            }
          },
        },
      ]
    );
  };

  const handleSelectAddress = (address: Address) => {
    setSelectedAddress(address);
    setShowAddressListModal(false);
  };

  const handleCheckoutPress = async () => {
    if (!selectedAddress) {
      Alert.alert('No Address', 'Please select a delivery address to continue.');
      return;
    }

    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccessModal(true);
      
      setTimeout(() => {
        setShowSuccessModal(false);
        clearCart();
        navigation.navigate('Home');
      }, 3000);
    }, 2000);
  };

  const renderCheckoutItem = ({ item, index }: { item: CartItem; index: number }) => (
    <View style={[styles.checkoutItemCard, { 
      backgroundColor: theme.cardBackground,
      borderColor: theme.border,
    }]}>
      <View style={[styles.itemNumber, { backgroundColor: theme.primary }]}>
        <Text style={styles.itemNumberText}>{index + 1}</Text>
      </View>
      {item.image && (
        <Image 
          source={{ uri: item.image }} 
          style={styles.itemImage}
          resizeMode="cover"
        />
      )}
      <View style={styles.itemDetails}>
        <Text style={[styles.itemBrand, { color: theme.primary }]}>{item.brand}</Text>
        <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.itemMeta}>
          <View style={styles.metaRow}>
            <Ionicons name="pricetag" size={14} color={theme.secondaryText} />
            <Text style={[styles.itemQuantity, { color: theme.secondaryText }]}>
              Qty: {item.quantity}
            </Text>
          </View>
          <Text style={[styles.itemUnitPrice, { color: theme.secondaryText }]}>
            ${item.price.toFixed(2)} each
          </Text>
        </View>
      </View>
      <View style={styles.priceDetails}>
        <Text style={[styles.itemTotal, { color: theme.primary }]}>
          ${(item.price * item.quantity).toFixed(2)}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      <View style={[styles.header, { 
        backgroundColor: theme.secondaryBackground,
        borderBottomColor: theme.border,
      }]}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView 
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Delivery Address Section */}
        <View style={[styles.section, { backgroundColor: theme.secondaryBackground }]}>
          <View style={styles.sectionHeader}>
            <Ionicons name="location" size={20} color={theme.primary} />
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Delivery Address
            </Text>
          </View>
          
          {selectedAddress ? (
            <View style={[styles.addressCard, { 
              backgroundColor: theme.cardBackground,
              borderColor: theme.border,
            }]}>
              <Text style={[styles.addressName, { color: theme.text }]}>
                {selectedAddress.fullName}
              </Text>
              <Text style={[styles.addressText, { color: theme.secondaryText }]}>
                {selectedAddress.street}
              </Text>
              <Text style={[styles.addressText, { color: theme.secondaryText }]}>
                {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode}
              </Text>
              <Text style={[styles.addressText, { color: theme.secondaryText }]}>
                {selectedAddress.phone}
              </Text>
              <TouchableOpacity 
                style={styles.changeButton}
                onPress={() => setShowAddressListModal(true)}
              >
                <Ionicons name="create-outline" size={16} color={theme.primary} />
                <Text style={[styles.changeButtonText, { color: theme.primary }]}>
                  Change Address
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[styles.addressCard, { 
                backgroundColor: theme.cardBackground,
                borderColor: theme.primary,
                borderStyle: 'dashed',
              }]}
              onPress={() => setShowAddressListModal(true)}
            >
              <Ionicons name="add-circle" size={24} color={theme.primary} />
              <Text style={[styles.changeButtonText, { color: theme.primary }]}>
                Add Delivery Address
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Payment Method Section */}
        <View style={[styles.section, { backgroundColor: theme.secondaryBackground }]}>
          <View style={styles.sectionHeader}>
            <Ionicons name="card" size={20} color={theme.primary} />
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Payment Method
            </Text>
          </View>
          
          <View style={styles.paymentOptions}>
            {paymentMethods.map((method) => (
              <TouchableOpacity
                key={method.type}
                style={[
                  styles.paymentOption,
                  {
                    backgroundColor: selectedPayment === method.type 
                      ? `${theme.primary}10` 
                      : theme.cardBackground,
                    borderColor: selectedPayment === method.type 
                      ? theme.primary 
                      : theme.border,
                  },
                ]}
                onPress={() => setSelectedPayment(method.type)}
              >
                <View style={styles.paymentOptionLeft}>
                  <Ionicons 
                    name={method.icon as any} 
                    size={24} 
                    color={selectedPayment === method.type ? theme.primary : theme.text} 
                  />
                  <Text style={[
                    styles.paymentLabel, 
                    { color: selectedPayment === method.type ? theme.primary : theme.text }
                  ]}>
                    {method.label}
                  </Text>
                </View>
                {selectedPayment === method.type && (
                  <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Order Items */}
        <View style={styles.itemsSection}>
          <View style={styles.itemsSectionHeader}>
            <View style={styles.sectionHeader}>
              <Ionicons name="list" size={20} color={theme.primary} />
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Order Items
              </Text>
            </View>
            <Text style={[styles.itemsCount, { color: theme.secondaryText }]}>
              {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
            </Text>
          </View>
          
          <FlatList
            data={cartItems}
            renderItem={renderCheckoutItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Order Summary */}
        <View style={[styles.summarySection, { 
          backgroundColor: theme.cardBackground,
          borderColor: theme.border,
        }]}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.secondaryText }]}>
              Subtotal
            </Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              ${subtotal.toFixed(2)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.secondaryText }]}>
              Shipping
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={[styles.summaryValue, { color: theme.success }]}>
                FREE
              </Text>
              <View style={[styles.freeTag, { backgroundColor: theme.success }]}>
                <Text style={styles.freeTagText}>SAVE ${shipping.toFixed(2)}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.secondaryText }]}>
              Tax
            </Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              ${tax.toFixed(2)}
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, { color: theme.text }]}>
              Total
            </Text>
            <Text style={[styles.totalAmount, { color: theme.primary }]}>
              ${total.toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Info Section */}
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

        {/* Features */}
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
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { 
        backgroundColor: theme.secondaryBackground,
        borderTopColor: theme.border,
      }]}>
        <View style={styles.footerTotal}>
          <Text style={[styles.footerTotalLabel, { color: theme.secondaryText }]}>
            Total Amount
          </Text>
          <Text style={[styles.footerTotalAmount, { color: theme.primary }]}>
            ${total.toFixed(2)}
          </Text>
        </View>
        
        <TouchableOpacity
          style={[
            styles.checkoutButton,
            { 
              backgroundColor: isProcessing ? theme.inputBackground : theme.primary,
            },
          ]}
          onPress={handleCheckoutPress}
          disabled={isProcessing || !selectedAddress}
        >
          {isProcessing ? (
            <ActivityIndicator color="#000" />
          ) : (
            <>
              <Ionicons name="checkmark-circle" size={20} color="#FFF" />
              <Text style={styles.checkoutText}>Place Order</Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.securePayment}>
          <Ionicons name="lock-closed" size={14} color={theme.secondaryText} />
          <Text style={[styles.secureText, { color: theme.secondaryText }]}>
            Secure Payment Gateway
          </Text>
        </View>
      </View>

      {/* Modals */}
      <SuccessOrderModal
        visible={showSuccessModal}
        total={total}
        theme={theme}
      />

      <AddressListModal
        visible={showAddressListModal}
        addresses={savedAddresses}
        selectedAddress={selectedAddress}
        onClose={() => setShowAddressListModal(false)}
        onSelectAddress={handleSelectAddress}
        onAddNew={() => handleOpenAddressForm()}
        onEdit={handleOpenAddressForm}
        onDelete={handleDeleteAddress}
        theme={theme}
      />

      <AddressFormModal
        visible={showAddressFormModal}
        isEditing={editingAddressId !== null}
        addressForm={addressForm}
        onClose={() => {
          setShowAddressFormModal(false);
          setEditingAddressId(null);
        }}
        onSave={handleSaveAddress}
        onFormChange={(field, value) => 
          setAddressForm(prev => ({ ...prev, [field]: value }))
        }
        isFormComplete={isFormComplete()}
        theme={theme}
      />
    </SafeAreaView>
  );
};

export default CheckoutScreen;