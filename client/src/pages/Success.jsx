import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import QRCodeDisplay from '../components/QRCodeDisplay';
import ShareModal from '../components/ShareModal';
import Icon from '../components/Icons';
import { getLetter } from '../utils/api';

function Success() {
  const { id } = useParams();
  const location = useLocation();
  const [letter, setLetter] = useState(location.state?.letter || null);
  const [loading, setLoading] = useState(!location.state?.letter);
  const [error, setError] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);

  useEffect(() => {
    if (letter) return;

    const fetchLetter = async () => {
      try {
        const data = await getLetter(id);
        setLetter(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLetter();
  }, [id, letter]);

  const shareUrl = useMemo(() => `${window.location.origin}/letter/${id}`, [id]);

  if (loading) {
    return <CenteredState icon="envelope" title="Preparing your share link" />;
  }

  if (error && !letter) {
    return (
      <CenteredState
        icon="mail"
        title="This letter is being shy"
        message={error}
        action={<Link to="/write" className="btn-primary">Write a new letter</Link>}
      />
    );
  }

  const scheduledLabel = letter?.scheduled_date
    ? new Date(letter.scheduled_date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <div className="min-h-screen px-5 py-5 sm:px-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-ink">
          <span className="brand-mark">
            <Icon name="envelope" className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold">Love Letters</span>
        </Link>
        <Link to="/write" className="btn-secondary">New letter</Link>
      </header>

      <main className="mx-auto max-w-6xl py-10 lg:py-14">
        <div className="mb-8 max-w-3xl">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-sage/20 text-sage-dark">
            <Icon name="check" className="h-6 w-6" />
          </div>
          <h1 className="font-display text-5xl font-bold leading-tight text-ink sm:text-6xl">
            Ready to make someone's day.
          </h1>
          <p className="mt-4 text-base leading-7 text-muted">
            Send it quietly, print the QR code, or tuck the link into a message that already feels like you.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="surface-panel p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase text-rose-dark">
                  {letter?.recipient_name ? `For ${letter.recipient_name}` : 'Private letter'}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {letter?.content?.length?.toLocaleString() || 0} characters
                </p>
              </div>
              {scheduledLabel && (
                <div className="inline-flex items-center gap-2 rounded-md bg-brass/20 px-3 py-2 text-sm text-ink">
                  <Icon name="calendar" className="h-4 w-4" />
                  Scheduled
                </div>
              )}
            </div>

            <div className="letter-sheet min-h-64 p-6 sm:p-8">
              <p className="whitespace-pre-wrap font-typewriter text-sm leading-7 text-ink">
                {letter?.content}
              </p>
            </div>

            {scheduledLabel && (
              <p className="mt-4 flex items-center gap-2 text-sm text-muted">
                <Icon name="lock" className="h-4 w-4" />
                Opens on {scheduledLabel}
              </p>
            )}
          </section>

          <aside className="space-y-5">
            <section className="surface-panel p-5 text-center">
              <h2 className="font-display text-3xl font-bold text-ink">A little doorway</h2>
              <div className="mt-5 flex justify-center">
                <QRCodeDisplay data={shareUrl} size={220} />
              </div>
            </section>

            <section className="surface-panel p-5">
              <label className="field-label" htmlFor="share-url">Love letter link</label>
              <div className="mt-2 flex gap-2">
                <input id="share-url" type="text" value={shareUrl} readOnly className="text-input min-w-0 flex-1 font-typewriter text-xs" />
                <button type="button" onClick={() => setShowShareModal(true)} className="icon-button" aria-label="Share letter">
                  <Icon name="share" className="h-5 w-5" />
                </button>
              </div>
              <button type="button" onClick={() => setShowShareModal(true)} className="btn-primary mt-4 w-full">
                <Icon name="share" className="h-5 w-5" />
                Send it with love
              </button>
            </section>
          </aside>
        </div>
      </main>

      {showShareModal && <ShareModal shareUrl={shareUrl} onClose={() => setShowShareModal(false)} />}
    </div>
  );
}

function CenteredState({ icon, title, message, action }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="surface-panel max-w-md p-8 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-rose/20 text-rose-dark">
          <Icon name={icon} className="h-6 w-6" />
        </div>
        <h1 className="font-display text-3xl font-semibold text-ink">{title}</h1>
        {message && <p className="mt-3 text-sm leading-6 text-muted">{message}</p>}
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    </div>
  );
}

export default Success;
