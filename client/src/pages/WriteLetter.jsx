import { Link, useNavigate } from 'react-router-dom';
import LetterForm from '../components/LetterForm';
import Icon from '../components/Icons';
import { useLetter } from '../hooks/useLetter';

function WriteLetter() {
  const navigate = useNavigate();
  const { submitLetter, loading, error } = useLetter();

  const handleSubmit = async (letterData) => {
    try {
      const result = await submitLetter(letterData);
      navigate(`/success/${result.id}`, { state: { letter: result } });
    } catch (err) {
      console.error('Failed to create letter:', err);
    }
  };

  return (
    <div className="min-h-screen px-5 py-5 sm:px-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-ink">
          <Icon name="arrowLeft" className="h-4 w-4" />
          Home
        </Link>
        <div className="flex items-center gap-2 text-sm text-muted">
          <Icon name="lock" className="h-4 w-4" />
          Private by link
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-14">
        <section>
          <p className="mb-3 text-sm font-semibold uppercase text-rose-dark">Write</p>
          <h1 className="font-display text-5xl font-bold leading-tight text-ink sm:text-6xl">
            Put the soft part into words.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Start with what you remember. Add what you hope they feel when they read it.
          </p>

          <div className="mt-8 surface-panel p-5 sm:p-7">
            <LetterForm onSubmit={handleSubmit} loading={loading} error={error} />
          </div>
        </section>

        <aside className="lg:pt-28">
          <div className="surface-panel sticky top-6 p-6">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-rose/20 text-rose-dark">
              <Icon name="heart" className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-bold text-ink">Tiny sparks for the page.</h2>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-muted">
              <li>The first time I knew...</li>
              <li>I still smile when...</li>
              <li>I hope you never forget...</li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default WriteLetter;
