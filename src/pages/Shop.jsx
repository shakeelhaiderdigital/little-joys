import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Heart, Minus, Plus, Search, ShoppingBag } from 'lucide-react';
import { categories, products, getCategory, getProduct, formatPrice, bestSellerIds } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductGrid } from '../components/ProductCard';
import { normalizePakistanPhone } from '../utils/phone';

export function PageIntro({ eyebrow, title, description }) {
  return <div className="page-intro"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>;
}

export function EmptyState({ icon: Icon = ShoppingBag, title, description, to = '/shop', action = 'Explore the collection' }) {
  return <div className="empty-state"><div className="empty-icon"><Icon size={30} strokeWidth={1.5} /></div><h2>{title}</h2><p>{description}</p><Link className="button primary" to={to}>{action} <ArrowRight size={17} /></Link></div>;
}

export function CategoriesPage() {
  return <div className="container page-space"><PageIntro eyebrow="The collection" title="Explore Categories" description="Browse thoughtfully selected playthings for every little explorer." />
    <div className="category-grid category-page-grid">{categories.map((category) => <Link className="category-card" key={category.slug} to={`/categories/${category.slug}`}><div className="category-image"><img src={category.image} alt="" /></div><span>{category.name} <ArrowRight size={16} /></span></Link>)}</div>
  </div>;
}

export function CatalogPage({ mode = 'shop' }) {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const category = mode === 'category' ? getCategory(slug) : null;
  const query = params.get('q') || '';
  const filter = params.get('category') || '';
  const sort = params.get('sort') || 'featured';
  const gifts = params.get('collection') === 'gifts';
  const bestSellers = params.get('collection') === 'best-sellers';
  if (mode === 'category' && !category) return <NotFound />;
  let items = products.filter((p) => (!category || p.category === category.slug) && (!filter || p.category === filter));
  if (mode === 'search') {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    items = items.filter((p) => words.every((word) => `${p.name} ${p.keywords} ${p.description} ${getCategory(p.category)?.name}`.toLowerCase().includes(word)));
  }
  if (gifts) items = items.filter((p) => p.category !== 'baby-essentials');
  if (bestSellers) items = items.filter((p) => bestSellerIds.includes(p.id));
  if (sort === 'popular') items = [...items].sort((a, b) => (bestSellerIds.includes(a.id) ? bestSellerIds.indexOf(a.id) : 99) - (bestSellerIds.includes(b.id) ? bestSellerIds.indexOf(b.id) : 99));
  if (sort === 'price-low') items = [...items].sort((a, b) => a.price - b.price);
  if (sort === 'price-high') items = [...items].sort((a, b) => b.price - a.price);
  function changeParam(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  }
  const title = mode === 'search' ? 'Search Results' : category?.name || (gifts ? 'The Gifting Edit' : bestSellers ? 'Best Sellers' : 'Shop All');
  const description = mode === 'search' ? (query ? `Results for “${query}”` : 'Browse the collection or search for a toy.') : category ? `Explore our ${category.name.toLowerCase()} collection.` : gifts ? 'Thoughtful playthings for every little dreamer.' : 'Discover the complete Little Joys demonstration collection.';
  return <div className="container page-space"><PageIntro eyebrow={mode === 'search' ? 'Find a favorite' : 'Little Joys collection'} title={title} description={description} />
    {mode === 'search' && <form className="results-search" action="/search" onSubmit={(e) => { e.preventDefault(); changeParam('q', new FormData(e.currentTarget).get('q').trim()); }}><label className="sr-only" htmlFor="results-query">Search products</label><input id="results-query" name="q" key={query} defaultValue={query} placeholder="Search products" required /><button className="button primary"><Search size={17} /> Search</button></form>}
    <div className="catalog-toolbar"><span>{items.length} {items.length === 1 ? 'product' : 'products'} <span className="demo-label">· Demo catalog</span></span>
      <div className="filters">{mode !== 'category' && <label>Category <select value={filter} onChange={(e) => changeParam('category', e.target.value)}><option value="">All categories</option>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>}
        <label>Sort <select value={sort} onChange={(e) => changeParam('sort', e.target.value)}><option value="featured">Featured</option><option value="popular">Best sellers</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
    </div>
    {items.length ? <ProductGrid items={items} /> : <EmptyState icon={Search} title="No products found" description="Try a different search or browse the full collection." />}
  </div>;
}

export function ProductPage() {
  const { id } = useParams();
  return <ProductDetails key={id} id={id} />;
}

