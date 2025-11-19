import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Box Generator App',
  description: 'Laravel + Next.js Assessment',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}