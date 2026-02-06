import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { useCart } from '../../contexts/CartContext';
import { useTheme } from '../../contexts/ThemeContext';
import SuccessOrderModal from './SuccessOrderModal';
import AddressListModal from './AddressListModal';
import AddressFormModal from './AddressFormModal';
import CheckoutHeader from './components/CheckOutHeader';
import DeliveryAddressSection from './components/DeliveryAddressSection';
import PaymentMethodSection from './components/PaymentMethodSection';
import OrderItemsList from './components/OrderItemList';
import OrderSummarySection from './components/OrderSummarySection';
import InfoSection from './components/InfoSection';
import FeaturesSection from './components/FeaturesSection';
import CheckoutFooter from './components/CheckOutFooter';
import styles from './CheckOutScreenStyles';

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
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showAddressFormModal, setShowAddressFormModal] = useState(false);
  const [showAddressListModal, setShowAddressListModal] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  
  // Saved addresses state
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
  const shipping = 0;
  const tax = 0;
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
        isDefault: savedAddresses.length === 0,
      });
    }
    setShowAddressListModal(false);
    setShowAddressFormModal(true);
  };

  const handleSaveAddress = () => {
    if (!isFormComplete()) return;

    if (editingAddressId) {
      setSavedAddresses(prev => prev.map(addr => {
        if (addr.id === editingAddressId) {
          return { ...addressForm, id: editingAddressId };
        }
        if (addressForm.isDefault && addr.isDefault) {
          return { ...addr, isDefault: false };
        }
        return addr;
      }));
      
      if (selectedAddress?.id === editingAddressId) {
        setSelectedAddress({ ...addressForm, id: editingAddressId });
      }
    } else {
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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      <CheckoutHeader
        theme={theme}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <DeliveryAddressSection
          theme={theme}
          selectedAddress={selectedAddress}
          onChangeAddress={() => setShowAddressListModal(true)}
        />

        <PaymentMethodSection
          theme={theme}
          paymentMethods={paymentMethods}
          selectedPayment={selectedPayment}
          onSelectPayment={setSelectedPayment}
        />

        <OrderItemsList
          theme={theme}
          cartItems={cartItems}
        />

        <OrderSummarySection
          theme={theme}
          subtotal={subtotal}
          shipping={shipping}
          tax={tax}
          total={total}
        />

        <InfoSection theme={theme} />

        <FeaturesSection theme={theme} />
      </ScrollView>

      <CheckoutFooter
        theme={theme}
        total={total}
        isProcessing={isProcessing}
        disabled={!selectedAddress}
        onPlaceOrder={handleCheckoutPress}
      />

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