function ProductDetails({ id }) {
  const product = getProduct(id);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { wishlist, toggleWishlist, addToCart } = useStore();
  if (!product) return <NotFound />;
  const saved = wishlist.includes(id);
  const category = getCategory(product.category);
  const images = product.images?.length ? product.images : [product.image];
  return <div className="container page-space"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><Link to={`/categories/${category.slug}`}>{category.name}</Link><span>/</span><span>{product.name}</span></div>
    <div className="detail-grid"><div><div className="detail-image"><img src={images[selectedImage] || images[0]} alt={product.name} /></div>{images.length > 1 && <div className="detail-thumbnails">{images.map((src, index) => <button key={src} onClick={() => setSelectedImage(index)} aria-label={`View image ${index + 1}`} aria-pressed={selectedImage === index}><img src={src} alt="" /></button>)}</div>}</div>
      <div className="detail-copy"><div className="eyebrow">{category.name} · Demo product</div><h1>{product.name}</h1><div className="detail-price">{formatPrice(product.price)}{product.originalPrice && <del className="original-price">{formatPrice(product.originalPrice)}</del>}</div>{product.rating && <p className="demo-rating">{product.rating.value} / 5 · {product.rating.count} demo reviews</p>}<p>{product.description}</p>
        <div className="detail-meta"><span>Age guidance <strong>{product.age}</strong></span><span>Demo availability <strong>{product.stock}</strong></span></div>
        <div className="detail-actions"><Quantity value={quantity} onChange={setQuantity} /><button className="button primary" disabled={product.stock === 'Out of stock'} onClick={() => addToCart(id, quantity)}><ShoppingBag size={18} /> Add to cart</button></div>
        <button className="text-link" onClick={() => toggleWishlist(id)} aria-pressed={saved}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Remove from wishlist' : 'Save to wishlist'}</button>
      </div>
    </div>
    <section className="related"><h2>More to explore</h2><ProductGrid items={products.filter((p) => p.id !== id).slice(0, 4)} /></section>
  </div>;
}

export function Quantity({ value, onChange }) {
  return <div className="quantity"><button onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity"><Minus size={16} /></button><span aria-live="polite">{value}</span><button onClick={() => onChange(value + 1)} disabled={value >= 99} aria-label="Increase quantity"><Plus size={16} /></button></div>;
}

export function WishlistPage() {
  const { wishlist } = useStore();
  return <div className="container page-space"><PageIntro eyebrow="Your collection" title="Wishlist" description="Your saved little favorites, all in one place." />
    {wishlist.length ? <ProductGrid items={wishlist.map(getProduct)} /> : <EmptyState icon={Heart} title="Your wishlist is empty" description="Save a toy you love and it will appear here." />}
  </div>;
}

export function CartPage() {
  const { cart, total, updateQuantity } = useStore();
  return <div className="container page-space"><PageIntro eyebrow="Your shopping bag" title="Shopping Cart" description="Review your selected items before continuing." />
    {cart.length ? <div className="cart-layout"><div className="cart-items">{cart.map(({ id, quantity }) => { const p = getProduct(id); return <article className="cart-item" key={id}><Link to={`/product/${id}`} className="cart-thumb"><img src={p.image} alt={p.name} /></Link><div className="cart-item-info"><Link to={`/product/${id}`} className="product-name">{p.name}</Link><span>{formatPrice(p.price)}</span><Quantity value={quantity} onChange={(q) => updateQuantity(id, q)} /><button className="remove-link" onClick={() => updateQuantity(id, 0)}>Remove</button></div><strong>{formatPrice(p.price * quantity)}</strong></article>; })}</div>
      <aside className="summary"><h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><div className="summary-row total-row"><span>Total</span><strong>{formatPrice(total)}</strong></div><Link className="button primary" to="/checkout">Continue to checkout <ArrowRight size={17} /></Link><p className="form-note">Demonstration checkout only.</p></aside>
    </div> : <EmptyState title="Your cart is empty" description="Explore the collection and add something joyful to your bag." />}
  </div>;
}

export function CheckoutPage() {
  const { cart, total } = useStore();
  const [preview, setPreview] = useState(false);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const phoneMessage = 'Enter a valid Pakistani phone number, such as 0300 1234567 or +92 300 1234567.';
  function submit(event) {
    event.preventDefault();
    const normalized = normalizePakistanPhone(phone);
    if (!normalized) {
      setPhoneError(phoneMessage);
      event.currentTarget.elements.phone.focus();
      return;
    }
    setPhone(normalized);
    setPhoneError('');
    setPreview(true);
  }
  return <div className="container page-space"><PageIntro eyebrow="Storefront demonstration" title="Checkout Demo" description="Preview the checkout experience. No order or payment will be submitted." />
    {!cart.length ? <EmptyState title="Your cart is empty" description="Add a product before previewing checkout." /> : <div className="cart-layout"><section className="checkout-form"><h2>{preview ? 'Preview complete' : 'Contact & delivery details'}</h2>
      {preview ? <><p>Your checkout details were validated for this demo. No order was placed and your details were not sent.</p><button className="button secondary" onClick={() => setPreview(false)}>Return to form</button></> : <form onSubmit={submit}>
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" required value={phone} onChange={(event) => { setPhone(event.target.value); setPhoneError(''); }} onInvalid={() => setPhoneError(phoneMessage)} aria-invalid={Boolean(phoneError)} aria-describedby={phoneError ? 'phone-error' : undefined} /></label>
        {phoneError && <p className="field-error" id="phone-error" role="alert">{phoneMessage}</p>}
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <label>Delivery address<input name="address" autoComplete="street-address" required /></label>
        <label>City<input name="city" autoComplete="address-level2" required /></label>
        <button className="button primary">Preview checkout <ArrowRight size={17} /></button>
      </form>}
    </section><aside className="summary"><h2>Order summary</h2>{cart.map(({ id, quantity }) => { const p = getProduct(id); return <div className="summary-product" key={id}><img src={p.image} alt="" /><div><strong>{p.name}</strong><span>Qty {quantity}</span></div><b>{formatPrice(p.price * quantity)}</b></div>; })}<div className="summary-row total-row"><span>Total</span><strong>{formatPrice(total)}</strong></div><p className="form-note">No payment methods are connected.</p></aside></div>}
  </div>;
}

export function NotFound() {
  return <div className="container page-space"><EmptyState title="Page not found" description="This page may have moved. Explore the collection to find your way back." /></div>;
}
