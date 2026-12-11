# AppMobile

Aplicativo mobile desenvolvido com **React Native e Expo** como projeto acadêmico, com integração a uma API pública e aos serviços do Firebase.

## Sobre o projeto

O AppMobile é uma aplicação que permite aos usuários consultar publicações disponibilizadas por uma API pública, pesquisar conteúdos, filtrar resultados e visualizar informações detalhadas.

A aplicação também oferece cadastro e autenticação de usuários, gerenciamento de perfil e sistema de favoritos com armazenamento remoto no Firebase.

## Tecnologias utilizadas

- React Native
- Expo
- JavaScript
- React Hooks
- React Navigation
- Stack Navigation
- Drawer Navigation
- Firebase Authentication
- Cloud Firestore
- AsyncStorage
- Lucide React Native
- JSONPlaceholder API

## Funcionalidades

### Autenticação e perfil

- Cadastro de usuários com e-mail e senha.
- Login e encerramento de sessão.
- Autenticação utilizando Firebase Authentication.
- Persistência da sessão do usuário.
- Consulta e atualização dos dados do perfil no Firestore.

### Publicações

- Consulta de publicações por meio da API JSONPlaceholder.
- Exibição das publicações em uma lista.
- Pesquisa por título e conteúdo.
- Filtro de publicações por autor.
- Ordenação dos resultados por relevância.
- Visualização detalhada das publicações.

### Favoritos

- Adição de publicações aos favoritos.
- Consulta dos favoritos do usuário.
- Remoção de publicações favoritas.
- Armazenamento remoto dos favoritos no Cloud Firestore.

### Interface e navegação

- Dashboard principal.
- Tela de detalhes das publicações.
- Tela de perfil.
- Tela de favoritos.
- Navegação utilizando Stack e Drawer.
- Alternância entre tema claro e escuro.
- Persistência da preferência de tema utilizando AsyncStorage.
- Indicadores de carregamento durante operações assíncronas.

## Hooks utilizados

O projeto utiliza React Hooks para gerenciar estados e comportamentos dos componentes.

- **useState:** gerenciamento de estados, como dados das publicações, campos de formulário e indicadores de carregamento.
- **useEffect:** execução de operações assíncronas e carregamento de dados.
- **usePosts:** hook personalizado responsável por consultar e gerenciar as publicações obtidas pela API.
- **useAuth:** acesso ao contexto de autenticação do usuário.
- **useTheme:** acesso ao tema atual e à função de alternância entre os temas.

## Estrutura do projeto

```text
AppMobile/
├── assets/
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── src/
│   ├── components/
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── ThemeContext.js
│   ├── hooks/
│   │   └── usePosts.js
│   ├── navigation/
│   │   ├── AppNavigator.js
│   │   └── DrawerNavigator.js
│   ├── screens/
│   │   ├── DashboardScreen.js
│   │   ├── DetailsScreen.js
│   │   ├── FavoritesScreen.js
│   │   ├── LoginScreen.js
│   │   ├── ProfileScreen.js
│   │   └── RegisterScreen.js
│   └── services/
│       ├── api.js
│       ├── authService.js
│       ├── firebaseAuth.native.js
│       ├── firebaseAuth.web.js
│       └── firebaseConfig.js
├── .gitignore
├── AGENTS.md
├── App.js
├── app.json
├── index.js
├── LICENSE
├── package.json
├── package-lock.json
└── README.md
```

## API utilizada

O projeto utiliza a API pública JSONPlaceholder para obter as publicações exibidas no aplicativo.

**Site:** https://jsonplaceholder.typicode.com/

**Endpoint utilizado:**

`https://jsonplaceholder.typicode.com/posts`

## Firebase

O Firebase é utilizado para autenticação e persistência remota dos dados.

### Firebase Authentication

- Cadastro de usuários com e-mail e senha.
- Autenticação de usuários.
- Gerenciamento da sessão.

### Cloud Firestore

- Armazenamento dos dados de perfil.
- Atualização das informações dos usuários.
- Armazenamento individual dos favoritos de cada usuário.

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- Projeto Firebase configurado.

### 1. Clonar o repositório

```bash
git clone https://github.com/jonathancorreaRS/AppMobile.git
```

### 2. Entrar na pasta do projeto

```bash
cd AppMobile
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o Firebase

Crie um projeto no Firebase e configure:

- Firebase Authentication com o método de e-mail e senha habilitado.
- Cloud Firestore.

Configure as credenciais do aplicativo no arquivo:

`src/services/firebaseConfig.js`

As regras de segurança do Firestore devem permitir que cada usuário acesse somente seus próprios dados.

### 5. Iniciar o aplicativo

```bash
npx expo start
```

Para abrir a versão web, pressione `w` no terminal do Expo.

Também é possível utilizar o Expo Go em um dispositivo compatível, conforme a configuração do ambiente.

## Autor

Projeto acadêmico desenvolvido para fins educacionais.

**Repositório:** https://github.com/jonathancorreaRS/AppMobile