import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
} from 'lucide-react';
import Link from 'next/link';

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

const financialData = [
    { concept: 'Pago a conductores', quantity: 3, unitCost: '150,000', total: '450,000' },
    { concept: 'Compensación propietario', quantity: 3, unitCost: '50,000', total: '150,000' },
    { concept: 'Servicio puerta a puerta', quantity: '1 turno diario', unitCost: '30,000', total: '30,000' },
    { concept: 'Traslado nocturno Giles', quantity: '1 viaje diario', unitCost: '40,000', total: '40,000' },
    { concept: 'Sistema de reservas', quantity: '-', unitCost: '8,000', total: '8,000' },
    { concept: 'Evaluación y monitoreo', quantity: '-', unitCost: '20,000', total: '20,000' },
];

const implementationTimeline = [
    { month: 1, task: 'Diseño del contrato PPP, definición de estándares y presupuesto.' },
    { month: 2, task: 'Selección de combis y conductores, diseño del sistema de reservas.' },
    { month: 3, task: 'Capacitación de choferes y prueba piloto del sistema.' },
    { month: 4, task: 'Lanzamiento del piloto con rutas fijas y servicio puerta a puerta.' },
    { month: 5, task: 'Ajustes del sistema según demanda y feedback de usuarios.' },
    { month: 6, task: 'Evaluación final y decisión de ampliación.' },
];

// This is a simplified, simulated map component.
// In a real application, you would use a library like Leaflet or Google Maps.
function SimulatedMap() {
    // Positions are percentages for flexible layout
  const locations = [
    { name: 'S. A. de Areco', pos: { top: '50%', left: '40%' } },
    { name: 'Vagues', pos: { top: '25%', left: '60%' } },
    { name: 'Dugan', pos: { top: '75%', left: '25%' } },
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
            <CardTitle className="font-headline">Mapa de Rutas en Vivo</CardTitle>
             <CardDescription>Ubicación simulada de los vehículos.</CardDescription>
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
        
        <SimulatedMap />
      </div>

       <Card className="bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Sobre el Programa PROMOVAR</CardTitle>
          <CardDescription>Reestructurando el transporte para un Areco más conectado.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Nuestra Visión</h3>
                <p className="text-muted-foreground">
                  Garantizar a todos los vecinos de San Antonio de Areco un servicio de transporte público accesible, inclusivo y eficiente, conectando de manera regular y frecuente las localidades de Dugan, Vagues y Villa Lía con la ciudad cabecera.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full">
                <Rocket className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Nuestra Misión</h3>
                <p className="text-muted-foreground">
                  Implementar un sistema de movilidad moderno, dinámico y versátil a través de esquemas de participación público-privada (PPP), ofreciendo rutas fijas, servicios a demanda y modalidades flexibles que se adapten a las necesidades de la comunidad.
                </p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Puntos Clave de la Ordenanza</h3>
            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
              <li>Declaración de la reestructuración del transporte como prioritaria y estratégica.</li>
              <li>Creación del Programa Municipal de Movilidad Areco (PROMOVAR).</li>
              <li>Estructura mediante participación público-privada (PPP).</li>
              <li>Establecimiento de frecuencias mínimas y servicios flexibles.</li>
              <li>Reglamentación y plan piloto inicial de 6 meses.</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="font-headline">Tabla Financiera Estimada (Mensual)</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Concepto</TableHead>
                            <TableHead className="text-right">Total (ARS)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {financialData.map((item) => (
                        <TableRow key={item.concept}>
                            <TableCell>{item.concept}</TableCell>
                            <TableCell className="text-right font-mono">{item.total}</TableCell>
                        </TableRow>
                        ))}
                         <TableRow className="font-bold">
                            <TableCell>TOTAL</TableCell>
                            <TableCell className="text-right font-mono">698,000</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="font-headline">Cronograma de Implementación (6 meses)</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {implementationTimeline.map((item) => (
                         <li key={item.month} className="flex items-start gap-4">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{item.month}</div>
                            <p className="flex-1 text-sm pt-1 text-muted-foreground">{item.task}</p>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}

    