import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { injectSpeedInsights } from '@vercel/speed-insights';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shirts from './pages/Shirts';
import Dhotis from './pages/Dhotis';
import About from './pages/About';
import Craft from './pages/Craft';
import Collections from './pages/Collections';
import Catalogue from './pages/Catalogue';
import Product from './pages/Product';
import { Retail, Contact, NotFound } from './pages/Info';
import './index.css';

injectSpeedInsights();

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shirts" element={<Shirts />} />
        <Route path="dhotis" element={<Dhotis />} />
        <Route path="collections" element={<Collections />} />
        <Route path="catalogue" element={<Catalogue />} />
        <Route path="product/:code" element={<Product />} />
        <Route path="about" element={<About />} />
        <Route path="craft" element={<Craft />} />
        <Route path="retail" element={<Retail />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
