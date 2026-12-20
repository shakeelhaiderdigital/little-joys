import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import { CartPage, CatalogPage, CategoriesPage, CheckoutPage, NotFound, ProductPage, WishlistPage } from './pages/Shop';
import { AboutPage, ArticlePage, ContactPage, FaqPage, JournalPage, PolicyPage } from './pages/Information';
import './styles/app.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter><StoreProvider><Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="shop" element={<CatalogPage />} />
    <Route path="categories" element={<CategoriesPage />} />
    <Route path="categories/:slug" element={<CatalogPage mode="category" />} />
    <Route path="product/:id" element={<ProductPage />} />
    <Route path="search" element={<CatalogPage mode="search" />} />
    <Route path="wishlist" element={<WishlistPage />} />
    <Route path="cart" element={<CartPage />} />
    <Route path="checkout" element={<CheckoutPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="faq" element={<FaqPage />} />
    <Route path="journal" element={<JournalPage />} />
    <Route path="journal/:slug" element={<ArticlePage />} />
    <Route path="privacy" element={<PolicyPage type="privacy" />} />
    <Route path="terms" element={<PolicyPage type="terms" />} />
    <Route path="shipping-returns" element={<PolicyPage type="shipping" />} />
    <Route path="*" element={<NotFound />} />
  </Route></Routes></StoreProvider></BrowserRouter>
);
