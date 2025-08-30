import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket, Target, Users, Handshake, Calendar, FileText, Banknote, GanttChart, Camera } from 'lucide-react';
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from '@/components/ui/table';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';

const serviceStructure = [
    {
        icon: <Handshake className="h-8 w-8 text-primary" />,
        title: 'Inversión Mixta (PPP)',
        description: 'El sector privado aporta el vehículo (combi) y su mantenimiento, mientras que el municipio se encarga del pago al chofer y la definición de las rutas y frecuencias.'
    },
    {
        icon: <Rocket className="h-8 w-8 text-primary" />,
        title: 'Modelo Operativo',
        description: 'Se establecen rutas fijas y regulares hacia Villalía, Duggan y Vagues, con 4 a 6 viajes diarios. Además, se ofrece un servicio bajo demanda en horas valle, gestionado por app o teléfono.'
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: 'Beneficios Clave',
        description: 'Mayor frecuencia, eficiencia y cobertura. Reducción de costos para el municipio, y fomento de la inclusión social y la accesibilidad para todos los vecinos.'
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

const galleryImages = [
    { src: 'https://picsum.photos/600/400', alt: 'Moderno minibús en un camino rural', hint: 'modern minibus' },
    { src: 'https://picsum.photos/600/400', alt: 'Paisaje de campo argentino', hint: 'rural landscape' },
    { src: 'https://picsum.photos/600/400', alt: 'Camino de tierra en el campo', hint: 'country road' },
    { src: 'https://picsum.photos/600/400', alt: 'Auto antiguo en un entorno rural', hint: 'vintage car' },
    { src: 'https://picsum.photos/600/400', alt: 'Aplicación móvil de Areco Conecta en un teléfono', hint: 'mobile app' },
];


export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
      <div className="mx-auto grid w-full max-w-5xl gap-2">
        <h1 className="text-3xl font-semibold font-headline">Sobre el Programa PROMOVAR</h1>
        <p className="text-muted-foreground">
          Conozca la visión, los objetivos y la estructura del nuevo sistema de transporte público de San Antonio de Areco.
        </p>
      </div>
      
      <div className="mx-auto w-full max-w-5xl">
        <Card>
          <CardHeader>
            <CardTitle>Visión y Objetivos</CardTitle>
            <CardDescription>Modernizando la movilidad para un partido más integrado y accesible.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50">
              <div className="bg-primary/10 text-primary p-3 rounded-full mt-1">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Nuestra Visión</h3>
                <p className="text-muted-foreground">
                  Garantizar a todos los vecinos de San Antonio de Areco un servicio de transporte público accesible, inclusivo y eficiente, que conecte de manera regular y frecuente las localidades de Duggan, Vagues y Villa Lía con la ciudad cabecera, constituyendo un derecho básico y un servicio esencial para la comunidad.
                </p>
              </div>
            </div>
             <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50">
              <div className="bg-primary/10 text-primary p-3 rounded-full mt-1">
                <Rocket className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Nuestra Misión</h3>
                <p className="text-muted-foreground">
                 Implementar un sistema de movilidad moderno, dinámico y versátil a través de esquemas de participación público-privada (PPP), ofreciendo rutas fijas, servicios a demanda y modalidades flexibles que se adapten a las necesidades reales de la comunidad, superando la oferta insuficiente y las frecuencias escasas del sistema actual.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

       <div className="mx-auto grid w-full max-w-5xl gap-4">
        <Card>
            <CardHeader>
                <CardTitle>Estructuración del Servicio Propuesto</CardTitle>
                <CardDescription>Un modelo innovador basado en la colaboración y la eficiencia.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
                {serviceStructure.map((item) => (
                    <Card key={item.title}>
                        <CardHeader className="items-center text-center">
                            {item.icon}
                            <CardTitle className='pt-2 text-xl'>{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground text-center">{item.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </CardContent>
        </Card>
      </div>

       <div className="mx-auto grid w-full max-w-5xl gap-4">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Camera /> Galería de Imágenes</CardTitle>
                    <CardDescription>Una mirada al nuevo servicio y su impacto en la comunidad.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Carousel className="w-full" opts={{ loop: true }}>
                        <CarouselContent>
                            {galleryImages.map((image, index) => (
                            <CarouselItem key={index}>
                                <Card>
                                <CardContent className="relative aspect-video p-0">
                                    <Image 
                                        src={`${image.src}?${index}`}
                                        alt={image.alt}
                                        fill
                                        className="rounded-lg object-cover"
                                        data-ai-hint={image.hint}
                                    />
                                </CardContent>
                                </Card>
                            </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
                        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
                    </Carousel>
                </CardContent>
            </Card>
      </div>


       <div className="mx-auto w-full max-w-5xl">
        <Card>
          <CardHeader>
            <CardTitle>Artículos Clave de la Ordenanza</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-start gap-4">
                <FileText className="h-5 w-5 text-primary mt-1" />
                <p><span className="font-bold">Artículo 1:</span> Declara la reestructuración del sistema de transporte como prioritaria y estratégica.</p>
            </div>
             <div className="flex items-start gap-4">
                <FileText className="h-5 w-5 text-primary mt-1" />
                <p><span className="font-bold">Artículo 2:</span> Crea el Programa Municipal de Movilidad Areco (PROMOVAR) para garantizar conexión regular, transporte interno, inclusión y flexibilidad.</p>
            </div>
             <div className="flex items-start gap-4">
                <FileText className="h-5 w-5 text-primary mt-1" />
                <p><span className="font-bold">Artículo 4:</span> Establece frecuencias mínimas: Vagues (6 diarias), Duggan y Villa Lía (4 diarias), y servicio nocturno a Giles.</p>
            </div>
             <div className="flex items-start gap-4">
                <Calendar className="h-5 w-5 text-primary mt-1" />
                <p><span className="font-bold">Artículo 5:</span> Otorga 60 días al Ejecutivo para reglamentar estándares, contrataciones y un plan piloto de 6 meses.</p>
            </div>
          </CardContent>
        </Card>
       </div>

      <div className="mx-auto grid w-full max-w-5xl gap-8 md:grid-cols-2">
        <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Banknote />Tabla Financiera Estimada (Mensual)</CardTitle>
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
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><GanttChart />Cronograma de Implementación (6 meses)</CardTitle>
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
    </main>
  );
}
