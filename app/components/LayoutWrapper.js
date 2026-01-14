'use client';

import { usePathname } from 'next/navigation';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

// Routes yang tidak perlu Navbar dan Footer
const noLayoutRoutes = ['/admin', '/undangan'];

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  
  // Check if current route should hide navbar/footer
  const shouldHideLayout = noLayoutRoutes.some(route => pathname.startsWith(route));

  return (
    <AuthProvider>
      <CartProvider>
        {shouldHideLayout ? (
          <main>{children}</main>
        ) : (
          <>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </>
        )}
        <CartDrawer />
      </CartProvider>
    </AuthProvider>
  );
}
