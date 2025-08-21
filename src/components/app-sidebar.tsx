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
} from 'lucide-react';
import Link from 'next/link';
import { useSidebar } from '@/hooks/use-sidebar-context-only';

const links = [
  {
    href: '/',
    label: 'Dashboard',
    icon: <LayoutDashboard />,
  },
  {
    href: '/schedule',
    label: 'Programar Viaje',
    icon: <CalendarPlus />,
  },
  {
    href: '/suggestions',
    label: 'Sugerencias IA',
    icon: <Sparkles />,
  },
    {
    href: '/about',
    label: 'Sobre PROMOVAR',
    icon: <Info />,
  },
  {
    href: '/feedback',
    label: 'Comentarios',
    icon: <MessageSquare />,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  return (
    <>
      <SidebarHeader className="my-2">
        <div className="flex items-center gap-2 justify-center">
          <Bus className="h-8 w-8 text-primary" />
          {state === 'expanded' && (
            <h1 className="text-2xl font-bold text-primary-foreground font-headline">
              Areco Conecta
            </h1>
          )}
        </div>
      </SidebarHeader>
      <SidebarMenu className="px-4">
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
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

    