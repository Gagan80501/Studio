'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bone,
  Store,
  MessagesSquare,
  PawPrint,
  Info,
  Mail,
  Dog,
} from 'lucide-react';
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
import { Button } from '@/components/ui/button';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const getTitle = () => {
    switch (pathname) {
      case '/breed-predictor':
        return 'Breed Origins';
      case '/doggo-assistant':
        return 'Forum';
      case '/nutritious-food':
        return 'Nutritious Food';
      case '/marketplace':
        return 'Marketplace';
      case '/about':
        return 'About';
      case '/contact':
        return 'Contact';
      default:
        return 'WoofWise';
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
              <Dog className="h-6 w-6" />
            </Button>
            <h1 className="font-headline text-xl font-bold text-foreground">
              WoofWise
            </h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/nutritious-food'}
                tooltip={{ children: 'Nutritious Food' }}
              >
                <Link href="/nutritious-food">
                  <Bone />
                  <span>Nutritious Food</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/marketplace'}
                tooltip={{ children: 'Marketplace' }}
              >
                <Link href="/marketplace">
                  <Store />
                  <span>Marketplace</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/doggo-assistant'}
                tooltip={{ children: 'Forum' }}
              >
                <Link href="/doggo-assistant">
                  <MessagesSquare />
                  <span>Forum</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/breed-predictor'}
                tooltip={{ children: 'Breed Origins' }}
              >
                <Link href="/breed-predictor">
                  <PawPrint />
                  <span>Breed Origins</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/about'}
                tooltip={{ children: 'About' }}
              >
                <Link href="/about">
                  <Info />
                  <span>About</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/contact'}
                tooltip={{ children: 'Contact' }}
              >
                <Link href="/contact">
                  <Mail />
                  <span>Contact</span>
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
