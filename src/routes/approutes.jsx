import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from '../core/Layout';
import Home from '../components/home/home';
import ComingSoon from '../shared/components/ComingSoon';
import ProductPage from '../components/products/ProductPage';
import AboutUs from '../components/about/AboutUs';
import Clients from '../components/clients/Clients';
import GalleryPage from '../components/gallery/GalleryPage';
import ContactPage from '../components/contact/ContactPage';
import QuotePage from '../components/quote/QuotePage';
import Testimonials from '../components/testimonials/Testimonials';
import EspinNanoPage from '../components/espinNano/EspinNanoPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Root Layout Route */}
      <Route path="/" element={<Layout />}>
        {/* Default Landing Page Route */}
        <Route index element={<Home />} />

        {/* Inner Pages - Coming Soon Placeholders */}
        <Route path="about" element={<AboutUs />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="espin-nano" element={<EspinNanoPage />} />
        <Route path="clients" element={<Clients />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="faq" element={<ComingSoon title="Frequently Asked Questions" />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="quote" element={<QuotePage />} />

        {/* Policy & Terms Routes */}
        <Route path="privacy" element={<ComingSoon title="Privacy Policy" />} />
        <Route path="terms" element={<ComingSoon title="Terms & Conditions" />} />

        {/* Fallback Route - Coming Soon */}
        <Route path="*" element={<ComingSoon title="Page Coming Soon" />} />
      </Route>
    </Routes>
  );
}

function ProductsPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const title = searchParams.get('title') || 'Our Products';
  return <ProductPage title={title} />;
}
