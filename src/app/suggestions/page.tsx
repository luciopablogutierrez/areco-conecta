import AiSuggestionForm from '@/components/ai-suggestion-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

export default function SuggestionsPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="mx-auto grid w-full max-w-4xl gap-2">
        <h1 className="text-3xl font-semibold font-headline flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary" />
          Sugerencias de Viaje con IA
        </h1>
        <p className="text-muted-foreground">
          Nuestro asistente de IA le ayudará a encontrar los mejores horarios y rutas de viaje.
        </p>
      </div>
      <div className="mx-auto w-full max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Optimice su Viaje</CardTitle>
            <CardDescription>
              Proporcione su historial de viajes y la disponibilidad del servicio para recibir sugerencias personalizadas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AiSuggestionForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
