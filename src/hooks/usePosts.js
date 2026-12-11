
import { useState, useEffect } from 'react';
import { buscarPosts } from '../services/api';

export default function usePosts() {
  const [posts, setPosts] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarPosts() {
    try {
      setCarregando(true);
      setErro(null);

      const dados = await buscarPosts();
      setPosts(dados);
    } catch (error) {
      setErro('Não foi possível carregar os posts.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarPosts();
  }, []);

  return {
    posts,
    carregando,
    erro,
    recarregar: carregarPosts,
  };
}
