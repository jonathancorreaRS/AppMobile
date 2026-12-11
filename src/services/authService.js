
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

// Encerrar sessão
export async function encerrarSessao() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Erro ao encerrar sessão:', error);
    throw error;
  }
}
