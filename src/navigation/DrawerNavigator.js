
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';

import {
  House,
  Bookmark,
  UserRound,
  LogOut,
  Sparkles,
  FileText,
} from 'lucide-react-native';

import DashboardScreen from '../screens/DashboardScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DetailsScreen from '../screens/DetailsScreen';

import { encerrarSessao } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  const { usuario } = useAuth();
  const { tema } = useTheme();

  const styles = criarEstilos(tema);

  async function sair() {
    try {
      await encerrarSessao();
    } catch (error) {
      console.error('Erro ao sair da conta:', error);

      Alert.alert(
        'Erro',
        'Não foi possível encerrar a sessão. Tente novamente.'
      );
    }
  }

  const nome =
    usuario?.displayName?.trim() || 'Usuário';

  const email =
    usuario?.email || '';

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.drawerContent}
    >
      <View style={styles.brandHeader}>
        <View style={styles.brandIcon}>
          <Sparkles color="#FFFFFF" size={23} />
        </View>

        <View>
          <Text style={styles.brandName}>AppMobile</Text>
          <Text style={styles.brandSubtitle}>
            Descubra novos conteúdos
          </Text>
        </View>
      </View>

      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <UserRound color={tema.primario} size={26} />
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.profileName} numberOfLines={1}>
            {nome}
          </Text>

          <Text style={styles.profileEmail} numberOfLines={1}>
            {email}
          </Text>
        </View>
      </View>

      <View style={styles.menuLabelContainer}>
        <Text style={styles.menuLabel}>
          MENU PRINCIPAL
        </Text>
      </View>

      <DrawerItemList {...props} />

      <View style={styles.divider} />

      <DrawerItem
        label="Sair"
        labelStyle={styles.logoutLabel}
        icon={({ size }) => (
          <LogOut color={tema.erro} size={size} />
        )}
        onPress={sair}
      />

      <View style={styles.footer}>
        <Sparkles color={tema.primario} size={14} />

        <Text style={styles.footerText}>
          AppMobile · Sua experiência começa aqui.
        </Text>
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator() {
  const { tema } = useTheme();

  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
        headerStyle: {
          backgroundColor: tema.superficie,
        },
        headerTintColor: tema.texto,
        headerTitleStyle: {
          fontWeight: '800',
          fontSize: 17,
        },
        drawerStyle: {
          backgroundColor: tema.superficie,
          width: 290,
        },
        drawerActiveTintColor: tema.primario,
        drawerInactiveTintColor: tema.textoSecundario,
        drawerActiveBackgroundColor: tema.primarioSuave,
        drawerLabelStyle: {
          fontSize: 14,
          fontWeight: '600',
          marginLeft: -10,
        },
        drawerItemStyle: {
          borderRadius: 11,
          marginHorizontal: 12,
          marginVertical: 3,
        },
        sceneStyle: {
          backgroundColor: tema.fundo,
        },
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: 'Início',
          drawerIcon: ({ color, size }) => (
            <House color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          title: 'Favoritos',
          drawerIcon: ({ color, size }) => (
            <Bookmark color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Meu perfil',
          drawerIcon: ({ color, size }) => (
            <UserRound color={color} size={size} />
          ),
        }}
      />

      {/* Rota interna: permanece acessível pelas publicações,
          mas não aparece como opção no menu lateral. */}
      <Drawer.Screen
        name="Details"
        component={DetailsScreen}
        options={{
          title: 'Detalhes',
          drawerItemStyle: {
            display: 'none',
          },
          drawerIcon: ({ color, size }) => (
            <FileText color={color} size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

function criarEstilos(tema) {
  return StyleSheet.create({
    drawerContent: {
      flexGrow: 1,
      paddingTop: 0,
    },
    brandHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingHorizontal: 20,
      paddingVertical: 25,
      backgroundColor: tema.primarioEscuro,
    },
    brandIcon: {
      width: 43,
      height: 43,
      borderRadius: 13,
      backgroundColor: 'rgba(255,255,255,0.18)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    brandName: {
      color: '#FFFFFF',
      fontSize: 19,
      fontWeight: '800',
    },
    brandSubtitle: {
      color: '#DBEAFE',
      fontSize: 11,
      marginTop: 3,
    },
    profileHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingHorizontal: 18,
      paddingVertical: 20,
      borderBottomWidth: 1,
      borderBottomColor: tema.borda,
      marginBottom: 12,
    },
    avatar: {
      width: 46,
      height: 46,
      borderRadius: 15,
      backgroundColor: tema.primarioSuave,
      alignItems: 'center',
      justifyContent: 'center',
    },
    profileInfo: {
      flex: 1,
    },
    profileName: {
      color: tema.texto,
      fontSize: 13,
      fontWeight: '800',
    },
    profileEmail: {
      color: tema.textoSecundario,
      fontSize: 11,
      marginTop: 4,
    },
    menuLabelContainer: {
      paddingHorizontal: 22,
      paddingVertical: 9,
    },
    menuLabel: {
      color: tema.textoSecundario,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1,
    },
    divider: {
      height: 1,
      backgroundColor: tema.borda,
      marginHorizontal: 18,
      marginVertical: 12,
    },
    logoutLabel: {
      color: tema.erro,
      fontSize: 14,
      fontWeight: '700',
      marginLeft: -10,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 7,
      marginTop: 'auto',
      paddingHorizontal: 12,
      paddingVertical: 20,
    },
    footerText: {
      color: tema.textoSecundario,
      fontSize: 10,
    },
  });
}
