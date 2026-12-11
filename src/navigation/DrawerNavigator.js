
import React from 'react';

import {
  View,
  Alert,
  StyleSheet,
} from 'react-native';

import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';

import {
  House,
  User,
  FileText,
  LogOut,
} from 'lucide-react-native';

import DashboardScreen from '../screens/DashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DetailsScreen from '../screens/DetailsScreen';

import { encerrarSessao } from '../services/authService';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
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

  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />

      <View style={styles.divider} />

      <DrawerItem
        label="Sair"
        labelStyle={styles.logoutLabel}
        icon={({ color, size }) => (
          <LogOut color={color} size={size} />
        )}
        onPress={sair}
      />
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
        drawerActiveTintColor: '#2563EB',
        drawerInactiveTintColor: '#64748B',
        headerStyle: {
          backgroundColor: '#FFFFFF',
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
        name="Details"
        component={DetailsScreen}
        options={{
          title: 'Detalhes',
          drawerIcon: ({ color, size }) => (
            <FileText color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Perfil',
          drawerIcon: ({ color, size }) => (
            <User color={color} size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 15,
    marginVertical: 10,
  },
  logoutLabel: {
    color: '#DC2626',
    fontWeight: '600',
  },
});
