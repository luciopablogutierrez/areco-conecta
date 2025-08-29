import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Newspaper, Calendar as CalendarIcon, User } from 'lucide-react';
import Image from 'next/image';

const newsArticles = [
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


export default function NewsPage() {
  return (
    <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
      <div className="mx-auto grid w-full max-w-5xl gap-2">
        <h1 className="text-3xl font-semibold font-headline flex items-center gap-2">
            <Newspaper className="h-8 w-8 text-primary" />
            Noticias y Anuncios
        </h1>
        <p className="text-muted-foreground">
          Manténgase informado sobre las últimas novedades del servicio de transporte.
        </p>
      </div>
      
      <div className="mx-auto w-full max-w-5xl grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {newsArticles.map((article) => (
            <Card key={article.title} className="flex flex-col">
                <CardHeader>
                    <div className="relative w-full h-48 mb-4">
                        <Image 
                            src={article.image}
                            alt={article.title}
                            layout="fill"
                            objectFit="cover"
                            className="rounded-t-lg"
                            data-ai-hint={article.imageHint}
                        />
                    </div>
                    <CardTitle>{article.title}</CardTitle>
                    <CardDescription>
                        <div className="flex items-center gap-4 text-xs pt-1">
                            <div className="flex items-center gap-1">
                                <CalendarIcon className="h-3 w-3" />
                                <span>{article.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                <span>{article.author}</span>
                            </div>
                        </div>
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">{article.excerpt}</p>
                </CardContent>
                 <CardFooter>
                    <a href="#" className="text-sm font-semibold text-primary hover:underline">Leer más</a>
                </CardFooter>
            </Card>
        ))}
      </div>
    </main>
  );
}
