import { useMemo, useState } from 'react';
import Icon from './Icons';
import LetterPreview from './LetterPreview';

function LetterForm({ onSubmit, loading, error }) {
  const [content, setContent] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const MAX_CHARS = 10000;
  const charCount = content.length;
  const isValid = content.trim().length > 0 && charCount <= MAX_CHARS;

  const tomorrow = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().split('T')[0];
  }, []);

  const handleKeyDown = (event) => {
    if (event.key !== 'Tab') return;

    event.preventDefault();
    const start = event.target.selectionStart;
    const end = event.target.selectionEnd;
    const nextContent = content.slice(0, start) + '    ' + content.slice(end);
    setContent(nextContent);

    requestAnimationFrame(() => {
      event.target.selectionStart = event.target.selectionEnd = start + 4;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;

    onSubmit({
      content: content.trim(),
      recipient_name: recipientName.trim() || undefined,
      scheduled_date: scheduledDate || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="recipient-name" className="field-label">
          Recipient
        </label>
        <input
          id="recipient-name"
          type="text"
          value={recipientName}
          onChange={(event) => setRecipientName(event.target.value)}
          placeholder="Their name, optional"
          className="text-input"
        />
      </div>

      <div>
        <div className="mb-2 flex items-end justify-between gap-4">
          <label htmlFor="letter-content" className="field-label">
            Letter
          </label>
          <span className={charCount > MAX_CHARS * 0.9 ? 'text-sm text-rose-dark' : 'text-sm text-muted'}>
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()}
          </span>
        </div>
        <textarea
          id="letter-content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Start with the moment you want them to remember..."
          maxLength={MAX_CHARS}
          rows={14}
          className="textarea-input"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
        <div>
          <label htmlFor="scheduled-date" className="field-label">
            Open date
          </label>
          <input
            id="scheduled-date"
            type="date"
            value={scheduledDate}
            onChange={(event) => setScheduledDate(event.target.value)}
            min={tomorrow}
            className="text-input"
          />
        </div>
        <div className="rounded-md border border-ink/10 bg-ivory p-4 text-sm leading-6 text-muted">
          {scheduledDate
            ? `Locked until ${new Date(scheduledDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}.`
            : 'Leave empty if the letter can open immediately.'}
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-rose-dark/20 bg-rose/10 px-4 py-3 text-sm text-rose-dark">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button
          type="button"
          onClick={() => setShowPreview(true)}
          disabled={!content.trim()}
          className="btn-secondary flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Icon name="envelope" className="h-5 w-5" />
          Preview
        </button>
        <button
          type="submit"
          disabled={!isValid || loading}
          className="btn-primary flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-55"
        >
          {loading ? (
            <>
              <span className="loading-dot" />
              Creating
            </>
          ) : (
            <>
              <Icon name="share" className="h-5 w-5" />
              Create share link
            </>
          )}
        </button>
      </div>

      {showPreview && content.trim() && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm">
          <div className="surface-panel max-h-[90vh] w-full max-w-3xl overflow-auto p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-ink">Preview</h2>
              <button type="button" onClick={() => setShowPreview(false)} className="icon-button" aria-label="Close preview">
                <span aria-hidden="true">x</span>
              </button>
            </div>
            <LetterPreview content={content} recipientName={recipientName} />
            <button type="button" onClick={() => setShowPreview(false)} className="btn-secondary mt-5 w-full justify-center">
              Continue editing
            </button>
          </div>
        </div>
      )}
    </form>
  );
}

export default LetterForm;
