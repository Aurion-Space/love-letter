import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EnvelopeAnimation from '../components/EnvelopeAnimation';
import LetterDisplay from '../components/LetterDisplay';
import Icon from '../components/Icons';
import { getLetter } from '../utils/api';

function LetterViewer() {
  const { id } = useParams();
  const [letter, setLetter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lockedDate, setLockedDate] = useState(null);
  const [showAnimation, setShowAnimation] = useState(true);

  useEffect(() => {
    const fetchLetter = async () => {
      try {
        const data = await getLetter(id);
        setLetter(data);
      } catch (err) {
        if (err.locked && err.scheduled_date) {
          setLockedDate(err.scheduled_date);
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchLetter();
  }, [id]);

  if (loading) {
    return <CenteredState icon="envelope" title="Opening the envelope" />;
  }

  if (lockedDate) {
    const scheduledDate = new Date(lockedDate);
    const timeRemaining = scheduledDate - new Date();

    return (
      <CenteredState
        icon="lock"
        title="This letter is saving its moment"
        message={`It opens on ${scheduledDate.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}. ${formatTimeRemaining(timeRemaining)}`}
        action={<Link to="/" className="btn-secondary">Create your own</Link>}
      />
    );
  }

  if (error) {
    return (
      <CenteredState
        icon="mail"
        title="Letter not found"
        message={error || "This letter does not exist or has been removed."}
        action={<Link to="/" className="btn-primary">Create a letter</Link>}
      />
    );
  }

  if (showAnimation) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <EnvelopeAnimation letter={letter} onComplete={() => setShowAnimation(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen px-5 py-5 sm:px-8">
      <header className="mx-auto flex max-w-4xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-ink">
          <span className="brand-mark">
            <Icon name="envelope" className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold">Love Letters</span>
        </Link>
        <Link to="/write" className="btn-secondary">Write one</Link>
      </header>

      <main className="mx-auto max-w-4xl py-10 lg:py-14">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase text-rose-dark">For you</p>
          <h1 className="font-display text-5xl font-bold text-ink sm:text-6xl">
            Someone thought of you.
          </h1>
        </div>

        <LetterDisplay content={letter.content} recipientName={letter.recipient_name} />

        <div className="mt-8 flex justify-center">
          <Link to="/write" className="btn-primary">
            <Icon name="pen" className="h-5 w-5" />
            Write your own letter
          </Link>
        </div>
      </main>
    </div>
  );
}

function CenteredState({ icon, title, message, action }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="surface-panel max-w-md p-8 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-sage/20 text-sage-dark">
          <Icon name={icon} className="h-6 w-6" />
        </div>
        <h1 className="font-display text-3xl font-semibold leading-tight text-ink">{title}</h1>
        {message && <p className="mt-4 text-sm leading-6 text-muted">{message}</p>}
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    </div>
  );
}

function formatTimeRemaining(milliseconds) {
  if (milliseconds <= 0) return 'Available now.';

  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} remaining.`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} remaining.`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} remaining.`;
  return `${seconds} second${seconds !== 1 ? 's' : ''} remaining.`;
}

export default LetterViewer;
