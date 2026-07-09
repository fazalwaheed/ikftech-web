import type { Metadata } from 'next';
// @ts-expect-error - fontsource CSS imports don't have TypeScript declarations
import '@fontsource/inter/400.css';
// @ts-expect-error - fontsource CSS imports don't have TypeScript declarations
import '@fontsource/inter/500.css';
// @ts-expect-error - fontsource CSS imports don't have TypeScript declarations
import '@fontsource/inter/600.css';
// @ts-expect-error - fontsource CSS imports don't have TypeScript declarations
import '@fontsource/inter/700.css';
// @ts-expect-error - fontsource CSS imports don't have TypeScript declarations
import '@fontsource/manrope/500.css';
// @ts-expect-error - fontsource CSS imports don't have TypeScript declarations
import '@fontsource/manrope/700.css';
// @ts-expect-error - fontsource CSS imports don't have TypeScript declarations
import '@fontsource/manrope/800.css';
// Suppress TypeScript error for side-effect CSS import when no declaration file is present
// @ts-expect-error - local CSS import doesn't need TypeScript declarations
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'IKFTECH | AI-First Digital Engineering & Automation Partner',
  description:
    'IKFTECH designs, engineers, and automates digital products with AI-first workflows — from strategy and UX to full-stack engineering, AI agents, and enterprise scale.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
