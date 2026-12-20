import { useState } from 'react';

// Retry the same image once if a request fails, then retain the card's space.
export default function ResilientImage({ src, alt = '', ...props }) {
  const [attempt, setAttempt] = useState(0);
  if (attempt === 2) {
    return <span className="image-unavailable" aria-hidden="true" />;
  }
  const imageSrc = attempt === 1 ? `${src}${src.includes('?') ? '&' : '?'}retry=1` : src;
  return <img {...props} src={imageSrc} alt={alt} onError={() => setAttempt((current) => Math.min(current + 1, 2))} />;
}
