import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Bus,
  MapPin,
  Clock,
  Phone,
  CalendarPlus,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const routes = [
  {
    name: 'Vagues',
    frequency: '6 Frecuencias Diarias',
    icon: <Bus className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Dugan',
    frequency: '4 Frecuencias Diarias',
    icon: <Bus className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Villa Lía',
    frequency: '4 Frecuencias Diarias',
    icon: <Bus className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Nocturno a Giles',
    frequency: '1 Frecuencia Diaria',
    icon: <Bus className="h-8 w-8 text-primary" />,
  },
];

const liveRides = [
  {
    destination: 'Vagues',
    time: 'En 15 min',
    status: 'En Camino',
    statusColor: 'text-green-400',
  },
  {
    destination: 'Villa Lía',
    time: '14:30',
    status: 'Confirmado',
    statusColor: 'text-blue-400',
  },
];

export default function Home() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">
          Bienvenido a Areco Conecta
        </h1>
      </div>
      <p className="text-muted-foreground">
        Tu app para moverte por San Antonio de Areco y sus localidades.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Programar Viaje
            </CardTitle>
            <CalendarPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground mb-4">
              Reserva tu asiento en nuestras rutas fijas o bajo demanda.
            </p>
            <Button asChild size="sm">
              <Link href="/schedule">Programar ahora</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Sugerencias con IA
            </CardTitle>
            <Sparkles className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground mb-4">
              Obtén rutas optimizadas basadas en tu historial de viajes.
            </p>
            <Button asChild size="sm" variant="secondary">
              <Link href="/suggestions">Obtener Sugerencia</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Enviar Comentarios
            </CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground mb-4">
              Tu opinión nos ayuda a mejorar el servicio día a día.
            </p>
            <Button asChild size="sm" variant="secondary">
              <Link href="/feedback">Opinar</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-card/80 backdrop-blur-sm">
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Soporte Telefónico
            </CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             <div className="text-2xl font-bold font-headline text-primary">0800-123-ARECO</div>
            <p className="text-xs text-muted-foreground">
              Llámanos para reservas o consultas.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-headline">Rutas Disponibles</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            {routes.map((route) => (
              <div
                key={route.name}
                className="flex items-center space-x-4 rounded-md border p-4 hover:bg-secondary/50 transition-colors"
              >
                {route.icon}
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {route.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {route.frequency}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-headline">Estado de Viajes en Vivo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {liveRides.map((ride, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="bg-secondary rounded-full p-3">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{ride.destination}</p>
                    <span
                      className={`text-xs font-bold ${ride.statusColor}`}
                    >
                      ● {ride.status}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="mr-2 h-4 w-4" />
                    <span>{ride.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
