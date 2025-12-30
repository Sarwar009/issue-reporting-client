import Footer from '../components/Footer';
import Header from '../components/Header';
import './globals.css';

export const metadata = {
  title: 'Issue Reporting System',
  description: 'A system for reporting and managing issues',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}