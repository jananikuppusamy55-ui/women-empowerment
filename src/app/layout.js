import '@/styles/globals.css';
import Providers from '@/components/Providers';

export const metadata = {
  title: 'TN Magalir – Women Welfare Schemes | தமிழ்நாடு மகளிர்',
  description: 'Discover, apply, and track government welfare schemes for women in Tamil Nadu. Find schemes for education, health, marriage, employment, and more.',
  keywords: 'Tamil Nadu, women welfare, government schemes, TN Magalir, பெண்கள் நலத்திட்டங்கள்',
  authors: [{ name: 'Government of Tamil Nadu' }],
  openGraph: {
    title: 'TN Magalir – Women Welfare Schemes',
    description: 'Empowering Women of Tamil Nadu through government welfare schemes',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ta" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#f97316" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🪷</text></svg>" />
      </head>
      <body suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
