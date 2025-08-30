'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { getAiSuggestion } from '@/app/suggestions/actions';
import { Loader2, Sparkles } from 'lucide-react';

const exampleUserHistory = `
- Lunes, 7:30 AM: S.A. de Areco -> Vagues (Trabajo)
- Lunes, 5:00 PM: Vagues -> S.A. de Areco (Regreso)
- Miércoles, 9:00 AM: S.A. de Areco -> Villa Lía (Visita familiar)
- Miércoles, 1:00 PM: Villa Lía -> S.A. de Areco (Regreso)
- Viernes, 8:00 PM: S.A. de Areco -> Duggan (Cena con amigos)
- Viernes, 11:30 PM: Duggan -> S.A. de Areco (Regreso)
`.trim();

const exampleServiceAvailability = `
- Rutas a Vagues: Frecuencias cada 2 horas (7am, 9am, 11am, 1pm, 3pm, 5pm).
- Rutas a Villa Lía: Frecuencias a las 8am, 12pm, 4pm, 7pm.
- Rutas a Duggan: Frecuencias a las 9am, 1pm, 5pm, 9pm.
- Servicio "Puerta a Puerta": Disponible en horarios de baja demanda (10am - 12pm y 2pm - 4pm). Requiere reserva previa.
- Servicio Nocturno a Giles: Un único viaje a las 10:30 PM.
`.trim();


export default function AiSuggestionForm() {
  const [suggestion, setSuggestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuggestion('');
    try {
      const result = await getAiSuggestion({
        userHistory: exampleUserHistory,
        serviceAvailability: exampleServiceAvailability,
      });
      if (result.suggestedSchedules) {
        setSuggestion(result.suggestedSchedules);
      } else {
        setError('No se pudo obtener una sugerencia. Inténtelo de nuevo.');
      }
    } catch (err) {
      setError('Ocurrió un error al contactar al servicio de IA.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className='bg-secondary/50'>
          <CardHeader>
            <CardTitle className='text-base'>Historial de Viajes de Ejemplo</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground whitespace-pre-wrap'>{exampleUserHistory}</p>
          </CardContent>
        </Card>
        <Card className='bg-secondary/50'>
          <CardHeader>
             <CardTitle className='text-base'>Disponibilidad del Servicio (Ejemplo)</CardTitle>
          </CardHeader>
          <CardContent>
             <p className='text-sm text-muted-foreground whitespace-pre-wrap'>{exampleServiceAvailability}</p>
          </CardContent>
        </Card>
      </div>
      <div className="text-center text-sm text-muted-foreground">
        <p>Haga clic en el botón para generar sugerencias basadas en los datos de ejemplo de arriba.</p>
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generando...
          </>
        ) : (
           <>
            <Sparkles className="mr-2 h-4 w-4" />
            Obtener Sugerencias
          </>
        )}
      </Button>

      {error && <p className="text-destructive text-center">{error}</p>}

      {suggestion && (
        <Card className="mt-6 border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Horarios Sugeridos
            </CardTitle>
            <CardDescription>
              Basado en la información proporcionada, aquí hay algunas opciones optimizadas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-sm whitespace-pre-wrap prose prose-sm prose-p:m-0 prose-ul:m-0 prose-li:m-0">{suggestion}</div>
          </CardContent>
        </Card>
      )}
    </form>
  );
}
