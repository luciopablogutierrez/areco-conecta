"use client";
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useSidebar } from '@/hooks/use-sidebar-context-only';
import { cn } from '@/lib/utils';

export function AppHeader() {
  const { isMobile } = useSidebar();
  return (
    <header
      className={cn(
        'sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6',
        isMobile && 'pl-14'
      )}
    >
      <div
        className={cn(
          'absolute left-4 top-1/2 -translate-y-1/2',
          !isMobile && 'hidden'
        )}
      >
        <SidebarTrigger />
      </div>
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        {/* Header content can go here */}
      </div>
    </header>
  );
}
