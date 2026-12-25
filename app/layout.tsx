import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Dancing_Script } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://beleza.konnexy.com.br'),
  title: 'Bella Nails Atelier | Modelo de site para nail studio',
  description: 'Modelo demonstrativo Konnexy para estúdios de unhas, com catálogo de manicure, alongamento, portfólio e simulação de agendamento. Conteúdo e valores ilustrativos.',
  alternates: { canonical: '/' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Konnexy — Modelos de Sites',
    url: '/',
    title: 'Bella Nails Atelier | Modelo demonstrativo Konnexy',
    description: 'Explore um modelo de página para nail studios, com serviços e simulação de agendamento. Marca e conteúdo ilustrativos.',
    images: [{ url: '/images/hero-nails.jpg', alt: 'Imagem ilustrativa de unhas decoradas no modelo Bella Nails' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bella Nails Atelier | Modelo demonstrativo Konnexy',
    description: 'Modelo de site para nail studios, com serviços e simulação de agendamento.',
    images: ['/images/hero-nails.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable} ${dancing.variable}`}>
      <body>{children}</body>
    </html>
  );
}
