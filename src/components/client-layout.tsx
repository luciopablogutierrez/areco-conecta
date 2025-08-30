'use client';

import { useEffect, useState, type ReactNode } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import ProductTour from '@/components/product-tour';
import { Chatbot } from '@/components/chatbot';

function useHasMounted() {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);
  return hasMounted;
}

export default function ClientLayout({ children }: { children: ReactNode }) {
  const hasMounted = useHasMounted();

  if (!hasMounted) {
    return null;
  }

  return (
    <SidebarProvider>
      <ProductTour />
      <Sidebar>
        <SidebarContent>
          <AppSidebar />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <AppHeader />
        {children}
        <Chatbot />
      </SidebarInset>
    </SidebarProvider>
  );
}
