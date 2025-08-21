import { ScheduleForm } from '@/components/schedule-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SchedulePage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="mx-auto grid w-full max-w-2xl gap-2">
        <h1 className="text-3xl font-semibold font-headline">Programar un Viaje</h1>
        <p className="text-muted-foreground">
          Complete el formulario para reservar su lugar.
        </p>
      </div>
      <div className="mx-auto w-full max-w-2xl">
        <Card>
            <CardHeader>
                <CardTitle>Detalles del Viaje</CardTitle>
                <CardDescription>Seleccione origen, destino, fecha y hora de su viaje.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScheduleForm />
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
