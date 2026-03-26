import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';

export default function Layout() {
  return (
    <CartProvider>
      <Stack 
        screenOptions={{ 
          headerTitle: "Atividade Hooks", 
          headerStyle: { backgroundColor: '#000' }, 
          headerTintColor: '#FFF' 
        }} 
      />
    </CartProvider>
  );
}