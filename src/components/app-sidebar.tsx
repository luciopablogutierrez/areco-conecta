'use client';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Bus,
  LayoutDashboard,
  CalendarPlus,
  Sparkles,
  MessageSquare,
  Info,
  Newspaper,
} from 'lucide-react';
import Link from 'next/link';
import { useSidebar } from '@/hooks/use-sidebar-context-only';

const links = [
  {
    href: '/',
    label: 'Dashboard',
    icon: <LayoutDashboard />,
    id: 'tour-sidebar-dashboard'
  },
  {
    href: '/schedule',
    label: 'Programar Viaje',
    icon: <CalendarPlus />,
    id: 'tour-sidebar-schedule'
  },
  {
    href: '/suggestions',
    label: 'Sugerencias IA',
    icon: <Sparkles />,
    id: 'tour-sidebar-suggestions'
  },
  {
    href: '/news',
    label: 'Noticias',
    icon: <Newspaper />,
    id: 'tour-sidebar-news'
  },
  {
    href: '/about',
    label: 'Sobre PROMOVAR',
    icon: <Info />,
    id: 'tour-sidebar-about'
  },
  {
    href: '/feedback',
    label: 'Comentarios',
    icon: <MessageSquare />,
    id: 'tour-sidebar-feedback'
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  return (
    <>
      <SidebarHeader className="my-2">
        <div id="tour-sidebar-header" className="flex items-center gap-2 justify-center">
          <Bus className="h-8 w-8 text-primary" />
          {state === 'expanded' && (
            <h1 className="text-2xl font-bold text-foreground font-headline">
              Areco Conecta
            </h1>
          )}
        </div>
      </SidebarHeader>
      <SidebarMenu className="px-4">
        {links.map((link) => (
          <SidebarMenuItem key={link.href} id={link.id}>
            <Link href={link.href} passHref legacyBehavior>
              <SidebarMenuButton
                isActive={pathname === link.href}
                tooltip={{ children: link.label }}
              >
                {link.icon}
                <span>{link.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </>
  );
}
