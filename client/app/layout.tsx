import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import FooterWrapper from './components/FooterWrapper';
import ScrollToHash from './components/ScrollToHash';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});
//dsadasd

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  title: 'Zyre Pharmaceuticals Corporation',
  description: 'Because Life Matters',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ScrollToHash />
        <Navbar />
        <main className="pt-[120px] bg-white">{children}</main>
        <FooterWrapper />
      </body>
    </html>
  );
}
