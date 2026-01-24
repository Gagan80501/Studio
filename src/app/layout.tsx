import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { cn } from '@/lib/utils';
import { UserProvider } from '@/hooks/use-user';
import { CartProvider } from '@/hooks/use-cart';

export const metadata: Metadata = {
  title: 'WoofWise',
  description: 'Nutritious food, marketplace, and more for your dog.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;0,700;1,400&family=Belleza&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <UserProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </UserProvider>
        <Toaster />
      </body>
    </html>
  );
}
