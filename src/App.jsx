import './App.css';
import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

// Lazy loading pages to improve initial bundle size
const Home = React.lazy(() => import('./pages/Home'));
const AboutUs = React.lazy(() => import('./pages/AboutUs'));
const Services = React.lazy(() => import('./pages/Services'));
const Shop = React.lazy(() => import('./pages/Shop'));

function App() {
  return (
    <div className="bg-[#F4F4F4] min-h-screen text-brand-black selection:bg-brand-gold selection:text-brand-black">
      <Navbar />
      <main>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-bold tracking-widest uppercase text-xs text-brand-black/50">Loading...</div>}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<AboutUs />} />
            <Route path='/services' element={<Services />} />
            <Route path='/shop' element={<Shop />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;