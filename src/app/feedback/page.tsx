import { FeedbackForm } from '@/components/feedback-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function FeedbackPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="mx-auto grid w-full max-w-2xl gap-2">
        <h1 className="text-3xl font-semibold font-headline">Deje su Opinión</h1>
        <p className="text-muted-foreground">
          Sus comentarios son importantes para mejorar nuestro servicio.
        </p>
      </div>
      <div className="mx-auto w-full max-w-2xl">
        <Card>
            <CardHeader>
                <CardTitle>Formulario de Comentarios</CardTitle>
                <CardDescription>Cuéntenos sobre su experiencia y cómo podemos mejorar.</CardDescription>
            </CardHeader>
            <CardContent>
                <FeedbackForm />
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
