import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Pikselogi | Design. Code. Logic.',
  description: 'Crafting Digital Logic. We are a creative digital agency specializing in Brand Strategy, Identity Design, and Digital Experience.',
  keywords: ['digital agency', 'web development', 'UI/UX design', 'brand strategy', 'identity design'],
  authors: [{ name: 'Pikselogi' }],
  openGraph: {
    title: 'Pikselogi | Design. Code. Logic.',
    description: 'Crafting Digital Logic. Your trusted digital partner.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth overflow-x-hidden">
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-deep text-white overflow-x-hidden`}>{children}</body>
    </html>
  );
}
