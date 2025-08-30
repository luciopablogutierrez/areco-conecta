import { ScheduleForm } from '@/components/schedule-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock } from 'lucide-react';

const schedules = [
    {
        route: "Ruta a Vagues",
        times: ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"]
    },
    {
        route: "Ruta a Duggan",
        times: ["09:00", "13:00", "17:00", "21:00"]
    },
    {
        route: "Ruta a Villa Lía",
        times: ["08:00", "12:00", "16:00", "19:00"]
    },
    {
        route: "Servicio Nocturno a Giles",
        times: ["22:30"]
    }
]

export default function SchedulePage() {
  return (
    <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
      <div className="mx-auto grid w-full max-w-5xl gap-2">
        <h1 className="text-3xl font-semibold font-headline">Programar un Viaje</h1>
        <p className="text-muted-foreground">
          Consulte los horarios de las rutas fijas o reserve un viaje a demanda.
        </p>
      </div>

       <div className="mx-auto grid w-full max-w-5xl gap-4">
        <Card>
            <CardHeader>
                <CardTitle>Horarios de Rutas Fijas</CardTitle>
                <CardDescription>Estos son los horarios de salida programados para cada una de nuestras rutas principales.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {schedules.map(schedule => (
                    <Card key={schedule.route} className="bg-secondary/50">
                        <CardHeader>
                            <CardTitle className="text-lg">{schedule.route}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {schedule.times.map(time => (
                                <div key={time} className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    <span>{time} hs</span>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                ))}
            </CardContent>
        </Card>
       </div>

      <div className="mx-auto w-full max-w-2xl">
        <Card>
            <CardHeader>
                <CardTitle>Reserve su Viaje</CardTitle>
                <CardDescription>Complete el formulario para programar su viaje. Puede usarlo para las rutas fijas o para solicitar un servicio a demanda.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScheduleForm />
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
