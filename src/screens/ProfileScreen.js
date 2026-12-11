
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import { User, Mail, Save } from 'lucide-react-native';

import { useAuth } from '../context/AuthContext';

import {
  buscarPerfil,
  atualizarPerfil,
} from '../services/authService';

export default function ProfileScreen() {
  const { usuario } = useAuth();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    async function carregarPerfil() {
      try {
        if (!usuario) {
          return;
        }

        const dados = await buscarPerfil(usuario.uid);

        setNome(
          dados?.nome || usuario.displayName || ''
        );

        setEmail(
          dados?.email || usuario.email || ''
        );
      } catch (error) {
        Alert.alert(
          'Erro',
          'Não foi possível carregar os dados do perfil.'
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarPerfil();
  }, [usuario]);

  async function salvarPerfil() {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Informe seu nome completo.');
      return;
    }

    try {
      setSalvando(true);

      await atualizarPerfil(usuario.uid, nome);

      Alert.alert(
        'Sucesso',
        'Seu perfil foi atualizado no Firebase.'
      );
    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível atualizar seu perfil.'
      );
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>
          Carregando perfil...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.avatar}>
        <User color="#FFFFFF" size={45} />
      </View>

      <Text style={styles.title}>Meu Perfil</Text>

      <Text style={styles.subtitle}>
        Gerencie suas informações pessoais.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Nome completo</Text>

        <View style={styles.inputContainer}>
          <User color="#64748B" size={20} />

          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Seu nome"
            editable={!salvando}
          />
        </View>

        <Text style={styles.label}>E-mail</Text>

        <View style={styles.inputContainer}>
          <Mail color="#64748B" size={20} />

          <TextInput
            style={styles.input}
            value={email}
            editable={false}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            salvando && styles.buttonDisabled,
          ]}
          onPress={salvarPerfil}
          disabled={salvando}
        >
          {salvando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Save color="#FFFFFF" size={19} />
              <Text style={styles.buttonText}>
                Salvar alterações
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flexGrow: 1,
    padding: 25,
    alignItems: 'center',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
  },
  avatar: {
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 18,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 7,
    marginBottom: 30,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 9,
    marginTop: 17,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 13,
  },
  input: {
    flex: 1,
    height: 52,
    marginLeft: 10,
    color: '#1E293B',
  },
  button: {
    flexDirection: 'row',
    height: 52,
    backgroundColor: '#2563EB',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    gap: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
