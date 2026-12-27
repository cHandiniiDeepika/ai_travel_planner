import { ArrowRight, Compass, Map, MapPin, Route, Sparkles, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PhotoAttribution from '../components/PhotoAttribution';
import { destinations, getDestinationImageUrl, getDestinationSlug } from '../data/destinations';
import { featuredItineraries } from '../data/featuredItineraries';

const popularDestinations = [
  { name: 'Kerala', type: 'Nature & backwaters' },
  { name: 'Tirupati', type: 'Sacred journeys' },
  { name: 'Jaipur', type: 'Royal heritage' },
  { name: 'Manali', type: 'Mountain escapes' },
  { name: 'Varanasi', type: 'Culture & river life' },
  { name: 'Goa', type: 'Coastal living' },
];

const travelVibes = [
  { name: 'Spiritual', destination: 'Tirupati' },
  { name: 'Adventure', destination: 'Manali' },
  { name: 'Nature', destination: 'Kerala' },
  { name: 'Heritage', destination: 'Jaipur' },
  { name: 'Beaches', destination: 'Goa' },
  { name: 'Food', to: '/food', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80' },
];

const findDestination = (name) => destinations.find((item) => item.name === name);

export default function HomePage() {
  const navigate = useNavigate();
  const kerala = findDestination('Kerala');
  const heroPhoto = kerala.places.find((place) => place.name === 'Munnar').image;

  return (
    <div className="space-y-16 pb-16">
      <section
        className="travel-hero relative flex min-h-[560px] items-center overflow-hidden rounded-[2rem] text-white shadow-soft md:min-h-[620px]"
        style={{ backgroundImage: `url("${getDestinationImageUrl(heroPhoto)}")` }}
      >
        <div className="relative z-10 grid w-full gap-12 px-6 py-12 sm:px-10 md:px-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-100 backdrop-blur">
              <Compass size={14} />
              India, a world of its own
            </span>
            <h1 className="display-heading mt-6 text-5xl font-bold leading-[1.04] sm:text-6xl lg:text-7xl">
              Find your way to <span className="gradient-text">somewhere beautiful.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
              From Kerala’s quiet backwaters to the Himalayas, discover India and make every day of your trip count.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/plan" className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 font-bold text-emerald-950 shadow-lg transition hover:bg-amber-200">
                Plan your journey
                <ArrowRight size={18} />
              </Link>
              <Link to="/explore" className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20">
                Explore India
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-9 gap-y-4 border-t border-white/25 pt-6">
              <div>
                <div className="text-2xl font-extrabold">28</div>
                <div className="text-xs uppercase tracking-widest text-white/70">States to explore</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold">Curated</div>
                <div className="text-xs uppercase tracking-widest text-white/70">Local experiences</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold">Your pace</div>
                <div className="text-xs uppercase tracking-widest text-white/70">Your kind of journey</div>
              </div>
            </div>
          </div>

          <aside className="hidden justify-self-end lg:block">
            <div className="w-80 rounded-[1.75rem] border border-white/25 bg-white/10 p-5 shadow-2xl backdrop-blur-xl xl:w-96">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white/90">A little Kerala inspiration</span>
                <span className="rounded-full bg-amber-300/20 px-3 py-1 text-xs font-bold text-amber-100">5 days</span>
              </div>
              <img
                src={getDestinationImageUrl(kerala.image)}
                alt="Kerala backwaters"
                className="mt-4 h-52 w-full rounded-2xl object-cover"
              />
              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">Backwaters & tea hills</h2>
                  <p className="mt-1 flex items-center gap-1 text-sm text-white/75"><MapPin size={14} /> Kochi · Munnar · Alleppey</p>
                </div>
                <Link to={`/explore/${getDestinationSlug('Kerala')}`} aria-label="Explore Kerala" className="rounded-full bg-white p-3 text-emerald-950 transition hover:bg-amber-200">
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
        {heroPhoto && typeof heroPhoto === 'object' && (
          <PhotoAttribution attribution={heroPhoto} overlay />
        )}
        <div className="absolute bottom-6 right-7 z-10 hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70 lg:flex">
          <span className="h-px w-8 bg-amber-300" />
          Go a little further
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">A good place to begin</p>
            <h2 className="display-heading mt-2 text-3xl font-bold text-indigo sm:text-4xl">Journeys worth taking</h2>
          </div>
          <Link to="/explore" className="inline-flex items-center gap-2 font-semibold text-moss hover:text-indigo">
            See all destinations <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularDestinations.map((place) => {
            const destination = findDestination(place.name);
            return (
              <div
                key={place.name}
                className="image-card group relative min-h-72 overflow-hidden rounded-[1.65rem] bg-emerald-950"
              >
                <Link to={`/explore/${getDestinationSlug(place.name)}`} className="absolute inset-0">
                  <img
                    src={getDestinationImageUrl(destination.image)}
                    alt={`${place.name} scenery`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#092b31]/90 via-[#092b31]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-200">{place.type}</span>
                    <div className="mt-2 flex items-end justify-between gap-3">
                      <div>
                        <h3 className="display-heading text-3xl font-bold">{place.name}</h3>
                        <p className="mt-1 line-clamp-1 text-sm text-white/75">{destination.description}</p>
                      </div>
                      <span className="rounded-full border border-white/60 p-3 transition group-hover:border-amber-200 group-hover:bg-amber-200 group-hover:text-emerald-950">
                        <ArrowRight size={17} />
                      </span>
                    </div>
                  </div>
                </Link>
                {destination.image && typeof destination.image === 'object' && (
                  <PhotoAttribution attribution={destination.image} overlay />
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Choose your mood</p>
          <h2 className="display-heading mt-2 text-3xl font-bold text-indigo sm:text-4xl">Travel your way</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {travelVibes.map((vibe) => {
            const destination = vibe.destination ? findDestination(vibe.destination) : null;
            const image = destination ? destination.image : vibe.image;
            const href = vibe.to || `/explore/${getDestinationSlug(destination.name)}`;
            return (
              <Link key={vibe.name} to={href} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                <div className="relative h-40 overflow-hidden bg-stone-200">
                  <img
                    src={getDestinationImageUrl(image)}
                    alt={`${vibe.name} travel`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#092b31]/70 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-lg font-bold text-white">{vibe.name}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Ready-made inspiration</p>
            <h2 className="display-heading mt-2 text-3xl font-bold text-indigo sm:text-4xl">Featured journeys</h2>
          </div>
          <Link to="/itineraries" className="inline-flex items-center gap-2 font-semibold text-moss hover:text-indigo">
            Browse trip ideas <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {featuredItineraries.map((item) => {
            const destination = findDestination(item.planningDestination);
            return (
              <article key={item.slug} className="overflow-hidden rounded-[1.65rem] border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                <div className="relative h-52 overflow-hidden bg-stone-200">
                  <Link to={`/itineraries/featured/${item.slug}`} className="group relative block h-full">
                    <img
                      src={getDestinationImageUrl(destination.image)}
                      alt={`${item.title} destination`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-indigo">{item.duration}</span>
                  </Link>
                  {destination.image && typeof destination.image === 'object' && (
                    <PhotoAttribution attribution={destination.image} overlay />
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="display-heading text-2xl font-bold text-indigo">{item.title}</h3>
                    <span className="shrink-0 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-emerald-950">{item.price}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                  <Link to={`/itineraries/featured/${item.slug}`} className="mt-5 inline-flex items-center gap-2 font-bold text-moss hover:text-indigo">
                    View day-by-day itinerary <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className="text-xs text-slate-500">Featured trip costs are sample estimates; verify current prices, access, and transport before travel.</p>
      </section>

      <section className="overflow-hidden rounded-[1.75rem] bg-[#123c46] p-7 text-white shadow-soft md:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200">A journey that fits you</p>
            <h2 className="display-heading mt-2 text-3xl font-bold md:text-4xl">Start with a place. We’ll help with the rest.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
              Choose your dates, travel style, and budget to build a day-by-day plan for your next India trip.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/plan')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 font-bold text-emerald-950 transition hover:bg-amber-200"
          >
            Plan my trip <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          [<Map key="map" size={20} />, 'Tell us what you love', 'Pick the places, pace, and experiences that feel right for you.'],
          [<Sparkles key="sparkles" size={20} />, 'Get a thoughtful plan', 'Explore a day-wise route with budget guidance and local ideas.'],
          [<Star key="star" size={20} />, 'Make it your own', 'Adjust your preferences and discover more of the journey.'],
        ].map(([icon, title, description]) => (
          <article key={title} className="rounded-2xl border border-stone-200 bg-white p-6">
            <span className="inline-flex rounded-xl bg-emerald-50 p-3 text-moss">{icon}</span>
            <h3 className="mt-4 text-lg font-bold text-indigo">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
