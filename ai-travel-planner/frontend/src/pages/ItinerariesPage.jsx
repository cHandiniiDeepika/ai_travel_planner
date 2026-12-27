import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoAttribution from '../components/PhotoAttribution';
import { destinations, getDestinationImageUrl } from '../data/destinations';
import { featuredItineraries } from '../data/featuredItineraries';

export default function ItinerariesPage() {
  return (
    <div className="space-y-8 pb-8">
      <header className="page-banner">
        <p className="page-eyebrow">Thoughtful routes, ready to explore</p>
        <h1 className="page-title">Find your next itinerary</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75 md:text-base">
          Browse sample journeys across India, then open the day-by-day plan or personalize it for your own dates and budget.
        </p>
      </header>

      <section className="grid gap-5 lg:grid-cols-3">
        {featuredItineraries.map((item) => {
          const destination = destinations.find((place) => place.name === item.planningDestination);
          return (
            <article key={item.slug} className="card group overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-56 overflow-hidden bg-stone-200">
                <Link to={`/itineraries/featured/${item.slug}`} className="relative block h-full">
                  <img
                    src={getDestinationImageUrl(destination.image)}
                    alt={`${item.planningDestination} trip`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-indigo">
                    <CalendarDays size={14} /> {item.duration}
                  </span>
                </Link>
                {destination.image && typeof destination.image === 'object' && (
                  <PhotoAttribution attribution={destination.image} overlay />
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="display-heading text-2xl font-bold text-indigo">{item.title}</h2>
                  <span className="shrink-0 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-emerald-950">{item.price}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-moss">
                  <MapPin size={14} /> {item.days.map((day) => day.location).filter((location, index, all) => all.indexOf(location) === index).join(' · ')}
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-stone-100 pt-4">
                  <Link to={`/itineraries/featured/${item.slug}`} className="inline-flex items-center gap-2 rounded-full bg-[#123c46] px-4 py-2.5 text-sm font-bold text-white hover:bg-moss">
                    Open itinerary <ArrowRight size={15} />
                  </Link>
                  <Link to="/plan" state={{ destination: item.planningDestination }} className="rounded-full border border-stone-300 px-4 py-2.5 text-sm font-semibold text-indigo hover:border-moss hover:bg-emerald-50">
                    Personalize
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
      <p className="text-xs text-slate-500">These are sample trip ideas and indicative budgets, not confirmed package prices or bookings.</p>
    </div>
  );
}
