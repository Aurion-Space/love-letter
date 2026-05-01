import { useEffect, useState } from 'react';
import TypewriterText from './TypewriterText';

function LetterDisplay({ content, recipientName, showTypewriter = false }) {
  const [isRevealed, setIsRevealed] = useState(!showTypewriter);

  useEffect(() => {
    if (showTypewriter) setIsRevealed(false);
  }, [showTypewriter]);

  return (
    <article className="letter-sheet mx-auto p-6 sm:p-10">
      <header className="mb-8 border-b border-ink/10 pb-6">
        <p className="text-sm font-semibold uppercase text-muted">A private letter</p>
        {recipientName && (
          <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-ink">
            For {recipientName}
          </h2>
        )}
      </header>

      <div className="min-h-56 whitespace-pre-wrap font-typewriter text-base leading-8 text-ink">
        {showTypewriter && !isRevealed ? (
          <TypewriterText text={content} speed={28} onComplete={() => setIsRevealed(true)} />
        ) : (
          content
        )}
      </div>

      <footer className="mt-10 border-t border-ink/10 pt-6 text-right">
        <p className="font-display text-2xl text-muted">With all my heart</p>
      </footer>
    </article>
  );
}

export default LetterDisplay;
