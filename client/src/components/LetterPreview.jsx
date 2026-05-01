function LetterPreview({ content, recipientName, className = '' }) {
  return (
    <article className={`letter-sheet p-6 sm:p-8 ${className}`}>
      {recipientName && (
        <header className="mb-7 border-b border-ink/10 pb-5">
          <p className="text-sm font-semibold uppercase text-muted">For</p>
          <h3 className="mt-1 font-display text-3xl font-semibold text-ink">{recipientName}</h3>
        </header>
      )}
      <p className="whitespace-pre-wrap font-typewriter text-sm leading-7 text-ink">{content}</p>
      <footer className="mt-9 border-t border-ink/10 pt-5 text-right font-display text-xl text-muted">
        With all my heart
      </footer>
    </article>
  );
}

export default LetterPreview;
