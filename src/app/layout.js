import './globals.css';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070913',
};

export const metadata = {
  title: 'Usama Bin Jafar | Oracle APEX Team Lead & Database Specialist',
  description: 'Senior Oracle APEX Developer & Team Lead with proven experience delivering enterprise ERP, IMS, Laboratory Management Systems (LMS), legacy migrations (Forms 6i/10g & .NET to APEX), and secured Oracle Wallet REST APIs.',
  keywords: [
    'Usama Bin Jafar',
    'Oracle APEX Team Lead',
    'Oracle APEX Developer',
    'Oracle Database Specialist',
    'PL/SQL Developer',
    'ERP Migration',
    'Oracle Forms Migration',
    'Oracle Wallet',
    'ORDS REST APIs',
    'Laboratory Management System LMS'
  ],
  authors: [{ name: 'Usama Bin Jafar' }],
  openGraph: {
    title: 'Usama Bin Jafar | Oracle APEX Team Lead & Database Specialist',
    description: 'Enterprise Oracle APEX Developer delivering ERPs, LMS, PL/SQL engines, and secured RESTful APIs.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Usama Bin Jafar Portfolio',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  );
}
