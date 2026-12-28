import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AgeGate from '@/components/AgeGate';

export const metadata: Metadata = {
  title: { default: 'Nelvo Peptides | Research Supply', template: '%s | Nelvo Peptides' },
  description: 'A research-use-only catalogue and information hub for laboratory research supply.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div className="announcement">RESEARCH USE ONLY <span>·</span> NOT FOR HUMAN OR ANIMAL CONSUMPTION</div><Header/><main>{children}</main><Footer/><AgeGate/></body></html>;
}
