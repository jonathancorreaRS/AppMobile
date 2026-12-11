
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from 'react-native';

import { Search, FileText, RefreshCw } from 'lucide-react-native';
import usePosts from '../hooks/usePosts';

export default function DashboardScreen({ navigation }) {
  const { posts, carregando, erro, recarregar } = usePosts();
  const [pesquisa, setPesquisa] = useState('');

  function normalizarTexto(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  const termoPesquisa = normalizarTexto(pesquisa);

  const postsFiltrados = posts.filter((post) => {
    const titulo = normalizarTexto(post.title);
    return titulo.includes(termoPesquisa);
  });

  function abrirDetalhes(post) {
    navigation.navigate('Details', { post });
  }

  if (carregando && posts.length === 0) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>
          Carregando publicações...
        </Text>
      </View>
    );
  }

  if (erro && posts.length === 0) {
    return (
      <View style={styles.loading}>
        <Text style={styles.error}>{erro}</Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={recarregar}
        >
          <RefreshCw color="#FFFFFF" size={18} />
          <Text style={styles.retryText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Olá!</Text>
        <Text style={styles.title}>Publicações</Text>
        <Text style={styles.subtitle}>
          Confira as últimas publicações disponíveis.
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Search color="#64748B" size={20} />

        <TextInput
          style={styles.searchInput}
          placeholder="Pesquisar publicações..."
          placeholderTextColor="#94A3B8"
          value={pesquisa}
          onChangeText={setPesquisa}
          autoCapitalize="none"
          autoCorrect={false}
        />

        {pesquisa.length > 0 && (
          <TouchableOpacity onPress={() => setPesquisa('')}>
            <Text style={styles.clearSearch}>Limpar</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Lista de publicações
        </Text>

        <Text style={styles.counter}>
          {postsFiltrados.length} resultados
        </Text>
      </View>

      <FlatList
        data={postsFiltrados}
        keyExtractor={(item) => String(item.id)}
        refreshControl={
          <RefreshControl
            refreshing={carregando}
            onRefresh={recarregar}
            colors={['#2563EB']}
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => abrirDetalhes(item)}
          >
            <View style={styles.cardIcon}>
              <FileText color="#2563EB" size={22} />
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {item.title}
              </Text>

              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.body}
              </Text>

              <Text style={styles.cardId}>
                Publicação #{item.id}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Nenhuma publicação encontrada.
          </Text>
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  header: {
    marginBottom: 22,
  },
  greeting: {
    fontSize: 15,
    color: '#64748B',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 7,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    height: 50,
    marginLeft: 10,
    color: '#1E293B',
  },
  clearSearch: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: '600',
    padding: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  counter: {
    fontSize: 12,
    color: '#64748B',
  },
  list: {
    paddingBottom: 25,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
    textTransform: 'capitalize',
  },
  cardDescription: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 7,
    lineHeight: 19,
  },
  cardId: {
    fontSize: 11,
    color: '#2563EB',
    marginTop: 9,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 25,
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
  },
  error: {
    color: '#DC2626',
    marginBottom: 15,
    textAlign: 'center',
  },
  retryButton: {
    flexDirection: 'row',
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    gap: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 30,
  },
});
