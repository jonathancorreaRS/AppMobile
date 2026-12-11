
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Moon,
  Sun,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from 'lucide-react-native';

import { cadastrarUsuario } from '../services/authService';
import { useTheme } from '../context/ThemeContext';

export default function RegisterScreen({ navigation }) {
  const { tema, modo, alternarTema } = useTheme();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const styles = criarEstilos(tema);

  async function realizarCadastro() {
    if (
      !nome.trim() ||
      !email.trim() ||
      !senha ||
      !confirmarSenha
    ) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      Alert.alert('Atenção', 'Informe um e-mail válido.');
      return;
    }

    if (senha.length < 6) {
      Alert.alert(
        'Atenção',
        'A senha deve ter pelo menos 6 caracteres.'
      );
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Atenção', 'As senhas não coincidem.');
      return;
    }

    try {
      setCarregando(true);

      await cadastrarUsuario(nome, email, senha);

      // O AuthContext identifica o novo usuário
      // e direciona automaticamente para o Dashboard.

    } catch (error) {
      let mensagem = 'Não foi possível realizar o cadastro.';

      switch (error.code) {
        case 'auth/email-already-in-use':
          mensagem = 'Este e-mail já está cadastrado.';
          break;

        case 'auth/invalid-email':
          mensagem = 'O endereço de e-mail é inválido.';
          break;

        case 'auth/weak-password':
          mensagem = 'A senha é muito fraca.';
          break;

        case 'auth/network-request-failed':
          mensagem = 'Verifique sua conexão com a internet.';
          break;

        case 'permission-denied':
          mensagem = 'O Firestore não permitiu salvar o perfil. Verifique as regras de segurança.';
          break;
      }

      Alert.alert('Erro no cadastro', mensagem);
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
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            disabled={carregando}
          >
            <ArrowLeft color={tema.texto} size={21} />
          </TouchableOpacity>

          <View style={styles.brandMini}>
            <View style={styles.brandIconMini}>
              <Sparkles color="#FFFFFF" size={17} />
            </View>

            <Text style={styles.brandName}>AppMobile</Text>
          </View>

          <TouchableOpacity
            style={styles.themeButton}
            onPress={alternarTema}
            accessibilityLabel="Alternar tema"
          >
            {modo === 'claro' ? (
              <Moon color={tema.texto} size={19} />
            ) : (
              <Sun color={tema.texto} size={19} />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <View style={styles.logoCircle}>
            <User color="#FFFFFF" size={37} />
          </View>

          <Text style={styles.title}>Crie sua conta</Text>

          <Text style={styles.subtitle}>
            Faça parte do AppMobile e descubra uma nova
            experiência de leitura.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Seus dados</Text>

          <Text style={styles.formSubtitle}>
            Preencha as informações abaixo para começar.
          </Text>

          <Text style={styles.label}>Nome completo</Text>

          <View style={styles.inputContainer}>
            <User color={tema.textoSecundario} size={19} />

            <TextInput
              style={styles.input}
              placeholder="Como podemos chamar você?"
              placeholderTextColor={tema.textoSecundario}
              value={nome}
              onChangeText={setNome}
              autoCapitalize="words"
              autoCorrect={false}
              editable={!carregando}
            />
          </View>

          <Text style={styles.label}>E-mail</Text>

          <View style={styles.inputContainer}>
            <Mail color={tema.textoSecundario} size={19} />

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
            <Lock color={tema.textoSecundario} size={19} />

            <TextInput
              style={styles.input}
              placeholder="Mínimo de 6 caracteres"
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
                <EyeOff color={tema.textoSecundario} size={19} />
              ) : (
                <Eye color={tema.textoSecundario} size={19} />
              )}
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Confirmar senha</Text>

          <View style={styles.inputContainer}>
            <Lock color={tema.textoSecundario} size={19} />

            <TextInput
              style={styles.input}
              placeholder="Digite a senha novamente"
              placeholderTextColor={tema.textoSecundario}
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
              secureTextEntry={!mostrarConfirmacao}
              autoCapitalize="none"
              editable={!carregando}
            />

            <TouchableOpacity
              onPress={() => setMostrarConfirmacao(!mostrarConfirmacao)}
              disabled={carregando}
            >
              {mostrarConfirmacao ? (
                <EyeOff color={tema.textoSecundario} size={19} />
              ) : (
                <Eye color={tema.textoSecundario} size={19} />
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.passwordHint}>
            <Lock color={tema.textoSecundario} size={14} />

            <Text style={styles.passwordHintText}>
              Utilize pelo menos 6 caracteres na senha.
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.button,
              carregando && styles.buttonDisabled,
            ]}
            onPress={realizarCadastro}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.buttonText}>Criar minha conta</Text>
                <ArrowRight color="#FFFFFF" size={20} />
              </>
            )}
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              Já possui uma conta?
            </Text>

            <TouchableOpacity
              onPress={() => navigation.goBack()}
              disabled={carregando}
            >
              <Text style={styles.loginLink}>Fazer login</Text>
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
      paddingHorizontal: 23,
      paddingVertical: 18,
      justifyContent: 'center',
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 25,
    },
    backButton: {
      width: 42,
      height: 42,
      borderRadius: 13,
      backgroundColor: tema.superficie,
      borderWidth: 1,
      borderColor: tema.borda,
      justifyContent: 'center',
      alignItems: 'center',
    },
    brandMini: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    brandIconMini: {
      width: 33,
      height: 33,
      borderRadius: 10,
      backgroundColor: tema.primarioEscuro,
      justifyContent: 'center',
      alignItems: 'center',
    },
    brandName: {
      color: tema.texto,
      fontSize: 16,
      fontWeight: 'bold',
    },
    themeButton: {
      width: 42,
      height: 42,
      borderRadius: 13,
      backgroundColor: tema.superficie,
      borderWidth: 1,
      borderColor: tema.borda,
      justifyContent: 'center',
      alignItems: 'center',
    },
    hero: {
      alignItems: 'center',
      marginBottom: 25,
    },
    logoCircle: {
      width: 70,
      height: 70,
      borderRadius: 23,
      backgroundColor: tema.primarioEscuro,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 17,
      shadowColor: tema.sombra,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: tema.modo === 'claro' ? 0.18 : 0,
      shadowRadius: 10,
      elevation: 5,
    },
    title: {
      fontSize: 26,
      fontWeight: '800',
      color: tema.texto,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 13,
      color: tema.textoSecundario,
      textAlign: 'center',
      lineHeight: 21,
      marginTop: 8,
      maxWidth: 310,
    },
    formCard: {
      width: '100%',
      maxWidth: 460,
      alignSelf: 'center',
      backgroundColor: tema.superficie,
      borderRadius: 21,
      padding: 21,
      borderWidth: 1,
      borderColor: tema.borda,
      shadowColor: tema.sombra,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: tema.modo === 'claro' ? 0.06 : 0,
      shadowRadius: 14,
      elevation: 3,
    },
    formTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: tema.texto,
    },
    formSubtitle: {
      fontSize: 12,
      color: tema.textoSecundario,
      marginTop: 6,
      marginBottom: 8,
    },
    label: {
      fontSize: 13,
      fontWeight: '700',
      color: tema.texto,
      marginTop: 15,
      marginBottom: 8,
    },
    inputContainer: {
      height: 52,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      backgroundColor: tema.campo,
      borderWidth: 1,
      borderColor: tema.borda,
      borderRadius: 12,
      paddingHorizontal: 13,
    },
    input: {
      flex: 1,
      height: '100%',
      color: tema.texto,
      fontSize: 13,
      outlineStyle: 'none',
    },
    passwordHint: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      marginTop: 13,
    },
    passwordHintText: {
      color: tema.textoSecundario,
      fontSize: 11,
    },
    button: {
      height: 53,
      backgroundColor: tema.primarioEscuro,
      borderRadius: 13,
      marginTop: 25,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 10,
    },
    buttonDisabled: {
      opacity: 0.65,
    },
    buttonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: 'bold',
    },
    loginContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 5,
      marginTop: 22,
    },
    loginText: {
      color: tema.textoSecundario,
      fontSize: 12,
    },
    loginLink: {
      color: tema.primario,
      fontSize: 12,
      fontWeight: '800',
    },
    footer: {
      color: tema.textoSecundario,
      fontSize: 11,
      textAlign: 'center',
      marginTop: 22,
    },
  });
}
