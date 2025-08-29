import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Newspaper, Calendar as CalendarIcon, User } from 'lucide-react';
import Image from 'next/image';
import { getAllNews } from '@/services/news-service';

export default async function NewsPage() {
  const newsArticles = await getAllNews();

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
                            fill
                            className="rounded-t-lg object-cover"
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
