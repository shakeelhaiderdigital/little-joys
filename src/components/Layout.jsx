import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, Menu, Search, ShoppingBag, Sparkles, UserRound, X } from 'lucide-react';
import { announcement, whatsappContact } from '../data/site';
import { useStore } from '../context/StoreContext';
import WhatsAppContact from './WhatsAppContact';

export function Wordmark({ footer = false }) {
  return <Link className={`wordmark${footer ? ' wordmark-footer' : ''}`} to="/" aria-label="Little Joys home">Little <span>Joys<span className="wordmark-dot">.</span></span></Link>;
}

export function Modal({ title, onClose, children, drawer = false }) {
  const ref = useRef(null);
  const headingId = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} aria-labelledby={headingId} className={`modal${drawer ? ' drawer' : ''}`} onClose={onClose} onClick={(event) => { if (event.target === ref.current) onClose(); }}>
    <div className="modal-inner">
      <div className="modal-heading"><h2 id={headingId}>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close"><X size={22} /></button></div>
      {children}
    </div>
  </dialog>;
}

const links = [['Home', '/'], ['Shop', '/shop'], ['Categories', '/categories'], ['About Us', '/about'], ['Blog', '/journal'], ['Contact', '/contact']];

function Header() {
  const { cartCount, wishlist } = useStore();
  const [panel, setPanel] = useState('');
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  function search(event) {
    event.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    setPanel('');
  }
  return <>
    <div className="announcement"><Sparkles size={14} aria-hidden="true" /><span>{announcement}</span></div>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-menu-button" onClick={() => setPanel('menu')} aria-label="Open navigation"><Menu size={24} /></button>
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <form className="header-search" onSubmit={search} role="search">
            <input aria-label="Search products" placeholder="Search toys..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button aria-label="Submit search"><Search size={18} /></button>
          </form>
          <button className="icon-button mobile-search-button" onClick={() => setPanel('search')} aria-label="Open search"><Search size={22} /></button>
          <button className="icon-button account-button" onClick={() => setPanel('account')} aria-label="Account"><UserRound size={23} /></button>
          <Link className="icon-button" to="/wishlist" aria-label={`Wishlist${wishlist.length ? `, ${wishlist.length} items` : ''}`}><Heart size={23} /></Link>
          <Link className="icon-button cart-link" to="/cart" aria-label={`Cart, ${cartCount} items`}><ShoppingBag size={23} /><span className="cart-count">{cartCount}</span></Link>
        </div>
      </div>
    </header>
    {panel === 'menu' && <Modal title="Menu" drawer onClose={() => setPanel('')}>
      <nav className="drawer-nav" aria-label="Mobile navigation">
        {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setPanel('')}>{label}<ArrowRight size={18} /></NavLink>)}
      </nav>
      <button className="text-link drawer-account" onClick={() => setPanel('account')}><UserRound size={18} /> Account</button>
    </Modal>}
    {panel === 'search' && <Modal title="Search Little Joys" onClose={() => setPanel('')}>
      <form className="modal-search" onSubmit={search}><input autoFocus aria-label="Search products" placeholder="Search toys and more" value={query} onChange={(e) => setQuery(e.target.value)} required /><button className="button primary">Search <Search size={17} /></button></form>
    </Modal>}
    {panel === 'account' && <Modal title="Your account" onClose={() => setPanel('')}>
      <p className="muted">Account sign-in is not connected in this storefront demonstration.</p>
      <Link className="button primary" to="/wishlist" onClick={() => setPanel('')}>View your wishlist <ArrowRight size={17} /></Link>
    </Modal>}
    <span className="sr-only">Current page {location.pathname}</span>
  </>;
}

function Footer() {
  const whatsappUrl = `https://wa.me/${whatsappContact.number}?text=${encodeURIComponent(whatsappContact.greeting)}`;
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand"><Wordmark footer /><p>A little more joy in every moment.</p></div>
      <div className="footer-group"><h3>Shop</h3><Link to="/shop">Shop all</Link><Link to="/categories">Toys</Link><Link to="/categories/baby-essentials">Baby products</Link><Link to="/shop?collection=gifts">Gifts</Link></div>
      <div className="footer-group"><h3>Customer care</h3><Link to="/contact">Contact us</Link><Link to="/faq">FAQs</Link><Link to="/shipping-returns">Shipping & returns</Link></div>
      <div className="footer-group"><h3>Get in touch</h3><a className="footer-contact" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowRight size={15} /></a></div>
      <nav className="footer-mobile-nav" aria-label="Footer navigation">
        <Link to="/shop">Shop <ArrowRight size={17} /></Link>
        <Link to="/faq">Customer Care <ArrowRight size={17} /></Link>
        <Link to="/contact">Get in Touch <ArrowRight size={17} /></Link>
      </nav>
    </div>
    <div className="footer-bottom"><div className="container"><nav aria-label="Legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms &amp; Conditions</Link></nav><span>© {new Date().getFullYear()} Little Joys</span></div></div>
  </footer>;
}

export default function Layout() {
  const { pathname } = useLocation();
  const { notice } = useStore();
  const contactInFlow = pathname === '/cart' || pathname === '/checkout';
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content"><Outlet /></main>
    <WhatsAppContact inFlow={contactInFlow} /><Footer />
    <div className={`toast${notice ? ' visible' : ''}${contactInFlow ? '' : ' toast-with-contact'}`} role="status" aria-live="polite">{notice}</div>
  </>;
}

export function SectionHeading({ eyebrow, title, description, action, to }) {
  return <div className="section-heading"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2>{description && <p>{description}</p>}</div>
    {action && <Link className="text-link" to={to}>{action} <ArrowRight size={17} /></Link>}
  </div>;
}
