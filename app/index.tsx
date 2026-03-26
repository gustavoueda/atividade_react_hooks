import { Link } from 'expo-router';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../context/CartContext';


export const produtos = [
  { id: '1', nome: 'Notebook', preco: 3000.00, icone: '💻', desc: 'Notebook com alta performance para profissionais exigentes.' },
  { id: '2', nome: 'Mouse ', preco: 100.00, icone: '🖱️', desc: 'Precisão para suas jogadas.' },
  { id: '3', nome: 'Teclado ', preco: 200.00, icone: '⌨️', desc: 'Teclado silencioso ótimo para trabalhos, estudos e jogos.' },
];

export default function Home() {
  const { cart, totalValue, removeFromCart } = useCart();

  const getQuantity = (id: string) => cart.filter(item => item.id === id).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.cartLabel}>CARRINHO</Text>
          <Text style={styles.totalValue}>R$ {totalValue.toFixed(2)}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{cart.length} itens</Text>
        </View>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => {
          const qtd = getQuantity(item.id);
          return (
            <View style={styles.cardWrapper}>
              <Link href={`/produto/${item.id}`} asChild>
                <TouchableOpacity style={styles.card}>
                  <View style={styles.iconBox}>
                    <Text style={{ fontSize: 24 }}>{item.icone}</Text>
                  </View>
                  <View style={styles.cardInfo}>
                    <Text style={styles.productName}>
                      {item.nome} {qtd > 0 && <Text style={styles.qtyText}>x{qtd}</Text>}
                    </Text>
                    <Text style={styles.productPrice}>R$ {item.preco.toFixed(2)}</Text>
                  </View>
                </TouchableOpacity>
              </Link>

              =
              {qtd > 0 && (
                <TouchableOpacity 
                  style={styles.removeButton} 
                  onPress={() => removeFromCart(item.id)}
                >
                  <Text style={styles.removeText}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { backgroundColor: '#0A0A0A', padding: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1A1A1A' },
  cartLabel: { color: '#666', fontSize: 12, fontWeight: 'bold' },
  totalValue: { color: '#FFF', fontSize: 28, fontWeight: 'bold' },
  badge: { backgroundColor: '#333', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  badgeText: { color: '#FFF', fontWeight: 'bold' },
  cardWrapper: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  card: { flex: 1, backgroundColor: '#121212', padding: 20, borderRadius: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#1A1A1A' },
  iconBox: { width: 50, height: 50, backgroundColor: '#1A1A1A', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  cardInfo: { flex: 1 },
  productName: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  qtyText: { color: '#2ECC71', fontSize: 16 },
  productPrice: { color: '#888', fontSize: 14 },
  removeButton: { marginLeft: 12, backgroundColor: '#1A1A1A', width: 45, height: 45, borderRadius: 22.5, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  removeText: { color: '#FF4D4D', fontWeight: 'bold', fontSize: 20 }
});