import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Link } from 'expo-router';
import api from '../lib/api';

const queryClient = new QueryClient();

function HomeScreen() {
  const { data, isLoading } = useQuery({
    queryKey: ['home'],
    queryFn: () => api.get('/movies/home/').then((r) => r.data),
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loading}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>STREAMVAULT</Text>
      <Text style={styles.sectionTitle}>Trending</Text>
      <FlatList
        horizontal
        data={data?.trending || []}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <Link href={`/movie/${item.slug}`} asChild>
            <TouchableOpacity style={styles.card}>
              {item.poster_url ? (
                <Image source={{ uri: item.poster_url }} style={styles.poster} />
              ) : (
                <View style={[styles.poster, styles.placeholder]}>
                  <Text style={styles.placeholderText}>{item.title}</Text>
                </View>
              )}
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HomeScreen />
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#141414', paddingTop: 60, paddingHorizontal: 16 },
  center: { flex: 1, backgroundColor: '#141414', justifyContent: 'center', alignItems: 'center' },
  logo: { color: '#E50914', fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '600', marginBottom: 12 },
  card: { marginRight: 12 },
  poster: { width: 120, height: 180, borderRadius: 4 },
  placeholder: { backgroundColor: '#333', justifyContent: 'center', alignItems: 'center' },
  placeholderText: { color: '#888', fontSize: 10, textAlign: 'center', padding: 4 },
  loading: { color: '#E50914', fontSize: 16 },
});
