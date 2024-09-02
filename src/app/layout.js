import './globals.css';
import { neue_montreal } from './assets/_fonts';
import Header from '../components/header';
import { Analytics } from '@vercel/analytics/react';
import { about } from './assets/info';

// const montserrat = Montserrat({ subsets: ['latin'] });
export const metadata = {
  title: `${about.landing_page.slider} - Software Developer`,
  description: `${about.landing_page.Silder} ${about.landing_page.description_2}`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={neue_montreal.className}>
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
