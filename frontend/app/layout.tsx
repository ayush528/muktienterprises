import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BottomBar from '@/components/layout/BottomBar';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mukti Enterprises - Quality Plumbing & Hardware',
  description:
    'Your trusted partner for quality plumbing items, fittings, valves and hardware. Book plumber, electrician or request a callback.',
  keywords: 'plumbing, hardware, pipes, fittings, valves, plumber, electrician',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <Header />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <BottomBar />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
