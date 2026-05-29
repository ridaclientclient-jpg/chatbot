import './globals.css';
import type { Metadata } from 'next';
import { NavBar } from '../components/NavBar';

export const metadata: Metadata = {
  title: 'Chatt SaaS | Panel Administrativo',
  description: 'Plataforma SaaS para chatbots empresariales con WhatsApp Business e IA.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
