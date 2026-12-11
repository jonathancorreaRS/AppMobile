
import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';

import {
  Bookmark,
  FileText,
  Trash2,
  ArrowRight,
  Heart,
  RefreshCw,
} from 'lucide-react-native';

import { useFocusEffect } from '@react-navigation/native';

import { listarFavoritos, removerFavorito } from '../services/authService';
import { useTheme } from '../context/ThemeContext';

export default function FavoritesScreen({ navigation }) {
  const { tema } = useTheme();

  const [favoritos, setFavoritos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState(null);

  const styles = criarEstilos(tema);

  const carregarFavoritos = useCallback(async (atualizar = false) => {
    try {
      if (atualizar) {
        setAtualizando(true);
      } else {
        setCarregando(true);
      }

      setErro(null);

      const dados = await listarFavoritos();

      setFavoritos(dados);
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
      setErro('Não foi possível carregar seus favoritos.');
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarFavoritos();
    }, [carregarFavoritos])
  );

  async function confirmarRemocao(post) {
    try {
      await removerFavorito(post.id);

      setFavoritos((anteriores) =>
        anteriores.filter((item) => item.id !== post.id)
      );
    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível remover esta publicação dos favoritos.'
      );
    }
  }

  function abrirDetalhes(post) {
    navigation.navigate('Details', { post });
  }

  function renderFavorito({ item }) {
    return (
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.cardMain}
          onPress={() => abrirDetalhes(item)}
          activeOpacity={0.75}
        >
          <View style={styles.iconContainer}>
            <FileText color={tema.primario} size={22} />
          </View>

          <View style={styles.cardContent}>
            <View style={styles.metadata}>
              <Text style={styles.category}>
                AUTOR {item.userId}
              </Text>

              <Text style={styles.postId}>
                #{item.id}
              </Text>
            </View>

            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title}
            </Text>

            <Text style={styles.cardDescription} numberOfLines={2}>
              {item.body}
            </Text>

            <View style={styles.readMore}>
              <Text style={styles.readMoreText}>
                Ver publicação
              </Text>

              <ArrowRight color={tema.primario} size={15} />
            </View>
          </View>
        </TouchableOpacity>

        <View style={styles.cardActions}>
          <View style={styles.savedBadge}>
            <Bookmark color={tema.primario} size={15} />
            <Text style={styles.savedText}>Salvo</Text>
          </View>

          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => confirmarRemocao(item)}
          >
            <Trash2 color={tema.erro} size={18} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={tema.primario} />

        <Text style={styles.loadingText}>
          Carregando seus favoritos...
        </Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.emptyContainer}>
        <RefreshCw color={tema.erro} size={35} />

        <Text style={styles.emptyTitle}>
          Não foi possível carregar
        </Text>

        <Text style={styles.emptyDescription}>
          {erro}
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => carregarFavoritos()}
        >
          <Text style={styles.retryButtonText}>
            Tentar novamente
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderFavorito}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={() => carregarFavoritos(true)}
            tintColor={tema.primario}
            colors={[tema.primario]}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.headerIcon}>
              <Heart color={tema.primario} size={25} />
            </View>

            <Text style={styles.title}>
              Meus favoritos
            </Text>

            <Text style={styles.subtitle}>
              Suas publicações favoritas ficam guardadas aqui.
            </Text>

            <View style={styles.counterContainer}>
              <Bookmark color={tema.primario} size={18} />

              <Text style={styles.counter}>
                {favoritos.length} publicações salvas
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <Bookmark color={tema.primario} size={34} />
            </View>

            <Text style={styles.emptyTitle}>
              Você ainda não tem favoritos
            </Text>

            <Text style={styles.emptyDescription}>
              Explore as publicações e salve aquelas que deseja encontrar facilmente depois.
            </Text>

            <TouchableOpacity
              style={styles.exploreButton}
              onPress={() => navigation.navigate('Dashboard')}
            >
              <Text style={styles.exploreButtonText}>
                Explorar publicações
              </Text>

              <ArrowRight color="#FFFFFF" size={17} />
            </TouchableOpacity>
          </View>
        }
        ListFooterComponent={
          favoritos.length > 0 ? (
            <Text style={styles.footer}>
              Suas publicações estão sincronizadas com sua conta.
            </Text>
          ) : null
        }
      />
    </View>
  );
}

