import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../context/CartContext';
import { produtos } from '../index';

export default function DetalhesProduto() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const produto = produtos.find((p) => p.id === id);

  if (!produto) return null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>

        <View style={styles.mainIconContainer}>
          <Text style={styles.mainIcon}>{produto.icone}</Text>
        </View>
        
        <Text style={styles.title}>{produto.nome}</Text>
        <Text style={styles.price}>R$ {produto.preco.toFixed(2)}</Text>
        
        <View style={styles.descBox}>
          <Text style={styles.descTitle}>Sobre este item</Text>
          <Text style={styles.description}>{produto.desc}</Text>
        </View>

        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => {
            addToCart(produto);
            router.replace('/'); 
          }}
        >
          <Text style={styles.buttonText}>ADICIONAR AO CARRINHO</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  scrollContent: { alignItems: 'center', padding: 25, paddingBottom: 50 },
  backButton: { alignSelf: 'flex-start', marginBottom: 20, padding: 10 },
  backText: { color: '#666', fontSize: 16 },
  mainIconContainer: { 
    width: 160, 
    height: 160, 
    backgroundColor: '#121212', 
    borderRadius: 80, 
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#333',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  mainIcon: { fontSize: 80 },
  title: { color: '#FFF', fontSize: 34, fontWeight: 'bold', textAlign: 'center' },
  price: { color: '#2ECC71', fontSize: 28, fontWeight: 'bold', marginVertical: 10 },
  descBox: { 
    backgroundColor: '#121212', 
    padding: 25, 
    borderRadius: 20, 
    width: '100%', 
    marginVertical: 30,
    borderWidth: 1,
    borderColor: '#222'
  },
  descTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 12, opacity: 0.5, textTransform: 'uppercase' },
  description: { color: '#AAA', fontSize: 17, lineHeight: 26, textAlign: 'left' },
  addButton: { backgroundColor: '#FFF', padding: 22, borderRadius: 20, width: '100%' },
  buttonText: { color: '#000', fontWeight: 'bold', textAlign: 'center', fontSize: 16, letterSpacing: 1 }
});