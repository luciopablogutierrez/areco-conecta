'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { getAiSuggestion } from '@/app/suggestions/actions';
import { Loader2, Sparkles } from 'lucide-react';

export default function AiSuggestionForm() {
  const [userHistory, setUserHistory] = useState('');
  const [serviceAvailability, setServiceAvailability] = useState('');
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
        userHistory,
        serviceAvailability,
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
        <div className="space-y-2">
          <Label htmlFor="user-history">Historial del Usuario</Label>
          <Textarea
            id="user-history"
            placeholder="Ej: Lunes 8am a Vagues, Miércoles 5pm a Villa Lía..."
            value={userHistory}
            onChange={(e) => setUserHistory(e.target.value)}
            className="min-h-[150px]"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="service-availability">Disponibilidad del Servicio</Label>
          <Textarea
            id="service-availability"
            placeholder="Ej: Rutas a Vagues cada 2 horas de 7am a 7pm..."
            value={serviceAvailability}
            onChange={(e) => setServiceAvailability(e.target.value)}
            className="min-h-[150px]"
          />
        </div>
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
        <Card className="mt-6 bg-secondary/50">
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
            <p className="whitespace-pre-wrap">{suggestion}</p>
          </CardContent>
        </Card>
      )}
    </form>
  );
}
