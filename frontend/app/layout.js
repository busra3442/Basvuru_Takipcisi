import './globals.css';

export const metadata = {
  title: 'Başvuru Takipçisi',
  description: 'Staj ve iş başvurularını tek yerden takip et',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}