import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GalleryPage from './pages/GalleryPage';
import CategoryPage from './pages/CategoryPage';
import BrandPage from './pages/BrandPage';
import ContactPage from './pages/ContactPage';
import ScrollToTop from './components/ScrollToTop';
function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="w-full min-h-screen bg-gray-50 overflow-x-hidden font-sans flex flex-col">
        
        <Navbar />
        
        
        <Routes>
          
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/brands/:slug" element={<BrandPage />} />
          <Route path="/contact" element={<ContactPage />} /> 
        </Routes>

       
        <Footer />
      </div>
    </Router>
  );
}

export default App;