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
  {
    destination: 'Dugan',
    time: '16:00',
    status: 'Programado',
    statusColor: 'text-yellow-400',
  }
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

    
