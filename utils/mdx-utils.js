import { api } from '../services/api'

export const getPosts = async () => {
    const {data} = await api.get('/posts');

    if(data){
        return data;
    }

    return []
}

export const getPostBySlug = async (id) => {
  try {
    const { data } = await api.get('/posts', {
      params: {
        select: '*',
        id: `eq.${id}`
      }
    });

    return data?.[0] || null;
  } catch (error) {
    console.error('Erro ao buscar post:', error);
    return null;
  }
};