function criarEstilos(tema) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: tema.fundo,
    },
    list: {
      padding: 22,
      paddingBottom: 35,
    },
    header: {
      marginBottom: 25,
    },
    headerIcon: {
      width: 52,
      height: 52,
      borderRadius: 16,
      backgroundColor: tema.primarioSuave,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 17,
    },
    title: {
      color: tema.texto,
      fontSize: 25,
      fontWeight: '800',
    },
    subtitle: {
      color: tema.textoSecundario,
      fontSize: 13,
      lineHeight: 20,
      marginTop: 7,
    },
    counterContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
      backgroundColor: tema.primarioSuave,
      alignSelf: 'flex-start',
      paddingHorizontal: 13,
      paddingVertical: 10,
      borderRadius: 12,
      marginTop: 18,
    },
    counter: {
      color: tema.primario,
      fontSize: 12,
      fontWeight: '800',
    },
    card: {
      backgroundColor: tema.superficie,
      borderWidth: 1,
      borderColor: tema.borda,
      borderRadius: 16,
      padding: 15,
      marginBottom: 13,
    },
    cardMain: {
      flexDirection: 'row',
      gap: 12,
    },
    iconContainer: {
      width: 42,
      height: 42,
      borderRadius: 12,
      backgroundColor: tema.primarioSuave,
      justifyContent: 'center',
      alignItems: 'center',
    },
    cardContent: {
      flex: 1,
    },
    metadata: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    category: {
      color: tema.primario,
      fontSize: 10,
      fontWeight: '800',
    },
    postId: {
      color: tema.textoSecundario,
      fontSize: 10,
    },
    cardTitle: {
      color: tema.texto,
      fontSize: 15,
      fontWeight: '800',
      lineHeight: 21,
      textTransform: 'capitalize',
    },
    cardDescription: {
      color: tema.textoSecundario,
      fontSize: 12,
      lineHeight: 19,
      marginTop: 7,
    },
    readMore: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      marginTop: 11,
    },
    readMoreText: {
      color: tema.primario,
      fontSize: 11,
      fontWeight: '800',
    },
    cardActions: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderTopWidth: 1,
      borderTopColor: tema.borda,
      marginTop: 14,
      paddingTop: 11,
    },
    savedBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    savedText: {
      color: tema.primario,
      fontSize: 11,
      fontWeight: '700',
    },
    removeButton: {
      width: 36,
      height: 36,
      borderRadius: 10,
      backgroundColor: tema.modo === 'claro' ? '#FEE2E2' : '#45252B',
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyContainer: {
      flex: 1,
      minHeight: 280,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 25,
      backgroundColor: tema.fundo,
    },
    emptyIcon: {
      width: 75,
      height: 75,
      borderRadius: 22,
      backgroundColor: tema.primarioSuave,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 18,
    },
    emptyTitle: {
      color: tema.texto,
      fontSize: 17,
      fontWeight: '800',
      textAlign: 'center',
    },
    emptyDescription: {
      color: tema.textoSecundario,
      fontSize: 13,
      lineHeight: 21,
      textAlign: 'center',
      marginTop: 9,
      maxWidth: 340,
    },
    exploreButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      backgroundColor: tema.primarioEscuro,
      paddingHorizontal: 17,
      paddingVertical: 13,
      borderRadius: 12,
      marginTop: 22,
    },
    exploreButtonText: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: '800',
    },
    retryButton: {
      backgroundColor: tema.primarioEscuro,
      paddingHorizontal: 18,
      paddingVertical: 12,
      borderRadius: 11,
      marginTop: 18,
    },
    retryButtonText: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: '800',
    },
    loading: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: tema.fundo,
    },
    loadingText: {
      color: tema.textoSecundario,
      fontSize: 13,
      marginTop: 13,
    },
    footer: {
      color: tema.textoSecundario,
      fontSize: 11,
      textAlign: 'center',
      marginTop: 15,
    },
  });
}
