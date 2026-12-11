# AppMobile

Aplicativo mobile desenvolvido com React Native e Expo como projeto acadêmico.

## Sobre o projeto

O AppMobile é uma aplicação que permite aos usuários acessar publicações disponibilizadas por uma API pública, pesquisar conteúdos, visualizar detalhes e gerenciar sua conta.

O aplicativo também utiliza Firebase para autenticação e armazenamento de dados dos usuários.

## Tecnologias utilizadas

- React Native
- Expo
- JavaScript
- React Navigation
- React Hooks
- Firebase Authentication
- Cloud Firestore
- AsyncStorage
- Lucide React Native
- JSONPlaceholder API

## Funcionalidades

- Cadastro de usuários.
- Login e encerramento de sessão.
- Autenticação com Firebase.
- Armazenamento e atualização de dados do perfil.
- Dashboard com publicações obtidas por API.
- Pesquisa por título e conteúdo.
- Filtro de publicações por autor.
- Ordenação dos resultados por relevância.
- Visualização detalhada das publicações.
- Sistema de favoritos com armazenamento no Firestore.
- Tema claro e escuro.
- Navegação por Stack e Drawer.

## Estrutura do projeto

```text
AppMobile/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   └── services/
├── App.js
├── app.json
├── index.js
├── package.json
└── README.md
```

## API utilizada

O projeto utiliza a API pública JSONPlaceholder:

https://jsonplaceholder.typicode.com/

Endpoint utilizado:

`https://jsonplaceholder.typicode.com/posts`

## Firebase

O Firebase é utilizado para:

- Autenticação de usuários por e-mail e senha.
- Armazenamento dos dados de perfil.
- Armazenamento dos favoritos de cada usuário.

O banco de dados utilizado é o Cloud Firestore.

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/jonathancorreaRS/AppMobile.git
```

Entre na pasta:

```bash
cd AppMobile
```

Instale as dependências:

```bash
npm install
```

Inicie o Expo:

```bash
npx expo start
```

Para abrir a versão web, pressione `w` no terminal do Expo.

## Autor

Projeto acadêmico desenvolvido para fins educacionais.