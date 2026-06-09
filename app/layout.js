import './globals.css';

export const metadata = {
  title: 'Typewriter Quotes',
  description: 'Zitate im Schreibmaschinen-Stil – Ausgangslage Modul 347',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
