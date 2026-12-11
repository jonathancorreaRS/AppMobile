
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Moon,
  Sun,
  ArrowRight,
  Sparkles,
} from 'lucide-react-native';

import { realizarLogin } from '../services/authService';
import { useTheme } from '../context/ThemeContext';

export default function LoginScreen({ navigation }) {
  const { tema, modo, alternarTema } = useTheme();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const styles = criarEstilos(tema);

  async function entrar() {
    if (!email.trim() || !senha) {
      Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
      return;
    }

    try {
      setCarregando(true);

      await realizarLogin(email, senha);

    } catch (error) {
      let mensagem = 'Não foi possível realizar o login.';

      switch (error.code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
          mensagem = 'E-mail ou senha incorretos.';
          break;

        case 'auth/invalid-email':
          mensagem = 'O endereço de e-mail é inválido.';
          break;

        case 'auth/user-disabled':
          mensagem = 'Esta conta foi desativada.';
          break;

        case 'auth/network-request-failed':
          mensagem = 'Verifique sua conexão com a internet.';
          break;
      }

      Alert.alert('Erro no login', mensagem);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <View style={styles.brandMini}>
            <View style={styles.brandIconMini}>
              <Sparkles color="#FFFFFF" size={18} />
            </View>

            <Text style={styles.brandName}>AppMobile</Text>
          </View>

          <TouchableOpacity
            style={styles.themeButton}
            onPress={alternarTema}
            accessibilityLabel="Alternar tema"
          >
            {modo === 'claro' ? (
              <Moon color={tema.texto} size={20} />
            ) : (
              <Sun color={tema.texto} size={20} />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Sparkles color="#FFFFFF" size={38} />
            </View>
          </View>

          <Text style={styles.welcome}>Bem-vindo ao AppMobile</Text>

          <Text style={styles.description}>
            Entre na sua conta e continue explorando
            conteúdos e publicações.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Entrar na conta</Text>

          <Text style={styles.formSubtitle}>
            Informe seus dados de acesso.
          </Text>

          <Text style={styles.label}>E-mail</Text>

          <View style={styles.inputContainer}>
            <Mail color={tema.textoSecundario} size={20} />

            <TextInput
              style={styles.input}
              placeholder="seuemail@exemplo.com"
              placeholderTextColor={tema.textoSecundario}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!carregando}
            />
          </View>

          <Text style={styles.label}>Senha</Text>

          <View style={styles.inputContainer}>
            <Lock color={tema.textoSecundario} size={20} />

            <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              placeholderTextColor={tema.textoSecundario}
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
              autoCapitalize="none"
              editable={!carregando}
            />

            <TouchableOpacity
              onPress={() => setMostrarSenha(!mostrarSenha)}
              disabled={carregando}
            >
              {mostrarSenha ? (
                <EyeOff color={tema.textoSecundario} size={20} />
              ) : (
                <Eye color={tema.textoSecundario} size={20} />
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[
              styles.button,
              carregando && styles.buttonDisabled,
            ]}
            onPress={entrar}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.buttonText}>Entrar</Text>
                <ArrowRight color="#FFFFFF" size={20} />
              </>
            )}
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              Ainda não possui uma conta?
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('Register')}
              disabled={carregando}
            >
              <Text style={styles.registerLink}>
                Criar conta
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.footer}>
          AppMobile · Sua experiência começa aqui.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function criarEstilos(tema) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: tema.fundo,
    },
    scroll: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: 24,
      paddingVertical: 22,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 35,
    },
    brandMini: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    brandIconMini: {
      width: 35,
      height: 35,
      borderRadius: 11,
      backgroundColor: tema.primarioEscuro,
      justifyContent: 'center',
      alignItems: 'center',
    },
    brandName: {
      fontSize: 17,
      fontWeight: 'bold',
      color: tema.texto,
    },
    themeButton: {
      width: 43,
      height: 43,
      borderRadius: 14,
      backgroundColor: tema.superficie,
      borderWidth: 1,
      borderColor: tema.borda,
      justifyContent: 'center',
      alignItems: 'center',
    },
    hero: {
      alignItems: 'center',
      marginBottom: 30,
    },
    logoContainer: {
      marginBottom: 22,
    },
    logoCircle: {
      width: 82,
      height: 82,
      borderRadius: 27,
      backgroundColor: tema.primarioEscuro,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: tema.sombra,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 12,
      elevation: 7,
    },
    welcome: {
      fontSize: 27,
      fontWeight: '800',
      color: tema.texto,
      textAlign: 'center',
    },
    description: {
      fontSize: 14,
      color: tema.textoSecundario,
      textAlign: 'center',
      lineHeight: 22,
      marginTop: 10,
      maxWidth: 310,
    },
    formCard: {
      width: '100%',
      maxWidth: 460,
      alignSelf: 'center',
      backgroundColor: tema.superficie,
      borderRadius: 22,
      padding: 23,
      borderWidth: 1,
      borderColor: tema.borda,
      shadowColor: tema.sombra,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: tema.modo === 'claro' ? 0.06 : 0,
      shadowRadius: 15,
      elevation: 3,
    },
    formTitle: {
      fontSize: 21,
      fontWeight: '800',
      color: tema.texto,
    },
    formSubtitle: {
      fontSize: 13,
      color: tema.textoSecundario,
      marginTop: 6,
      marginBottom: 15,
    },
    label: {
      fontSize: 13,
      fontWeight: '700',
      color: tema.texto,
      marginTop: 17,
      marginBottom: 9,
    },
    inputContainer: {
      height: 54,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: tema.campo,
      borderWidth: 1,
      borderColor: tema.borda,
      borderRadius: 13,
      paddingHorizontal: 14,
    },
    input: {
      flex: 1,
      height: '100%',
      color: tema.texto,
      fontSize: 14,
      outlineStyle: 'none',
    },
    button: {
      height: 55,
      backgroundColor: tema.primarioEscuro,
      borderRadius: 14,
      marginTop: 28,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 12,
    },
    buttonDisabled: {
      opacity: 0.65,
    },
    buttonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    registerContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 5,
      marginTop: 25,
    },
    registerText: {
      fontSize: 13,
      color: tema.textoSecundario,
    },
    registerLink: {
      color: tema.primario,
      fontSize: 13,
      fontWeight: '800',
    },
    footer: {
      textAlign: 'center',
      color: tema.textoSecundario,
      fontSize: 11,
      marginTop: 28,
    },
  });
}
