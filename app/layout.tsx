import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { RateProvider } from '@/lib/rate-context';
import { AuthProvider } from '@/lib/auth-context';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Kingscab — Premium Car Service in Nigeria',
  description: 'Executive car rental and ride service across Lagos and Nigeria.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          <RateProvider>{children}</RateProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
