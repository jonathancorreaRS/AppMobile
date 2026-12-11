
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext(null);

const temas = {
  claro: {
    modo: 'claro',
    fundo: '#F4F7FC',
    superficie: '#FFFFFF',
    superficieSecundaria: '#EAF0FA',
    texto: '#14213D',
    textoSecundario: '#64748B',
    primario: '#2563EB',
    primarioEscuro: '#1D4ED8',
    primarioSuave: '#DBEAFE',
    borda: '#DCE5F2',
    erro: '#DC2626',
    sucesso: '#16A34A',
    campo: '#FFFFFF',
    sombra: '#1E3A8A',
    statusBar: 'dark',
  },

  escuro: {
    modo: 'escuro',
    fundo: '#0B1220',
    superficie: '#151F32',
    superficieSecundaria: '#1E2B42',
    texto: '#F1F5F9',
    textoSecundario: '#A3B1C6',
    primario: '#60A5FA',
    primarioEscuro: '#3B82F6',
    primarioSuave: '#1E3A5F',
    borda: '#2D3B52',
    erro: '#F87171',
    sucesso: '#4ADE80',
    campo: '#111C2E',
    sombra: '#000000',
    statusBar: 'light',
  },
};

export function ThemeProvider({ children }) {
  const [modo, setModo] = useState('claro');
  const [carregandoTema, setCarregandoTema] = useState(true);

  useEffect(() => {
    async function carregarTema() {
      try {
        const temaSalvo = await AsyncStorage.getItem('@appmobile:tema');

        if (temaSalvo === 'claro' || temaSalvo === 'escuro') {
          setModo(temaSalvo);
        }
      } catch (error) {
        console.error('Erro ao carregar tema:', error);
      } finally {
        setCarregandoTema(false);
      }
    }

    carregarTema();
  }, []);

  async function alternarTema() {
    const novoTema = modo === 'claro' ? 'escuro' : 'claro';

    setModo(novoTema);

    try {
      await AsyncStorage.setItem('@appmobile:tema', novoTema);
    } catch (error) {
      console.error('Erro ao salvar tema:', error);
    }
  }

  const tema = temas[modo];

  return (
    <ThemeContext.Provider
      value={{
        tema,
        modo,
        alternarTema,
        carregandoTema,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const contexto = useContext(ThemeContext);

  if (!contexto) {
    throw new Error(
      'useTheme deve ser utilizado dentro de ThemeProvider.'
    );
  }

  return contexto;
}
