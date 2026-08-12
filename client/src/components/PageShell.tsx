/* FingPay identity-first page shell: every route shares the supplied logo, restrained navigation, and consistent legal/footer access. */
import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

