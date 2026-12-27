import { ArrowLeft, ArrowRight, CalendarDays, MapPin, Utensils } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import PhotoAttribution from '../components/PhotoAttribution';
import { destinations, getDestinationImageUrl, getDestinationSlug } from '../data/destinations';

export default function DestinationPage() {
  const { destinationSlug } = useParams();
  const destination = destinations.find(
    (item) => getDestinationSlug(item.name) === destinationSlug,
  );

  if (!destination) {
    return (
      <section className="card p-8">
        <h1 className="text-2xl font-extrabold text-indigo">Destination not found</h1>
        <p className="mt-2 text-slate-600">Choose a destination from the Explore page.</p>
        <Link to="/explore" className="mt-5 inline-flex items-center gap-2 font-semibold text-moss">
          <ArrowLeft size={18} />
          Back to destinations
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-9 pb-10">
      <Link to="/explore" className="inline-flex items-center gap-2 text-sm font-bold text-moss transition hover:text-indigo">
        <ArrowLeft size={17} />
        Explore all destinations
      </Link>

      <section
        className="travel-hero relative flex min-h-[440px] items-end overflow-hidden rounded-[2rem] text-white shadow-soft md:min-h-[510px]"
        style={{ backgroundImage: `url("${getDestinationImageUrl(destination.image)}")` }}
      >
        <div className="relative z-10 max-w-4xl px-6 pb-9 pt-20 sm:px-10 md:px-14 md:pb-12">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur">
              <MapPin size={15} />
              {destination.state}
            </span>
            <span className="rounded-full border border-amber-200/50 bg-amber-200/15 px-3 py-1.5 text-sm font-semibold text-amber-100 backdrop-blur">
              {destination.category}
            </span>
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200">A journey through</p>
          <h1 className="display-heading mt-2 text-5xl font-bold sm:text-6xl md:text-7xl">{destination.name}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85 md:text-lg">{destination.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/plan"
              state={{ destination: destination.name }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-3 font-bold text-emerald-950 transition hover:bg-amber-200"
            >
              Plan this trip <ArrowRight size={17} />
            </Link>
            <a href="#places-to-visit" className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20">
              Discover famous places
            </a>
          </div>
        </div>
        {destination.image && typeof destination.image === 'object' && (
          <PhotoAttribution attribution={destination.image} overlay />
        )}
      </section>

      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section id="places-to-visit" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">A route to remember</p>
              <h2 className="display-heading mt-2 text-3xl font-bold text-indigo sm:text-4xl">Famous places to visit</h2>
            </div>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
              {destination.places.length} local highlights
            </span>
          </div>
          <p className="max-w-3xl text-sm leading-6 text-slate-600">
            Explore the places that make {destination.name} special. Use them as inspiration, then build a route that fits your dates and travel pace.
          </p>

          <div className="space-y-5">
            {destination.places.map((place, index) => (
              <article key={place.name} className="grid gap-4 sm:grid-cols-[54px_minmax(0,1fr)] sm:gap-5">
                <div className="hidden flex-col items-center sm:flex">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-[#123c46] text-sm font-extrabold text-amber-200 shadow-md">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {index < destination.places.length - 1 && (
                    <span className="my-2 min-h-14 flex-1 border-l-2 border-dashed border-emerald-300" />
                  )}
                </div>

                <div className={`image-card group overflow-hidden rounded-[1.6rem] border border-stone-200 bg-white sm:flex ${index % 2 === 1 ? 'sm:flex-row-reverse' : ''}`}>
                  <figure className="relative min-h-56 overflow-hidden bg-stone-200 sm:min-h-[250px] sm:w-[44%]">
                    <img
                      src={getDestinationImageUrl(place.image)}
                      alt={place.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    {place.image && typeof place.image === 'object' && (
                      <PhotoAttribution attribution={place.image} overlay />
                    )}
                  </figure>
                  <div className="flex flex-1 flex-col justify-center p-5 sm:p-7">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-moss">
                      Stop {String(index + 1).padStart(2, '0')} · {destination.state}
                    </span>
                    <h3 className="display-heading mt-2 text-2xl font-bold text-indigo sm:text-3xl">{place.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{place.description}</p>
                    <Link
                      to="/plan"
                      state={{ destination: destination.name }}
                      className="mt-5 inline-flex items-center gap-2 self-start font-bold text-moss transition hover:gap-3 hover:text-indigo"
                    >
                      Add to a trip plan <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="space-y-4 xl:sticky xl:top-28">
          <section className="rounded-[1.6rem] bg-[#123c46] p-6 text-white shadow-soft">
            <span className="inline-flex rounded-xl bg-white/10 p-3 text-amber-200"><CalendarDays size={22} /></span>
            <h2 className="display-heading mt-4 text-2xl font-bold">Make it your journey</h2>
            <p className="mt-2 text-sm leading-6 text-white/75">
              Set your dates, group size, and budget to create a day-by-day {destination.name} trip.
            </p>
            <Link
              to="/plan"
              state={{ destination: destination.name }}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 px-4 py-3 font-bold text-emerald-950 transition hover:bg-amber-200"
            >
              Plan a trip <ArrowRight size={17} />
            </Link>
          </section>
          <section className="rounded-[1.6rem] border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-indigo">Local guides</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Keep discovering after your sightseeing route.</p>
            <div className="mt-4 grid gap-2">
              <Link to={`/food?state=${encodeURIComponent(destination.state)}`} className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-moss transition hover:bg-emerald-100">
                <Utensils size={17} /> Taste local food
              </Link>
              <Link to={`/stays?state=${encodeURIComponent(destination.state)}`} className="inline-flex items-center gap-2 rounded-xl bg-stone-50 px-4 py-3 text-sm font-bold text-indigo transition hover:bg-stone-100">
                <MapPin size={17} /> Find a place to stay
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
