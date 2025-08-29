'use client';
import { useProductTour } from '@/hooks/use-product-tour';
import Joyride, { STATUS, CallBackProps } from 'react-joyride';

const steps = [
  {
    target: '#tour-welcome',
    content: '¡Bienvenido a Areco Conecta! Te mostraremos rápidamente cómo funciona la aplicación.',
    placement: 'center' as const,
  },
  {
    target: '#tour-sidebar-header',
    content: 'Este es el menú principal. Desde aquí puedes navegar a todas las secciones de la aplicación.',
  },
  {
    target: '#tour-sidebar-schedule',
    content: 'Aquí puedes programar tus viajes, seleccionando origen, destino y horario.',
  },
  {
    target: '#tour-sidebar-suggestions',
    content: 'Usa nuestro asistente de IA para obtener sugerencias de rutas optimizadas.',
  },
  {
    target: '#tour-sidebar-news',
    content: 'Consulta las últimas noticias y anuncios sobre el servicio de transporte.',
  },
  {
    target: '#tour-sidebar-about',
    content: 'Conoce más sobre el programa PROMOVAR, su visión y objetivos.',
  },
  {
    target: '#tour-sidebar-feedback',
    content: 'Tu opinión es muy importante. Desde aquí puedes dejarnos tus comentarios y sugerencias.',
  },
  {
    target: '#tour-sidebar-dashboard',
    content: 'Vuelve al panel principal para ver un resumen de todo: rutas, estado de viajes y más.',
  },
];

export default function ProductTour() {
  const { run, setRun, setTourCompleted } = useProductTour();

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];

    if (finishedStatuses.includes(status)) {
      setRun(false);
      setTourCompleted(true);
    }
  };

  return (
    <Joyride
      steps={steps}
      run={run}
      callback={handleJoyrideCallback}
      continuous
      showProgress
      showSkipButton
      locale={{
        back: 'Atrás',
        close: 'Cerrar',
        last: 'Finalizar',
        next: 'Siguiente',
        skip: 'Omitir',
      }}
      styles={{
        options: {
          arrowColor: 'hsl(var(--card))',
          backgroundColor: 'hsl(var(--card))',
          primaryColor: 'hsl(var(--primary))',
          textColor: 'hsl(var(--card-foreground))',
          zIndex: 1000,
        },
        tooltip: {
            borderRadius: 'var(--radius)',
        },
        buttonClose: {
            color: 'hsl(var(--card-foreground))',
        },
      }}
    />
  );
}
