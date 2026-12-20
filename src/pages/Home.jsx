import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Gift, Headphones, HeartHandshake, PackageCheck, Sparkles, Star } from 'lucide-react';
import { categories, products, asset } from '../data/catalog';
import { articles } from '../data/journal';
import { reviews } from '../data/site';
import { SectionHeading } from '../components/Layout';
import { ProductGrid } from '../components/ProductCard';
import ResilientImage from '../components/ResilientImage';

function Hero() {
  return <section className="hero">
    <div className="hero-copy">
      <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> Welcome to Little Joys</div>
      <h1>Little Moments.<br /><span>Big Adventures.</span></h1>
      <p>From soft companions to building sets and pretend play, find toys for the way they love to play.</p>
      <div className="hero-actions"><Link className="button primary" to="/shop">Explore Collection <ArrowRight size={18} /></Link><Link className="button secondary" to="/shop?collection=best-sellers">Shop Best Sellers</Link></div>
    </div>
    <div className="hero-photo"><img src={asset('lifestyle')} alt="A child building with wooden toys in a sunlit playroom" fetchPriority="high" /></div>
  </section>;
}

function Categories() {
  return <section className="section category-section"><div className="container">
    <SectionHeading title="Explore Our Categories" description="Browse by the kind of play they love." action="View all categories" to="/categories" />
    <div className="category-grid">{categories.map((category) => <Link className="category-card" key={category.slug} to={`/categories/${category.slug}`}>
      <div className="category-image"><ResilientImage src={category.image} loading="lazy" /></div>
      <span>{category.name} <ArrowRight size={15} /></span>
    </Link>)}</div>
  </div></section>;
}

function Campaigns() {
  return <div className="campaigns container">
    <section className="gift-banner">
      <div className="banner-copy"><div className="eyebrow"><Gift size={15} /> The gifting edit</div><h2>Make Childhood<br />More Special.</h2><p>A teddy for story time or a puzzle to share. Find a gift that fits their interests.</p><Link className="button dark" to="/shop?collection=gifts">Shop Gifts <ArrowRight size={17} /></Link></div>
      <img src={asset('gift-wrap')} alt="Thoughtfully wrapped gifts" loading="lazy" />
    </section>
    <section className="lifestyle-banner">
      <img src={asset('playroom')} alt="Children sharing a quiet moment of play at home" loading="lazy" />
      <div className="banner-copy"><div className="eyebrow"><Sparkles size={15} /> Everyday play</div><h2>Make Every Day a Little More Magical.</h2><p>Build a tower, start a story, take it apart and try again.</p><Link className="button dark" to="/shop">Explore Toys <ArrowRight size={17} /></Link></div>
    </section>
  </div>;
}

const benefits = [[PackageCheck, 'Thoughtful Selection', 'Curated for curious minds'], [HeartHandshake, 'Quality Focus', 'Considered details'], [Headphones, 'Helpful Support', 'Here to help you browse'], [Gift, 'Joyful Experience', 'Gifts and everyday play']];

function Benefits() {
  return <section className="benefits"><div className="container benefits-grid">{benefits.map(([Icon, title, detail]) => <div className="benefit" key={title}><Icon size={27} strokeWidth={1.6} /><div><strong>{title}</strong><span>{detail}</span></div></div>)}</div></section>;
}

function Reviews() {
  const [start, setStart] = useState(0);
  return <section className="section reviews-section"><div className="container">
    <div className="review-heading"><div><div className="eyebrow">Demo reviews</div><h2>Kind Words, Little Joys</h2><p>Sample testimonials for this storefront preview.</p></div>
      <div className="review-controls"><button className="round-button" onClick={() => setStart((start + reviews.length - 1) % reviews.length)} aria-label="Previous reviews"><ArrowLeft size={19} /></button><button className="round-button" onClick={() => setStart((start + 1) % reviews.length)} aria-label="Next reviews"><ArrowRight size={19} /></button></div>
    </div>
    <div className="review-grid">{[0, 1, 2].map((offset) => { const review = reviews[(start + offset) % reviews.length]; return <article className="review-card" key={review[0]}><div className="review-stars" aria-label="Sample five star rating">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" />)}</div><p>{review[0]}</p><span>{review[1]}</span></article>; })}</div>
  </div></section>;
}

export function ArticleCard({ article }) {
  return <article className="article-card"><Link to={`/journal/${article.slug}`} className="article-image" aria-label={`Read ${article.title}`}><ResilientImage src={article.image} loading="lazy" /></Link><div className="article-copy"><span className="product-category">Little Joys Journal</span><h3><Link to={`/journal/${article.slug}`}>{article.title}</Link></h3><p>{article.description}</p><Link className="text-link" to={`/journal/${article.slug}`}>Read more <ArrowRight size={16} /></Link></div></article>;
}

function Newsletter() {
  const [status, setStatus] = useState('');
  function subscribe(event) { event.preventDefault(); setStatus('Email validated. Newsletter signup is a demo and your email was not stored.'); }
  return <section className="newsletter"><div className="container newsletter-inner"><div><div className="eyebrow">Stay in the loop</div><h2>A Little Joy in Your Inbox</h2><p>Get updates on new arrivals, playful ideas, and special collections.</p></div>
    <form onSubmit={subscribe}><div className="newsletter-field"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required onInvalid={() => setStatus('Enter a valid email address to continue.')} onChange={() => setStatus('')} /><button className="button dark" type="submit">Subscribe <ArrowRight size={17} /></button></div><p className="form-note" role="status">{status || 'Demo signup · No email is stored.'}</p></form>
  </div></section>;
}

export default function Home() {
  return <div className="home-page"><Hero /><Categories />
    <section className="section best-section"><div className="container"><SectionHeading title="Loved by Little Explorers" description="A few favorites from our demo toy collection." action="View all products" to="/shop" /><ProductGrid items={products.slice(0, 4)} /></div></section>
    <Campaigns /><Benefits /><Reviews />
    <section className="section journal-section"><div className="container"><SectionHeading title="Little Joys Journal" description="Ideas for choosing toys and making time for play." action="View all articles" to="/journal" /><div className="article-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div></div></section>
    <Newsletter />
  </div>;
}
