
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';

import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';

import { auth } from './firebaseAuth';
import { db } from './firebaseConfig';

// Cadastrar usuário
export async function cadastrarUsuario(nome, email, senha) {
  try {
    const resultado = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      senha
    );

    const usuario = resultado.user;

    await updateProfile(usuario, {
      displayName: nome.trim(),
    });

    await setDoc(doc(db, 'usuarios', usuario.uid), {
      nome: nome.trim(),
      email: usuario.email,
      criadoEm: serverTimestamp(),
      atualizadoEm: serverTimestamp(),
    });

    return usuario;
  } catch (error) {
    console.error('Erro ao cadastrar usuário:', error);
    throw error;
  }
}

// Fazer login
export async function realizarLogin(email, senha) {
  try {
    const resultado = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      senha
    );

    return resultado.user;
  } catch (error) {
    console.error('Erro ao realizar login:', error);
    throw error;
  }
}

// Buscar dados do perfil
export async function buscarPerfil(uid) {
  try {
    const referencia = doc(db, 'usuarios', uid);
    const resultado = await getDoc(referencia);

    if (resultado.exists()) {
      return resultado.data();
    }

    return null;
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    throw error;
  }
}

// Atualizar dados do perfil
export async function atualizarPerfil(uid, nome) {
  try {
    const usuario = auth.currentUser;

    if (!usuario || usuario.uid !== uid) {
      throw new Error('Usuário não autenticado.');
    }

    await updateProfile(usuario, {
      displayName: nome.trim(),
    });

    await setDoc(
      doc(db, 'usuarios', uid),
      {
        nome: nome.trim(),
        email: usuario.email,
        atualizadoEm: serverTimestamp(),
      },
      { merge: true }
    );

    return true;
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    throw error;
  }
}

// Salvar publicação nos favoritos
export async function salvarFavorito(post) {
  try {
    const usuario = auth.currentUser;

    if (!usuario) {
      throw new Error('Usuário não autenticado.');
    }

    const referencia = doc(
      db,
      'usuarios',
      usuario.uid,
      'favoritos',
      String(post.id)
    );

    await setDoc(referencia, {
      postId: post.id,
      userId: post.userId,
      title: post.title,
      body: post.body,
      salvoEm: serverTimestamp(),
    });

    return true;
  } catch (error) {
    console.error('Erro ao salvar favorito:', error);
    throw error;
  }
}

// Remover publicação dos favoritos
export async function removerFavorito(postId) {
  try {
    const usuario = auth.currentUser;

    if (!usuario) {
      throw new Error('Usuário não autenticado.');
    }

    const referencia = doc(
      db,
      'usuarios',
      usuario.uid,
      'favoritos',
      String(postId)
    );

    await deleteDoc(referencia);

    return true;
  } catch (error) {
    console.error('Erro ao remover favorito:', error);
    throw error;
  }
}

// Verificar se uma publicação está favoritada
export async function verificarFavorito(postId) {
  try {
    const usuario = auth.currentUser;

    if (!usuario) {
      throw new Error('Usuário não autenticado.');
    }

    const referencia = doc(
      db,
      'usuarios',
      usuario.uid,
      'favoritos',
      String(postId)
    );

    const resultado = await getDoc(referencia);

    return resultado.exists();
  } catch (error) {
    console.error('Erro ao verificar favorito:', error);
    throw error;
  }
}

// Listar favoritos do usuário autenticado
export async function listarFavoritos() {
  try {
    const usuario = auth.currentUser;

    if (!usuario) {
      throw new Error('Usuário não autenticado.');
    }

    const referencia = collection(
      db,
      'usuarios',
      usuario.uid,
      'favoritos'
    );

    const resultado = await getDocs(referencia);

    return resultado.docs.map((documento) => ({
      ...documento.data(),
      id: documento.data().postId,
    }));
  } catch (error) {
    console.error('Erro ao listar favoritos:', error);
    throw error;
  }
}

// Encerrar sessão
export async function encerrarSessao() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Erro ao encerrar sessão:', error);
    throw error;
  }
}
