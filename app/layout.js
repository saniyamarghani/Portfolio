import './globals.css';

export const metadata = {
  title: 'Saniya Marghani — Performance Marketing Portfolio',
  description: 'Performance Marketer at T-Rex Agency. 13 months managing Meta and Google Ads across real estate, clinics, e-commerce, and apps.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
