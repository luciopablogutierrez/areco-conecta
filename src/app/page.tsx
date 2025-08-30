import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import {
  Bus,
  MapPin,
  Clock,
  Phone,
  CalendarPlus,
  Sparkles,
  MessageSquare,
  Target,
  Rocket,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

const routes = [
  {
    name: 'Vagues',
    frequency: '6 Frecuencias Diarias',
    icon: <Bus className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Duggan',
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

// This is a simplified, simulated map component.
// In a real application, you would use a library like Leaflet or Google Maps.
function SimulatedMap() {
    // Positions are percentages for flexible layout
  const locations = [
    { name: 'S. A. de Areco', pos: { top: '50%', left: '40%' } },
    { name: 'Vagues', pos: { top: '75%', left: '25%' } },
    { name: 'Duggan', pos: { top: '25%', left: '60%' } },
    { name: 'Villa Lía', pos: { top: '65%', left: '75%' } },
  ];

  const buses = [
    { name: 'Bus 1', pos: { top: '38%', left: '50%' } },
    { name: 'Bus 2', pos: { top: '68%', left: '50%' } },
    { name: 'Bus 3', pos: { top: '55%', left: '30%' } },
  ]

  return (
    <Card className="bg-card/80 backdrop-blur-sm h-full">
        <CardHeader>
            <CardTitle className="font-headline">Mapa de Rutas (Simulación)</CardTitle>
             <CardDescription>Ubicación simulada de los vehículos en tiempo real.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="relative w-full h-80 bg-muted/50 rounded-lg overflow-hidden border">
                 {/* This is a decorative background map image */}
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
                    <defs>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5"/>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                     {/* Simulated routes */}
                    <path d="M 80 100 L 120 50" stroke="hsl(var(--primary) / 0.3)" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M 80 100 L 50 150" stroke="hsl(var(--primary) / 0.3)" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M 80 100 L 150 130" stroke="hsl(var(--primary) / 0.3)" strokeWidth="2" strokeDasharray="4 4" />
                </svg>


                {locations.map(loc => (
                    <div key={loc.name} style={loc.pos} className="absolute transform -translate-x-1/2 -translate-y-1/2 text-center">
                        <MapPin className="h-5 w-5 text-foreground/80 mx-auto" />
                        <span className="text-xs font-semibold text-foreground bg-background/50 px-1 rounded">{loc.name}</span>
                    </div>
                ))}

                 {buses.map((bus, index) => (
                    <div key={bus.name} style={bus.pos} className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-pulse">
                       <div className="relative">
                         <Bus className={`h-6 w-6 text-primary drop-shadow-lg`} />
                         <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-background"></div>
                       </div>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
  );
}

export default function Home() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 id="tour-welcome" className="text-3xl font-bold tracking-tight text-foreground font-headline">
          Bienvenido a Areco Conecta
        </h1>
      </div>
      <p className="text-muted-foreground">
        Tu app para moverte por San Antonio de Areco y sus localidades, impulsada por PROMOVAR.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card id="tour-schedule" className="bg-card/80 backdrop-blur-sm">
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
        <Card id="tour-suggestions" className="bg-card/80 backdrop-blur-sm">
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
        <Card id="tour-feedback" className="bg-card/80 backdrop-blur-sm">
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
            <CardTitle className="font-headline">Rutas y Frecuencias</CardTitle>
            <CardDescription>Horarios y destinos principales del servicio.</CardDescription>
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
        
        <SimulatedMap />
      </div>

       <Card className="bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Sobre el Programa PROMOVAR</CardTitle>
          <CardDescription>Reestructurando el transporte para un Areco más conectado.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Nuestra Visión</h3>
                <p className="text-muted-foreground text-sm">
                  Garantizar a todos los vecinos de San Antonio de Areco un servicio de transporte público accesible, inclusivo y eficiente.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full">
                <Rocket className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Nuestra Misión</h3>
                <p className="text-muted-foreground text-sm">
                  Implementar un sistema de movilidad moderno y flexible a través de la colaboración público-privada, ofreciendo rutas fijas y servicios a demanda.
                </p>
              </div>
            </div>
        </CardContent>
        <CardFooter>
            <Button asChild variant="secondary" className='ml-auto'>
                <Link href="/about">
                    Conocer más <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
