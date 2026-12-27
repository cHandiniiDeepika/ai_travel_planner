import { ArrowLeft, CalendarDays, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { featuredItineraries } from '../data/featuredItineraries';

export default function FeaturedItineraryPage() {
  const { itinerarySlug } = useParams();
  const itinerary = featuredItineraries.find((item) => item.slug === itinerarySlug);

  if (!itinerary) {
    return (
      <section className="card p-8">
        <h1 className="text-2xl font-extrabold text-indigo">Itinerary not found</h1>
        <p className="mt-2 text-slate-600">Choose one of the featured itineraries from the home page.</p>
        <Link to="/" className="mt-5 inline-flex items-center gap-2 font-semibold text-moss">
          <ArrowLeft size={18} />
          Back to home
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <Link to="/" className="inline-flex items-center gap-2 font-semibold text-moss hover:text-indigo">
        <ArrowLeft size={18} />
        Featured itineraries
      </Link>

      <header className="page-banner">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-white">
          <CalendarDays size={16} />
          {itinerary.duration}
        </span>
        <h1 className="page-title mt-4">{itinerary.title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75 md:text-base">{itinerary.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
          <span className="inline-flex items-center gap-2 font-semibold text-white/90">
            <MapPin size={16} />
            {itinerary.days.map((day) => day.location).filter((location, index, all) => all.indexOf(location) === index).join(' · ')}
          </span>
          <span className="font-semibold text-amber-200">Estimated trip budget: {itinerary.price}</span>
        </div>
        <Link
          to="/plan"
          state={{ destination: itinerary.planningDestination }}
          className="mt-6 inline-flex rounded-full bg-amber-300 px-5 py-3 text-sm font-bold text-emerald-950 hover:bg-amber-200"
        >
          Personalize this trip
        </Link>
      </header>

      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-indigo">Day-by-day itinerary</h2>
          <p className="mt-1 text-sm text-slate-600">A sample schedule to help you plan; adjust travel times and opening hours before your trip.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {itinerary.days.map((day, index) => (
            <article key={day.title} className="card border-l-4 border-l-amber-300 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-[#123c46] px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-200">
                  Day {index + 1}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500">
                  <MapPin size={15} />
                  {day.location}
                </span>
              </div>
              <h3 className="display-heading mt-4 text-2xl font-bold text-indigo">{day.title}</h3>
              <ol className="mt-4 space-y-3">
                {day.stops.map((stop, stopIndex) => (
                  <li key={stop} className="flex gap-3 text-sm leading-6 text-slate-600">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-100 text-xs font-bold text-indigo">
                      {stopIndex + 1}
                    </span>
                    {stop}
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{day.note}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="text-xs text-slate-500">
        Prices and schedules are indicative examples. Confirm transport, attraction access, and current local guidance before booking.
      </p>
    </div>
  );
}
