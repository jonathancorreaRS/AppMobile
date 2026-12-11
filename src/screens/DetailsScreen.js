
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {
  FileText,
  UserRound,
  Hash,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Bookmark,
  Check,
} from 'lucide-react-native';

import { useTheme } from '../context/ThemeContext';

import {
  salvarFavorito,
  removerFavorito,
  verificarFavorito,
} from '../services/authService';

export default function DetailsScreen({ route, navigation }) {
  const { tema } = useTheme();

  const post = route?.params?.post;
  const styles = criarEstilos(tema);

  const [favoritado, setFavoritado] = useState(false);
  const [verificandoFavorito, setVerificandoFavorito] = useState(true);
  const [salvandoFavorito, setSalvandoFavorito] = useState(false);
  const [mensagemFavorito, setMensagemFavorito] = useState('');

  useEffect(() => {
    let ativo = true;

    async function carregarFavorito() {
      if (!post?.id) {
        setVerificandoFavorito(false);
        return;
      }

      try {
        setVerificandoFavorito(true);

        const resultado = await verificarFavorito(post.id);

        if (ativo) {
          setFavoritado(resultado);
        }
      } catch (error) {
        console.error('Erro ao verificar favorito:', error);

        if (ativo) {
          setMensagemFavorito(
            'Não foi possível verificar o status do favorito.'
          );
        }
      } finally {
        if (ativo) {
          setVerificandoFavorito(false);
        }
      }
    }

    carregarFavorito();

    return () => {
      ativo = false;
    };
  }, [post?.id]);

  async function alternarFavorito() {
    if (!post || salvandoFavorito || verificandoFavorito) {
      return;
    }

    try {
      setSalvandoFavorito(true);
      setMensagemFavorito('');

      if (favoritado) {
        await removerFavorito(post.id);

        setFavoritado(false);
        setMensagemFavorito('Publicação removida dos favoritos.');
      } else {
        await salvarFavorito(post);

        setFavoritado(true);
        setMensagemFavorito('Publicação adicionada aos favoritos!');
      }
    } catch (error) {
      console.error('Erro ao atualizar favorito:', error);

      setMensagemFavorito(
        'Não foi possível atualizar seus favoritos. Tente novamente.'
      );
    } finally {
      setSalvandoFavorito(false);
    }
  }

  if (!post) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIcon}>
          <FileText color={tema.primario} size={34} />
        </View>

        <Text style={styles.emptyTitle}>
          Nenhuma publicação selecionada
        </Text>

        <Text style={styles.emptyDescription}>
          Volte ao início e escolha uma publicação para visualizar seu conteúdo.
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft color="#FFFFFF" size={18} />
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backIcon}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft color={tema.texto} size={21} />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Leitura</Text>
          <Text style={styles.headerSubtitle}>
            Detalhes da publicação
          </Text>
        </View>

        <View style={styles.headerBadge}>
          <BookOpen color={tema.primario} size={20} />
        </View>
      </View>

      <View style={styles.articleCard}>
        <View style={styles.articleHeader}>
          <View style={styles.articleIcon}>
            <FileText color={tema.primario} size={25} />
          </View>

          <View style={styles.categoryBadge}>
            <Sparkles color={tema.primario} size={13} />

            <Text style={styles.categoryText}>
              PUBLICAÇÃO
            </Text>
          </View>
        </View>

        <Text style={styles.articleNumber}>
          PUBLICAÇÃO Nº {String(post.id).padStart(2, '0')}
        </Text>

        <Text style={styles.articleTitle}>
          {post.title}
        </Text>

        <View style={styles.authorContainer}>
          <View style={styles.authorAvatar}>
            <UserRound color={tema.primario} size={18} />
          </View>

          <View>
            <Text style={styles.authorLabel}>
              PUBLICADO POR
            </Text>

            <Text style={styles.authorName}>
              Autor {post.userId}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.favoriteButton,
            favoritado && styles.favoriteButtonActive,
            (salvandoFavorito || verificandoFavorito) &&
              styles.favoriteButtonDisabled,
          ]}
          onPress={alternarFavorito}
          disabled={salvandoFavorito || verificandoFavorito}
          activeOpacity={0.8}
        >
          {favoritado ? (
            <Check color="#FFFFFF" size={19} />
          ) : (
            <Bookmark color="#FFFFFF" size={19} />
          )}

          <Text style={styles.favoriteButtonText}>
            {verificandoFavorito
              ? 'Verificando...'
              : salvandoFavorito
                ? 'Aguarde...'
                : favoritado
                  ? 'Remover dos favoritos'
                  : 'Adicionar aos favoritos'}
          </Text>
        </TouchableOpacity>

        {mensagemFavorito !== '' && (
          <Text style={styles.favoriteMessage}>
            {mensagemFavorito}
          </Text>
        )}

        <View style={styles.divider} />

        <View style={styles.readingHeader}>
          <BookOpen color={tema.primario} size={20} />

          <Text style={styles.readingTitle}>
            Conteúdo completo
          </Text>
        </View>

        <Text style={styles.articleBody}>
          {post.body}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.informationTitle}>
          Informações da publicação
        </Text>

        <View style={styles.informationGrid}>
          <View style={styles.informationItem}>
            <View style={styles.informationIcon}>
              <Hash color={tema.primario} size={18} />
            </View>

            <View style={styles.informationTextContainer}>
              <Text style={styles.informationLabel}>
                Identificador
              </Text>

              <Text style={styles.informationValue}>
                #{post.id}
              </Text>
            </View>
          </View>

          <View style={styles.informationItem}>
            <View style={styles.informationIcon}>
              <UserRound color={tema.primario} size={18} />
            </View>

            <View style={styles.informationTextContainer}>
              <Text style={styles.informationLabel}>
                Autor
              </Text>

              <Text style={styles.informationValue}>
                Usuário {post.userId}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Sparkles color={tema.primario} size={16} />

        <Text style={styles.footerText}>
          AppMobile · Continue explorando novos conteúdos.
        </Text>
      </View>
    </ScrollView>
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
      maxWidth: 1000,
      alignSelf: 'center',
      padding: 22,
      paddingBottom: 40,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 25,
      gap: 13,
    },
    backIcon: {
      width: 45,
      height: 45,
      borderRadius: 14,
      backgroundColor: tema.superficie,
      borderWidth: 1,
      borderColor: tema.borda,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerTitleContainer: {
      flex: 1,
    },
    headerTitle: {
      fontSize: 21,
      fontWeight: '800',
      color: tema.texto,
    },
    headerSubtitle: {
      fontSize: 12,
      color: tema.textoSecundario,
      marginTop: 3,
    },
    headerBadge: {
      width: 45,
      height: 45,
      borderRadius: 14,
      backgroundColor: tema.primarioSuave,
      alignItems: 'center',
      justifyContent: 'center',
    },
    articleCard: {
      backgroundColor: tema.superficie,
      borderRadius: 20,
      padding: 25,
      borderWidth: 1,
      borderColor: tema.borda,
    },
    articleHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 27,
    },
    articleIcon: {
      width: 55,
      height: 55,
      borderRadius: 16,
      backgroundColor: tema.primarioSuave,
      justifyContent: 'center',
      alignItems: 'center',
    },
    categoryBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: tema.primarioSuave,
      paddingHorizontal: 11,
      paddingVertical: 8,
      borderRadius: 20,
    },
    categoryText: {
      color: tema.primario,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 0.6,
    },
    articleNumber: {
      color: tema.primario,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.8,
      marginBottom: 12,
    },
    articleTitle: {
      color: tema.texto,
      fontSize: 26,
      fontWeight: '800',
      lineHeight: 35,
      textTransform: 'capitalize',
    },
    authorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginTop: 25,
    },
    authorAvatar: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: tema.primarioSuave,
      justifyContent: 'center',
      alignItems: 'center',
    },
    authorLabel: {
      color: tema.textoSecundario,
      fontSize: 9,
      fontWeight: '800',
      letterSpacing: 0.7,
    },
    authorName: {
      color: tema.texto,
      fontSize: 13,
      fontWeight: '700',
      marginTop: 4,
    },
    favoriteButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      backgroundColor: tema.primario,
      paddingVertical: 14,
      paddingHorizontal: 18,
      borderRadius: 12,
      marginTop: 22,
    },
    favoriteButtonActive: {
      backgroundColor: '#16A34A',
    },
    favoriteButtonDisabled: {
      opacity: 0.6,
    },
    favoriteButtonText: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '800',
    },
    favoriteMessage: {
      color: tema.textoSecundario,
      fontSize: 12,
      textAlign: 'center',
      marginTop: 10,
    },
    divider: {
      height: 1,
      backgroundColor: tema.borda,
      marginVertical: 25,
    },
    readingHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginBottom: 16,
    },
    readingTitle: {
      color: tema.texto,
      fontSize: 17,
      fontWeight: '800',
    },
    articleBody: {
      color: tema.textoSecundario,
      fontSize: 16,
      lineHeight: 29,
      textAlign: 'left',
    },
    informationTitle: {
      color: tema.texto,
      fontSize: 15,
      fontWeight: '800',
      marginBottom: 17,
    },
    informationGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 13,
    },
    informationItem: {
      flex: 1,
      minWidth: 180,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      backgroundColor: tema.fundo,
      borderRadius: 13,
      padding: 13,
      borderWidth: 1,
      borderColor: tema.borda,
    },
    informationIcon: {
      width: 36,
      height: 36,
      borderRadius: 11,
      backgroundColor: tema.primarioSuave,
      justifyContent: 'center',
      alignItems: 'center',
    },
    informationTextContainer: {
      flex: 1,
    },
    informationLabel: {
      color: tema.textoSecundario,
      fontSize: 10,
    },
    informationValue: {
      color: tema.texto,
      fontSize: 13,
      fontWeight: '800',
      marginTop: 3,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginTop: 24,
    },
    footerText: {
      color: tema.textoSecundario,
      fontSize: 11,
      textAlign: 'center',
    },
    emptyContainer: {
      flex: 1,
      backgroundColor: tema.fundo,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 30,
    },
    emptyIcon: {
      width: 70,
      height: 70,
      borderRadius: 20,
      backgroundColor: tema.primarioSuave,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyTitle: {
      color: tema.texto,
      fontSize: 18,
      fontWeight: '800',
      textAlign: 'center',
      marginTop: 20,
    },
    emptyDescription: {
      color: tema.textoSecundario,
      fontSize: 13,
      lineHeight: 21,
      textAlign: 'center',
      marginTop: 9,
      maxWidth: 330,
    },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
      backgroundColor: tema.primarioEscuro,
      paddingHorizontal: 20,
      paddingVertical: 13,
      borderRadius: 12,
      marginTop: 22,
    },
    backButtonText: {
      color: '#FFFFFF',
      fontWeight: '800',
      fontSize: 13,
    },
  });
}
