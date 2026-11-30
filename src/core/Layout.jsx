import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { Clients, FloatingCTA } from '../shared/components/home/Home';

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Shared Site Header */}
      <Header />
      
      {/* Route Outlet for dynamic pages (e.g. Home) */}
      <main className="flex-grow">
        <Outlet />
      </main>
      
      {pathname.endsWith('/clients') ? null : <Clients />}
      
      {/* Shared Site Footer */}
      <Footer />

      {/* Floating WhatsApp CTA on all pages */}
      <FloatingCTA />
    </div>
  );
}
