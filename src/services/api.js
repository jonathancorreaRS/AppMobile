
const API_URL = 'https://jsonplaceholder.typicode.com';

export async function buscarPosts() {
  try {
    const response = await fetch(`${API_URL}/posts`);

    if (!response.ok) {
      throw new Error('Não foi possível carregar os dados.');
    }

    const dados = await response.json();

    return dados.slice(0, 20);
  } catch (error) {
    console.error('Erro na API:', error);
    throw error;
  }
}
