import { Geist, Geist_Mono } from 'next/font/google';
import { Poppins } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata = {
  title: 'Akademi Dashboard',
  description: 'Akademi school admission dashboard ',
  icons: {
    icon: '/akademi-logo.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}>
        <div className="flex w-full h-full bg-[#F3F4FF]">
          <div className=" min-h-full hidden sm:block min-w-[100px] bg-[#4D44B5] ">
            <Sidebar></Sidebar>
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
