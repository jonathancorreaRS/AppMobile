
import React, { useMemo, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  ScrollView,
} from 'react-native';

import {
  Search,
  FileText,
  RefreshCw,
  Sparkles,
  BookOpen,
  Users,
  ArrowRight,
  X,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react-native';

import usePosts from '../hooks/usePosts';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function DashboardScreen({ navigation }) {
  const { posts, carregando, erro, recarregar } = usePosts();
  const { usuario } = useAuth();
  const { tema } = useTheme();

  const [pesquisa, setPesquisa] = useState('');
  const [autorSelecionado, setAutorSelecionado] = useState('Todos');

  const styles = criarEstilos(tema);

  function normalizarTexto(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  const nomeUsuario =
    usuario?.displayName?.trim()?.split(' ')[0] || 'Visitante';

  const autores = useMemo(() => {
    const ids = [...new Set(posts.map((post) => post.userId))];

    return [
      'Todos',
      ...ids.map((id) => `Autor ${id}`),
    ];
  }, [posts]);

  const autoresUnicos = useMemo(() => {
    return new Set(posts.map((post) => post.userId)).size;
  }, [posts]);

  // Pesquisa com prioridade para correspondências no título
  const postsFiltrados = useMemo(() => {
    const termo = normalizarTexto(pesquisa);

    const resultados = posts
      .map((post, indiceOriginal) => {
        const titulo = normalizarTexto(post.title);
        const conteudo = normalizarTexto(post.body);

        const correspondeTitulo =
          termo === '' || titulo.includes(termo);

        const correspondeConteudo =
          termo === '' || conteudo.includes(termo);

        const correspondeAutor =
          autorSelecionado === 'Todos' ||
          `Autor ${post.userId}` === autorSelecionado;

        return {
          post,
          indiceOriginal,
          correspondeTitulo,
          correspondeConteudo,
          correspondeAutor,
        };
      })
      .filter((resultado) => {
        const correspondePesquisa =
          resultado.correspondeTitulo ||
          resultado.correspondeConteudo;

        return correspondePesquisa && resultado.correspondeAutor;
      });

    resultados.sort((a, b) => {
      // Sem pesquisa, preserva a ordem original da API.
      if (!termo) {
        return a.indiceOriginal - b.indiceOriginal;
      }

      // Títulos correspondentes têm prioridade.
      if (a.correspondeTitulo && !b.correspondeTitulo) {
        return -1;
      }

      if (!a.correspondeTitulo && b.correspondeTitulo) {
        return 1;
      }

      // Mantém a ordem original entre resultados equivalentes.
      return a.indiceOriginal - b.indiceOriginal;
    });

    return resultados.map((resultado) => resultado.post);
  }, [posts, pesquisa, autorSelecionado]);

  const publicacaoDestaque = posts[0];

  function abrirDetalhes(post) {
    navigation.navigate('Details', { post });
  }

  function limparFiltros() {
    setPesquisa('');
    setAutorSelecionado('Todos');
  }

  function renderPublicacao({ item }) {
    return (
      <TouchableOpacity
        style={styles.postCard}
        onPress={() => abrirDetalhes(item)}
        activeOpacity={0.75}
      >
        <View style={styles.postIcon}>
          <FileText color={tema.primario} size={22} />
        </View>

        <View style={styles.postContent}>
          <View style={styles.postMetadata}>
            <Text style={styles.postCategory}>
              AUTOR {item.userId}
            </Text>

            <Text style={styles.postId}>
              #{String(item.id).padStart(2, '0')}
            </Text>
          </View>

          <Text style={styles.postTitle} numberOfLines={2}>
            {item.title}
          </Text>

          <Text style={styles.postDescription} numberOfLines={2}>
            {item.body}
          </Text>

          <View style={styles.postFooter}>
            <Text style={styles.readMore}>Ler publicação</Text>
            <ArrowRight color={tema.primario} size={16} />
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  if (carregando && posts.length === 0) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={tema.primario} />

        <Text style={styles.loadingText}>
          Preparando seu conteúdo...
        </Text>
      </View>
    );
  }

  if (erro && posts.length === 0) {
    return (
      <View style={styles.loading}>
        <View style={styles.errorIcon}>
          <RefreshCw color={tema.erro} size={30} />
        </View>

        <Text style={styles.errorTitle}>
          Não foi possível carregar
        </Text>

        <Text style={styles.error}>
          {erro}
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={recarregar}
        >
          <RefreshCw color="#FFFFFF" size={17} />

          <Text style={styles.retryText}>
            Tentar novamente
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={postsFiltrados}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderPublicacao}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={carregando}
            onRefresh={recarregar}
            tintColor={tema.primario}
            colors={[tema.primario]}
          />
        }
        ListHeaderComponent={
          <View style={styles.content}>
            {/* Cabeçalho */}
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.greeting}>
                  Olá, {nomeUsuario}!
                </Text>

                <Text style={styles.headerTitle}>
                  Explore conteúdos
                </Text>

                <Text style={styles.headerSubtitle}>
                  Descubra publicações e encontre algo interessante para ler.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.profileButton}
                onPress={() => navigation.navigate('Profile')}
              >
                <UserRound color={tema.primario} size={23} />
              </TouchableOpacity>
            </View>

            {/* Cartão de destaque */}
            {publicacaoDestaque && (
              <View style={styles.featureCard}>
                <View style={styles.featureTop}>
                  <View style={styles.featureBadge}>
                    <Sparkles color="#FFFFFF" size={14} />

                    <Text style={styles.featureBadgeText}>
                      DESTAQUE
                    </Text>
                  </View>

                  <BookOpen color="#FFFFFF" size={25} />
                </View>

                <Text style={styles.featureTitle}>
                  Uma leitura para começar
                </Text>

                <Text
                  style={styles.featureDescription}
                  numberOfLines={2}
                >
                  {publicacaoDestaque.title}
                </Text>

                <TouchableOpacity
                  style={styles.featureButton}
                  onPress={() => abrirDetalhes(publicacaoDestaque)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.featureButtonText}>
                    Explorar publicação
                  </Text>

                  <ArrowRight color="#1D4ED8" size={17} />
                </TouchableOpacity>

                <View style={styles.featureDecoration} />
              </View>
            )}

            {/* Estatísticas */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Visão geral
                </Text>

                <Text style={styles.sectionSubtitle}>
                  Seus conteúdos disponíveis
                </Text>
              </View>
            </View>

            <View style={styles.statsContainer}>
              <View style={styles.statCard}>
                <View style={styles.statIconBlue}>
                  <BookOpen color={tema.primario} size={20} />
                </View>

                <Text style={styles.statNumber}>
                  {posts.length}
                </Text>

                <Text style={styles.statLabel}>
                  Publicações
                </Text>
              </View>

              <View style={styles.statCard}>
                <View style={styles.statIconPurple}>
                  <Users color="#8B5CF6" size={20} />
                </View>

                <Text style={styles.statNumber}>
                  {autoresUnicos}
                </Text>

                <Text style={styles.statLabel}>
                  Autores
                </Text>
              </View>

              <View style={styles.statCard}>
                <View style={styles.statIconGreen}>
                  <FileText color="#16A34A" size={20} />
                </View>

                <Text style={styles.statNumber}>
                  {postsFiltrados.length}
                </Text>

                <Text style={styles.statLabel}>
                  Encontradas
                </Text>
              </View>
            </View>

            {/* Pesquisa */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Descobrir
                </Text>

                <Text style={styles.sectionSubtitle}>
                  Pesquise entre as publicações
                </Text>
              </View>

              <TouchableOpacity
                style={styles.refreshButton}
                onPress={recarregar}
                disabled={carregando}
              >
                {carregando ? (
                  <ActivityIndicator
                    size="small"
                    color={tema.primario}
                  />
                ) : (
                  <RefreshCw color={tema.primario} size={18} />
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
              <Search color={tema.textoSecundario} size={20} />

              <TextInput
                style={styles.searchInput}
                placeholder="Pesquisar por título ou conteúdo..."
                placeholderTextColor={tema.textoSecundario}
                value={pesquisa}
                onChangeText={setPesquisa}
                autoCapitalize="none"
                autoCorrect={false}
              />

              {pesquisa.length > 0 && (
                <TouchableOpacity
                  onPress={() => setPesquisa('')}
                >
                  <X color={tema.textoSecundario} size={19} />
                </TouchableOpacity>
              )}
            </View>

            {/* Filtros por autor */}
            <View style={styles.filterHeading}>
              <View style={styles.filterTitleContainer}>
                <SlidersHorizontal
                  color={tema.texto}
                  size={17}
                />

                <Text style={styles.filterTitle}>
                  Filtrar por autor
                </Text>
              </View>

              {autorSelecionado !== 'Todos' && (
                <TouchableOpacity onPress={limparFiltros}>
                  <Text style={styles.clearFilters}>
                    Limpar filtros
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterList}
              nestedScrollEnabled
            >
              {autores.map((autor) => {
                const selecionado = autorSelecionado === autor;

                return (
                  <TouchableOpacity
                    key={autor}
                    style={[
                      styles.filterChip,
                      selecionado && styles.filterChipActive,
                    ]}
                    onPress={() => setAutorSelecionado(autor)}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        selecionado && styles.filterChipTextActive,
                      ]}
                    >
                      {autor}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Lista */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Publicações
                </Text>

                <Text style={styles.sectionSubtitle}>
                  Conteúdos disponíveis na API
                </Text>
              </View>

              <View style={styles.resultBadge}>
                <Text style={styles.resultBadgeText}>
                  {postsFiltrados.length} resultados
                </Text>
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Search color={tema.textoSecundario} size={32} />

            <Text style={styles.emptyTitle}>
              Nenhuma publicação encontrada
            </Text>

            <Text style={styles.emptyDescription}>
              Experimente alterar a pesquisa ou remover os filtros.
            </Text>

            <TouchableOpacity
              style={styles.clearButton}
              onPress={limparFiltros}
            >
              <Text style={styles.clearButtonText}>
                Limpar pesquisa e filtros
              </Text>
            </TouchableOpacity>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Você chegou ao final das publicações.
            </Text>

            <View style={styles.footerBrand}>
              <Sparkles color={tema.primario} size={14} />

              <Text style={styles.footerBrandText}>
                AppMobile
              </Text>
            </View>
          </View>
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
    content: {
      width: '100%',
      maxWidth: 1100,
      alignSelf: 'center',
    },
    list: {
      paddingHorizontal: 22,
      paddingTop: 24,
      paddingBottom: 35,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 25,
      gap: 12,
    },
    headerText: {
      flex: 1,
    },
    greeting: {
      fontSize: 14,
      color: tema.primario,
      fontWeight: '700',
      marginBottom: 5,
    },
    headerTitle: {
      fontSize: 27,
      fontWeight: '800',
      color: tema.texto,
    },
    headerSubtitle: {
      fontSize: 13,
      color: tema.textoSecundario,
      marginTop: 7,
      lineHeight: 20,
      maxWidth: 450,
    },
    profileButton: {
      width: 48,
      height: 48,
      borderRadius: 16,
      backgroundColor: tema.primarioSuave,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: tema.borda,
    },
    featureCard: {
      backgroundColor: tema.primarioEscuro,
      borderRadius: 20,
      padding: 22,
      marginBottom: 28,
      overflow: 'hidden',
    },
    featureTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    featureBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: 'rgba(255,255,255,0.18)',
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: 20,
    },
    featureBadgeText: {
      fontSize: 10,
      color: '#FFFFFF',
      fontWeight: '800',
      letterSpacing: 0.6,
    },
    featureTitle: {
      color: '#FFFFFF',
      fontSize: 22,
      fontWeight: '800',
      marginTop: 23,
      maxWidth: 360,
    },
    featureDescription: {
      color: '#DBEAFE',
      fontSize: 14,
      marginTop: 9,
      lineHeight: 21,
      maxWidth: 440,
    },
    featureButton: {
      alignSelf: 'flex-start',
      backgroundColor: '#FFFFFF',
      borderRadius: 11,
      paddingHorizontal: 15,
      paddingVertical: 12,
      marginTop: 20,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      zIndex: 2,
    },
    featureButtonText: {
      color: '#1D4ED8',
      fontSize: 12,
      fontWeight: '800',
    },
    featureDecoration: {
      position: 'absolute',
      width: 190,
      height: 190,
      borderRadius: 100,
      backgroundColor: 'rgba(255,255,255,0.07)',
      right: -65,
      bottom: -100,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 15,
      marginTop: 5,
    },
    sectionTitle: {
      fontSize: 19,
      fontWeight: '800',
      color: tema.texto,
    },
    sectionSubtitle: {
      color: tema.textoSecundario,
      fontSize: 12,
      marginTop: 5,
    },
    statsContainer: {
      flexDirection: 'row',
      gap: 11,
      marginBottom: 29,
    },
    statCard: {
      flex: 1,
      minWidth: 0,
      backgroundColor: tema.superficie,
      borderRadius: 16,
      padding: 13,
      borderWidth: 1,
      borderColor: tema.borda,
    },
    statIconBlue: {
      width: 37,
      height: 37,
      borderRadius: 11,
      backgroundColor: tema.primarioSuave,
      alignItems: 'center',
      justifyContent: 'center',
    },
    statIconPurple: {
      width: 37,
      height: 37,
      borderRadius: 11,
      backgroundColor: tema.modo === 'claro' ? '#F3E8FF' : '#382653',
      alignItems: 'center',
      justifyContent: 'center',
    },
    statIconGreen: {
      width: 37,
      height: 37,
      borderRadius: 11,
      backgroundColor: tema.modo === 'claro' ? '#DCFCE7' : '#17402D',
      alignItems: 'center',
      justifyContent: 'center',
    },
    statNumber: {
      fontSize: 24,
      fontWeight: '800',
      color: tema.texto,
      marginTop: 13,
    },
    statLabel: {
      fontSize: 11,
      color: tema.textoSecundario,
      marginTop: 3,
    },
    refreshButton: {
      width: 39,
      height: 39,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: tema.borda,
      backgroundColor: tema.superficie,
      justifyContent: 'center',
      alignItems: 'center',
    },
    searchContainer: {
      height: 53,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      backgroundColor: tema.superficie,
      borderRadius: 13,
      paddingHorizontal: 15,
      borderWidth: 1,
      borderColor: tema.borda,
      marginBottom: 22,
    },
    searchInput: {
      flex: 1,
      height: '100%',
      color: tema.texto,
      fontSize: 13,
      outlineStyle: 'none',
    },
    filterHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    filterTitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    filterTitle: {
      color: tema.texto,
      fontSize: 13,
      fontWeight: '700',
    },
    clearFilters: {
      color: tema.primario,
      fontSize: 11,
      fontWeight: '700',
    },
    filterList: {
      gap: 9,
      paddingBottom: 23,
    },
    filterChip: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      borderRadius: 20,
      backgroundColor: tema.superficie,
      borderWidth: 1,
      borderColor: tema.borda,
    },
    filterChipActive: {
      backgroundColor: tema.primarioEscuro,
      borderColor: tema.primarioEscuro,
    },
    filterChipText: {
      color: tema.textoSecundario,
      fontSize: 12,
      fontWeight: '600',
    },
    filterChipTextActive: {
      color: '#FFFFFF',
    },
    resultBadge: {
      backgroundColor: tema.primarioSuave,
      borderRadius: 20,
      paddingHorizontal: 10,
      paddingVertical: 7,
    },
    resultBadgeText: {
      color: tema.primario,
      fontSize: 10,
      fontWeight: '800',
    },
    postCard: {
      width: '100%',
      maxWidth: 1100,
      alignSelf: 'center',
      flexDirection: 'row',
      backgroundColor: tema.superficie,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: tema.borda,
      gap: 13,
    },
    postIcon: {
      width: 43,
      height: 43,
      borderRadius: 12,
      backgroundColor: tema.primarioSuave,
      alignItems: 'center',
      justifyContent: 'center',
    },
    postContent: {
      flex: 1,
    },
    postMetadata: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    postCategory: {
      color: tema.primario,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 0.6,
    },
    postId: {
      color: tema.textoSecundario,
      fontSize: 10,
    },
    postTitle: {
      color: tema.texto,
      fontSize: 15,
      fontWeight: '800',
      lineHeight: 21,
      textTransform: 'capitalize',
    },
    postDescription: {
      color: tema.textoSecundario,
      fontSize: 12,
      lineHeight: 19,
      marginTop: 7,
    },
    postFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      marginTop: 12,
    },
    readMore: {
      color: tema.primario,
      fontSize: 11,
      fontWeight: '800',
    },
    emptyContainer: {
      alignItems: 'center',
      paddingHorizontal: 25,
      paddingVertical: 40,
    },
    emptyTitle: {
      color: tema.texto,
      fontSize: 16,
      fontWeight: '800',
      marginTop: 15,
      textAlign: 'center',
    },
    emptyDescription: {
      color: tema.textoSecundario,
      fontSize: 12,
      lineHeight: 19,
      textAlign: 'center',
      marginTop: 8,
    },
    clearButton: {
      backgroundColor: tema.primarioSuave,
      paddingHorizontal: 15,
      paddingVertical: 11,
      borderRadius: 10,
      marginTop: 18,
    },
    clearButtonText: {
      color: tema.primario,
      fontSize: 12,
      fontWeight: '700',
    },
    footer: {
      alignItems: 'center',
      paddingTop: 25,
      paddingBottom: 12,
    },
    footerText: {
      color: tema.textoSecundario,
      fontSize: 11,
    },
    footerBrand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 10,
    },
    footerBrandText: {
      color: tema.texto,
      fontSize: 11,
      fontWeight: '800',
    },
    loading: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: tema.fundo,
      padding: 25,
    },
    loadingText: {
      marginTop: 13,
      color: tema.textoSecundario,
      fontSize: 13,
    },
    errorIcon: {
      width: 65,
      height: 65,
      borderRadius: 20,
      backgroundColor: tema.superficie,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 18,
    },
    errorTitle: {
      color: tema.texto,
      fontSize: 18,
      fontWeight: '800',
      marginBottom: 8,
    },
    error: {
      color: tema.textoSecundario,
      marginBottom: 18,
      textAlign: 'center',
      fontSize: 13,
    },
    retryButton: {
      flexDirection: 'row',
      backgroundColor: tema.primarioEscuro,
      paddingHorizontal: 18,
      paddingVertical: 13,
      borderRadius: 11,
      alignItems: 'center',
      gap: 9,
    },
    retryText: {
      color: '#FFFFFF',
      fontWeight: '800',
      fontSize: 13,
    },
  });
}
