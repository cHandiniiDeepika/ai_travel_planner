import {
  ArrowRight,
  BedDouble,
  Compass,
  MapPinned,
  Route,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoBanner from '../components/PhotoBanner';
import { getDestinationImageUrl } from '../data/destinations';

const dashboardSections = [
  {
    title: 'Explore destinations',
    description: 'Browse Indian states, discover famous places, and open destination guides.',
    to: '/explore',
    icon: Compass,
    label: 'Explore',
    image: 'photo-1616308913689-cb92c5bea67e',
  },
  {
    title: 'Travel resources',
    description: 'Find food guides, accommodation options, maps, budgets, and trip ideas.',
    to: '/resources',
    icon: BedDouble,
    label: 'Resources',
    image: 'photo-1553062407-98eeb64c6a62',
  },
  {
    title: 'Plan my trip',
    description: 'Build a day-by-day itinerary around your dates, interests, and budget.',
    to: '/plan',
    icon: Sparkles,
    label: 'Trip planner',
    image: 'photo-1526778548025-fa2f459cd5c1',
  },
  {
    title: 'Itinerary ideas',
    description: 'Browse sample routes and featured trip outlines for inspiration.',
    to: '/itineraries',
    icon: Route,
    label: 'Trip ideas',
    image: 'photo-1488646953014-85cb44e25828',
  },
  {
    title: 'Budget planner',
    description: 'Estimate trip costs and compare spending categories.',
    to: '/budget',
    icon: Wallet,
    label: 'Trip budget',
    image: 'photo-1554224155-8d04cb21cd6c',
  },
  {
    title: 'Travel map',
    description: 'View day-wise stops and routes for your planned trip.',
    to: '/map',
    icon: MapPinned,
    label: 'Routes',
    image: 'photo-1504598318550-17eba1008a68',
  },
];

export default function TravelDashboardPage() {
  return (
    <div className="space-y-8">
      <PhotoBanner
        image="photo-1470770841072-f978cf4d019e"
        eyebrow="Your travel workspace"
        title="Where would you like to go?"
        description="Jump straight to Explore, Resources, or your trip-planning tools without searching through long pages."
      >
        <Link to="/plan" className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-3 font-bold text-emerald-950 transition hover:bg-amber-200">
          Start planning <ArrowRight size={18} />
        </Link>
      </PhotoBanner>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dashboardSections.map((section) => {
          const Icon = section.icon;
          return (
            <Link key={section.to} to={section.to} className="card group overflow-hidden p-0 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg">
              <div className="relative h-48 overflow-hidden bg-stone-200">
                <img src={getDestinationImageUrl(section.image)} alt={`${section.title} inspiration`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092b31]/75 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-indigo">{section.label}</span>
                <span className="absolute bottom-4 right-4 rounded-full bg-white/90 p-3 text-moss">
                  <Icon size={20} />
                </span>
              </div>
              <div className="p-5">
                <h2 className="display-heading text-2xl font-bold text-indigo">{section.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{section.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-moss group-hover:text-indigo">
                  Open section <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
