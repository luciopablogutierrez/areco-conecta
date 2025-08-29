'use server';

/**
 * @fileOverview Un servicio para obtener artículos de noticias.
 */

export type NewsArticle = {
  title: string;
  date: string;
  author: string;
  image: string;
  imageHint: string;
  excerpt: string;
};

// Datos de noticias simulados. En una aplicación real, esto provendría de una base de datos o un CMS.
const newsArticles: NewsArticle[] = [
  {
      title: '¡Gran lanzamiento de Areco Conecta!',
      date: '25 de Agosto, 2024',
      author: 'Prensa Municipal',
      image: 'https://picsum.photos/600/400',
      imageHint: 'celebration launch',
      excerpt: 'El nuevo sistema de transporte PROMOVAR se lanza oficialmente, conectando nuestras localidades como nunca antes. Descubra las nuevas rutas, horarios y cómo la tecnología está mejorando la movilidad en San Antonio de Areco.'
  },
  {
      title: 'Ajustes de Horarios a partir de Septiembre',
      date: '20 de Agosto, 2024',
      author: 'Equipo de Operaciones',
      image: 'https://picsum.photos/600/400',
      imageHint: 'clock schedule',
      excerpt: 'En respuesta a los comentarios de la comunidad, hemos ajustado las frecuencias en la ruta de Vagues para servir mejor a nuestros pasajeros. Los nuevos horarios entrarán en vigencia el 1 de Septiembre.'
  },
  {
      title: 'La App Móvil ya está disponible para Android y iOS',
      date: '15 de Agosto, 2024',
      author: 'Desarrollo de App',
      image: 'https://picsum.photos/600/400',
      imageHint: 'mobile app',
      excerpt: 'Descargue la nueva aplicación "Areco Conecta" para planificar sus viajes, recibir sugerencias de IA y reservar su asiento bajo demanda. ¡La movilidad inteligente en la palma de su mano!'
  },
];

/**
 * Busca en los artículos de noticias un texto específico.
 * @param query El texto a buscar en los títulos y extractos.
 * @returns Una lista de artículos que coinciden con la consulta.
 */
export async function searchNews(query: string): Promise<Omit<NewsArticle, 'author' | 'image' | 'imageHint'>[]> {
  const lowerCaseQuery = query.toLowerCase();
  
  const results = newsArticles.filter(article => 
    article.title.toLowerCase().includes(lowerCaseQuery) || 
    article.excerpt.toLowerCase().includes(lowerCaseQuery)
  );

  // Devuelve solo los campos relevantes para el chatbot.
  return results.map(({ title, date, excerpt }) => ({ title, date, excerpt }));
}

/**
 * Obtiene todos los artículos de noticias.
 * @returns Una lista de todos los artículos de noticias.
 */
export async function getAllNews(): Promise<NewsArticle[]> {
    return newsArticles;
}
