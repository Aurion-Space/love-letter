import { Link } from 'react-router-dom';
import Icon from '../components/Icons';

function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3 text-ink">
          <span className="brand-mark">
            <Icon name="envelope" className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold">Love Letters</span>
        </Link>
        <Link to="/write" className="btn-secondary hidden sm:inline-flex">
          Start writing
        </Link>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
          <div className="hero-scene min-h-[78vh] overflow-hidden rounded-lg">
            <div className="flex min-h-[78vh] items-center px-5 py-12 sm:px-10 lg:px-14">
              <div className="max-w-2xl text-white">
                <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase text-white/80">
                  <Icon name="sparkle" className="h-4 w-4" />
                  A softer way to say it
                </p>
                <h1 className="font-display text-6xl font-bold leading-[0.98] sm:text-7xl lg:text-8xl">
                  A little letter with a lot of heart.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">
                  When a quick message is too small, write the words they can keep, revisit, and open at just the right time.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link to="/write" className="btn-primary">
                    <Icon name="pen" className="h-5 w-5" />
                    Write from the heart
                  </Link>
                  <a href="#how-it-works" className="btn-on-photo">
                    Make it special
                  </a>
                </div>
                <div className="love-note-card mt-8 max-w-sm p-4">
                  <p className="text-sm font-semibold uppercase text-rose-dark">Open when</p>
                  <p className="mt-1 font-display text-3xl font-bold leading-tight">
                    you need to remember how loved you are.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto grid max-w-6xl gap-4 px-5 pb-14 sm:px-8 md:grid-cols-3">
          <FeatureCard
            icon="pen"
            title="Write it gently"
            description="A quiet writing space for the memory, apology, promise, or tiny confession."
          />
          <FeatureCard
            icon="calendar"
            title="Save the moment"
            description="Lock it until a birthday, anniversary, or the day they need your words most."
          />
          <FeatureCard
            icon="qr"
            title="Send the feeling"
            description="Share a link or QR code that opens into something personal, not just another chat."
          />
        </section>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <article className="surface-panel p-6">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-sage/20 text-sage-dark">
        <Icon name={icon} className="h-5 w-5" />
      </div>
      <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
    </article>
  );
}

export default Home;
