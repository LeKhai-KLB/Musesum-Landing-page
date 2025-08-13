import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Museum - Preserving History, Inspiring Future',
  description: 'Discover centuries of history and culture through our extensive collections, interactive exhibitions, and educational programs.',
  keywords: 'museum, history, culture, exhibitions, artifacts, heritage',
  authors: [{ name: 'Museum Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}