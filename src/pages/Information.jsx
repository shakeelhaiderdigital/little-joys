import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { asset } from '../data/catalog';
import { articles } from '../data/journal';
import { ArticleCard } from './Home';
import { NotFound, PageIntro } from './Shop';

export function AboutPage() {
  return <div className="container page-space"><PageIntro eyebrow="Our story" title="About Little Joys" description="A little more joy in every moment." />
    <div className="story-grid"><img src={asset('playroom')} alt="Children playing together with wooden toys" /><div><div className="eyebrow">The Little Joys idea</div><h2>Made for curious little minds.</h2><p>Little Joys brings toys, baby products, and kids lifestyle pieces together in one thoughtfully curated collection for families in Pakistan.</p><p>Our focus is the joy of discovery. From building blocks to imaginative play, we believe the simplest moments can open up a world of possibilities.</p><Link className="button primary" to="/shop">Explore the collection <ArrowRight size={17} /></Link></div></div>
  </div>;
}

export function ContactPage() {
  const [status, setStatus] = useState('');
  return <div className="container page-space"><PageIntro eyebrow="Customer care" title="Contact Us" description="Have a question about Little Joys? Use this demonstration contact form." />
    <div className="contact-layout"><section className="checkout-form"><h2>Send an inquiry</h2><form onSubmit={(e) => { e.preventDefault(); setStatus('Your inquiry was validated. This demo does not send messages.'); }}>
      <label>Your name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Message<textarea name="message" rows="5" required /></label><button className="button primary">Preview inquiry <ArrowRight size={17} /></button><p className="form-note" role="status">{status || 'Demo form · Messages are not sent.'}</p>
    </form></section><aside className="summary"><h2>Contact details</h2><p>Business contact details will be added once confirmed.</p><Link className="text-link" to="/faq">Browse frequently asked questions <ArrowRight size={16} /></Link></aside></div>
  </div>;
}

const faqs = [
  ['How do I find a toy for a particular age?', 'Open a product page to see its demonstration age guidance. Always check the final product information and supervision guidance before choosing a toy.'],
  ['How does the wishlist work?', 'Select the heart on any product to save it. Your wishlist is kept in this browser when local storage is available.'],
  ['Can I place an order here?', 'This storefront is a demonstration. You can explore the cart and validate the checkout form, but no order or payment is submitted.'],
  ['What are the shipping and return options?', 'Shipping and return details are awaiting confirmation. Visit the shipping and returns page for the current demonstration status.'],
];

export function FaqPage() {
  return <div className="container page-space narrow"><PageIntro eyebrow="Customer care" title="Frequently Asked Questions" description="Helpful answers about browsing the Little Joys demo." />
    <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div><Link className="text-link" to="/contact">Visit contact page <ArrowRight size={17} /></Link>
  </div>;
}

export function JournalPage() {
  return <div className="container page-space"><PageIntro eyebrow="Ideas & inspiration" title="Little Joys Journal" description="Thoughtful reads for happier playtimes." /><div className="article-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div></div>;
}

export function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <NotFound />;
  return <article className="container page-space article-detail"><div className="breadcrumbs"><Link to="/journal">Journal</Link><span>/</span><span>Article</span></div>
    <PageIntro eyebrow="Little Joys Journal" title={article.title} description={article.description} /><img className="article-hero" src={article.image} alt="Children exploring toys during playtime" />
    <div className="article-body">{article.paragraphs.map((p) => <p key={p}>{p}</p>)}<Link className="text-link" to="/journal">Back to journal <ArrowRight size={17} /></Link></div>
  </article>;
}

const policies = {
  privacy: { title: 'Privacy Policy', text: 'A complete privacy policy will be published after the business confirms its data practices. This demonstration stores your cart and wishlist in your browser. Contact and checkout forms do not send your details.' },
  terms: { title: 'Terms & Conditions', text: 'The final terms and conditions are awaiting business review. Product information and prices on this demonstration are sample content. No purchase agreement is created through this storefront.' },
  shipping: { title: 'Shipping & Returns', text: 'Shipping areas, fees, timelines, and return conditions are awaiting confirmation from Little Joys. No shipping or return service is offered through this demonstration.' },
};

export function PolicyPage({ type }) {
  const policy = policies[type];
  return <div className="container page-space narrow"><PageIntro eyebrow="Customer information" title={policy.title} description="Demonstration information · Pending business approval" /><div className="policy-copy"><p>{policy.text}</p><Link className="text-link" to="/contact">Contact us <ArrowRight size={17} /></Link></div></div>;
}
