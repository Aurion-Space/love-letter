import { useState } from 'react';
import Icon from './Icons';

function ShareModal({ shareUrl, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleShare = async () => {
    if (!navigator.share) {
      await handleCopyLink();
      return;
    }

    try {
      await navigator.share({
        title: 'A private letter for you',
        text: 'Someone wrote you a private letter.',
        url: shareUrl,
      });
    } catch (err) {
      if (err.name !== 'AbortError') console.error('Share failed:', err);
    }
  };

  const shareOptions = [
    { name: copied ? 'Copied' : 'Copy link', icon: copied ? 'check' : 'copy', onClick: handleCopyLink },
    { name: 'Device share', icon: 'share', onClick: handleShare },
    {
      name: 'Email',
      icon: 'mail',
      onClick: () => window.open(`mailto:?subject=A private letter for you&body=Open your letter: ${encodeURIComponent(shareUrl)}`),
    },
    {
      name: 'WhatsApp',
      icon: 'link',
      onClick: () => window.open(`https://wa.me/?text=${encodeURIComponent(`I wrote you a private letter: ${shareUrl}`)}`),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm">
      <div className="surface-panel w-full max-w-md overflow-hidden">
        <div className="border-b border-ink/10 p-6">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-rose/20 text-rose-dark">
            <Icon name="share" className="h-5 w-5" />
          </div>
          <h2 className="font-display text-4xl font-bold text-ink">Send the feeling</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Choose the way that feels closest to how you would hand it to them.</p>
        </div>

        <div className="p-6">
          <label htmlFor="modal-share-url" className="field-label">Little love link</label>
          <div className="mt-2 flex gap-2">
            <input id="modal-share-url" type="text" value={shareUrl} readOnly className="text-input min-w-0 flex-1 font-typewriter text-xs" />
            <button type="button" onClick={handleCopyLink} className="icon-button" aria-label="Copy share link">
              <Icon name={copied ? 'check' : 'copy'} className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {shareOptions.map((option) => (
              <button key={option.name} type="button" onClick={option.onClick} className="share-option">
                <Icon name={option.icon} className="h-5 w-5" />
                <span>{option.name}</span>
              </button>
            ))}
          </div>

          <button type="button" onClick={onClose} className="btn-secondary mt-5 w-full justify-center">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShareModal;
