import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { formatPrice, getCategory } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const saved = wishlist.includes(product.id);
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <button className={`save-button${saved ? ' saved' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label={`${saved ? 'Remove' : 'Add'} ${product.name} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved}><Heart size={19} fill={saved ? 'currentColor' : 'none'} /></button>
    </div>
    <div className="product-info">
      <span className="product-category">{getCategory(product.category)?.name}</span>
      <Link className="product-name" to={`/product/${product.id}`}>{product.name}</Link>
      {product.rating && <span className="demo-rating">{product.rating.value} / 5 · {product.rating.count} demo reviews</span>}
      <div className="product-bottom"><div><strong>{formatPrice(product.price)}</strong>{product.originalPrice && <del className="original-price">{formatPrice(product.originalPrice)}</del>}</div><button className="add-small" disabled={product.stock === 'Out of stock'} onClick={() => addToCart(product.id)} aria-label={`Add ${product.name} to cart`}><Plus size={18} /> <span>Add</span></button></div>
    </div>
  </article>;
}

export function ProductGrid({ items }) {
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
