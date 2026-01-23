'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dog, MessageSquare } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const getTitle = () => {
    switch (pathname) {
      case '/breed-predictor':
        return 'Breed Predictor';
      case '/doggo-assistant':
        return 'Doggo Assistant';
      default:
        return 'Breed Reveal';
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
              <Icons.logo className="h-6 w-6" />
            </Button>
            <h1 className="font-headline text-xl font-bold text-foreground">
              Breed Reveal
            </h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/breed-predictor'}
                tooltip={{ children: 'Breed Predictor' }}
              >
                <Link href="/breed-predictor">
                  <Dog />
                  <span>Breed Predictor</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/doggo-assistant'}
                tooltip={{ children: 'Doggo Assistant' }}
              >
                <Link href="/doggo-assistant">
                  <MessageSquare />
                  <span>Doggo Assistant</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 sm:py-2">
          <SidebarTrigger className="md:hidden" />
          <h1 className="font-headline text-2xl font-semibold text-foreground">
            {getTitle()}
          </h1>
        </header>
        <main className="flex flex-1 flex-col overflow-auto p-4 sm:px-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
