
import 'react-native-gesture-handler';

import { StatusBar } from 'expo-status-bar';

import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';

function ConteudoApp() {
  const { tema } = useTheme();

  return (
    <>
      <StatusBar style={tema.statusBar} />
      <AppNavigator />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ConteudoApp />
      </AuthProvider>
    </ThemeProvider>
  );
}
