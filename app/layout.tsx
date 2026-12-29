import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Eswar Rao — Web Developer & AI / Data Science',
  description: 'Portfolio of Mamidipaka Eswara Rao — web developer and AI & Data Science student building responsive business websites, analytics tools and cloud solutions.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
