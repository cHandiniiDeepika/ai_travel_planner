import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoAttribution from '../components/PhotoAttribution';
import { destinations, getDestinationImageUrl, getDestinationSlug } from '../data/destinations';

export default function ExplorePage() {
  const featured = destinations.find((destination) => destination.name === 'Kerala');

  return (
    <div className="space-y-10 pb-10">
      <section
        className="travel-hero relative flex min-h-[360px] items-end overflow-hidden rounded-[2rem] text-white shadow-soft md:min-h-[430px]"
        style={{ backgroundImage: `url("${getDestinationImageUrl(featured.image)}")` }}
      >
        <div className="relative z-10 max-w-3xl px-6 pb-8 pt-24 sm:px-10 md:px-14 md:pb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-amber-100 backdrop-blur">
            <Compass size={15} /> Explore India
          </span>
          <h1 className="display-heading mt-4 text-4xl font-bold sm:text-5xl md:text-6xl">A country full of stories.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">
            Find your next favorite place among India’s states, cities, coastlines, mountains, and heritage.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/80">
            <MapPin size={16} /> {destinations.length} destination guides
          </div>
        </div>
        {featured.image && typeof featured.image === 'object' && (
          <PhotoAttribution attribution={featured.image} overlay />
        )}
      </section>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Find your somewhere</p>
          <h2 className="display-heading mt-2 text-3xl font-bold text-indigo sm:text-4xl">Explore destinations</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Browse the destination cards and open the famous places guide for each state or city.
          </p>
        </div>
        <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
          {destinations.length} guides across India
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {destinations.map((destination) => (
          <article key={destination.name} className="image-card group flex flex-col overflow-hidden rounded-[1.6rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="relative h-56 overflow-hidden bg-stone-200">
              <Link to={`/explore/${getDestinationSlug(destination.name)}`} className="relative block h-full">
                <img
                  src={getDestinationImageUrl(destination.image)}
                  alt={`${destination.name} scenery`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092b31]/75 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-indigo">{destination.category}</span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <div>
                    <h2 className="display-heading text-3xl font-bold">{destination.name}</h2>
                    <span className="mt-1 inline-flex items-center gap-1 text-sm text-white/85">
                      <MapPin size={14} /> {destination.state}
                    </span>
                  </div>
                  <span className="rounded-full border border-white/60 p-3 transition group-hover:border-amber-200 group-hover:bg-amber-200 group-hover:text-emerald-950">
                    <ArrowRight size={17} />
                  </span>
                </div>
              </Link>
              {destination.image && typeof destination.image === 'object' && (
                <PhotoAttribution attribution={destination.image} overlay />
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="flex-1 text-sm leading-6 text-slate-600">{destination.description}</p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {destination.places.length} places to discover
                </span>
                <Link
                  to={`/explore/${getDestinationSlug(destination.name)}`}
                  aria-label={`View famous places in ${destination.name}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#123c46] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
                >
                  Discover places <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
