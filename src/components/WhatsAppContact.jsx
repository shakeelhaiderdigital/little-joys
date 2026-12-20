import { whatsappContact } from '../data/site';

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none">
    <path d="M20.7 11.6a8.8 8.8 0 0 1-13 7.7L3 20.6l1.3-4.5a8.8 8.8 0 1 1 16.4-4.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M9 7.4c.3-.2.6-.1.8.3l1 2c.1.3 0 .5-.2.8l-.6.7a7.1 7.1 0 0 0 3.1 3.1l.8-.8c.2-.2.5-.3.8-.1l1.9.9c.3.2.4.4.3.8-.3 1.1-1.1 1.7-2.1 1.6-3.9-.5-7.7-4.2-8-7.7-.1-.7.9-1.5 1.2-1.6Z" fill="currentColor" />
  </svg>;
}

export default function WhatsAppContact({ inFlow = false }) {
  const href = `https://wa.me/${whatsappContact.number}?text=${encodeURIComponent(whatsappContact.greeting)}`;
  return <div className={inFlow ? 'whatsapp-inline container' : 'whatsapp-floating'}>
    <a className="whatsapp-link" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp">
      <WhatsAppIcon />
    </a>
  </div>;
}
