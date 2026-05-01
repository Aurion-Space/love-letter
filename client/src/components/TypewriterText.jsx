import { useState, useEffect } from 'react';

/**
 * TypewriterText - Displays text with a typewriter animation effect
 */
function TypewriterText({ text, speed = 50, onComplete, className = '' }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        setIsComplete(true);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, onComplete]);

  return (
    <span className={`typewriter-text ${className}`}>
      {displayedText}
      {!isComplete && (
        <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-rose-dark" />
      )}
    </span>
  );
}

export default TypewriterText;
