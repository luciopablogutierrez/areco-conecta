import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket, Target, Users, Handshake, Calendar, FileText } from 'lucide-react';

const serviceStructure = [
    {
        icon: <Handshake className="h-8 w-8 text-primary" />,
        title: 'Inversión Mixta (PPP)',
        description: 'El sector privado aporta el vehículo (combi) y su mantenimiento, mientras que el municipio se encarga del pago al chofer y la definición de las rutas y frecuencias.'
    },
    {
        icon: <Rocket className="h-8 w-8 text-primary" />,
        title: 'Modelo Operativo',
        description: 'Se establecen rutas fijas y regulares hacia Villalía, Dugan y Vagues, con 4 a 6 viajes diarios. Además, se ofrece un servicio bajo demanda en horas valle, gestionado por app o teléfono.'
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: 'Beneficios Clave',
        description: 'Mayor frecuencia, eficiencia y cobertura. Reducción de costos para el municipio, y fomento de la inclusión social y la accesibilidad para todos los vecinos.'
    }
]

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
                  Garantizar a todos los vecinos de San Antonio de Areco un servicio de transporte público accesible, inclusivo y eficiente, que conecte de manera regular y frecuente las localidades de Dugan, Vagues y Villa Lía con la ciudad cabecera, constituyendo un derecho básico y un servicio esencial para la comunidad.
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

      <div className="mx-auto grid w-full max-w-5xl gap-2">
        <h2 className="text-2xl font-semibold font-headline">Estructuración del Servicio Propuesto</h2>
        <p className="text-muted-foreground">
         Un modelo innovador basado en la colaboración y la eficiencia.
        </p>
      </div>

       <div className="mx-auto w-full max-w-5xl grid gap-4 md:grid-cols-3">
        {serviceStructure.map((item) => (
            <Card key={item.title}>
                <CardHeader className="items-center text-center">
                    {item.icon}
                    <CardTitle className='pt-2'>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground text-center">{item.description}</p>
                </CardContent>
            </Card>
        ))}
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
                <p><span className="font-bold">Artículo 4:</span> Establece frecuencias mínimas: Vagues (6 diarias), Dugan y Villa Lía (4 diarias), y servicio nocturno a Giles.</p>
            </div>
             <div className="flex items-start gap-4">
                <Calendar className="h-5 w-5 text-primary mt-1" />
                <p><span className="font-bold">Artículo 5:</span> Otorga 60 días al Ejecutivo para reglamentar estándares, contrataciones y un plan piloto de 6 meses.</p>
            </div>
          </CardContent>
        </Card>
       </div>
    </main>
  );
}

    