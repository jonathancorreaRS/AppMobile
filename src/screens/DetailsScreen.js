
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { FileText, User, Hash } from 'lucide-react-native';

export default function DetailsScreen({ route }) {
  const post = route?.params?.post;

  if (!post) {
    return (
      <View style={styles.emptyContainer}>
        <FileText color="#2563EB" size={40} />
        <Text style={styles.sectionTitle}>
          Nenhuma publicação selecionada.
        </Text>
        <Text style={styles.body}>
          Volte ao início e selecione uma publicação para visualizar os detalhes.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <FileText color="#2563EB" size={30} />
        </View>

        <Text style={styles.label}>PUBLICAÇÃO</Text>

        <Text style={styles.title}>{post.title}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Conteúdo completo</Text>

        <Text style={styles.body}>{post.body}</Text>

        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Hash color="#2563EB" size={19} />
            <Text style={styles.infoText}>ID: {post.id}</Text>
          </View>

          <View style={styles.infoItem}>
            <User color="#2563EB" size={19} />
            <Text style={styles.infoText}>
              Usuário: {post.userId}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 25,
  },
  iconContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#EFF6FF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 10,
    textTransform: 'capitalize',
    lineHeight: 31,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 22,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 15,
    marginBottom: 12,
    textAlign: 'center',
  },
  body: {
    fontSize: 15,
    color: '#64748B',
    lineHeight: 25,
    textAlign: 'center',
  },
  infoContainer: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    gap: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoText: {
    color: '#475569',
    fontSize: 14,
  },
});
