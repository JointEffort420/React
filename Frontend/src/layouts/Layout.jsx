import React, { useEffect } from 'react'; // Always include react things if you use 'm
import Footer from "../components/Footer"
import Navbar from '../components/NavigationBar';

export default function Layout({ title = "Mock app for react", children }) {
  // Update document title dynamically
  React.useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased flex flex-col">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
        {children}
      </main>

      <Footer />
    </div>
  );
}