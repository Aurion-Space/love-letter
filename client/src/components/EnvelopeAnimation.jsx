import { useEffect, useState } from 'react';
import Icon from './Icons';

function EnvelopeAnimation({ letter, onComplete }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const openTimer = setTimeout(() => setOpen(true), 350);
    const completeTimer = setTimeout(() => onComplete?.(), 1700);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="text-center">
      <div className={`envelope-visual ${open ? 'is-open' : ''}`} aria-hidden="true">
        <div className="envelope-back" />
        <div className="envelope-note">
          <p>{letter?.recipient_name ? `For ${letter.recipient_name}` : 'A private letter'}</p>
        </div>
        <div className="envelope-front" />
        <div className="envelope-flap-modern" />
        <div className="envelope-seal">
          <Icon name="heart" className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-8 text-sm font-semibold uppercase text-rose-dark">Opening</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">A letter is unfolding.</h1>
    </div>
  );
}

export default EnvelopeAnimation;
