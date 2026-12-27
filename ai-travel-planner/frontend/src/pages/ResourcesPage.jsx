import {
  ArrowRight,
  BedDouble,
  Bot,
  CalendarDays,
  MapPinned,
  Utensils,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoBanner from '../components/PhotoBanner';
import { getDestinationImageUrl } from '../data/destinations';

const resources = [
  {
    title: 'Food guide',
    description: 'Explore famous regional dishes, dietary options, and estimated food prices.',
    to: '/food',
    icon: Utensils,
    detail: 'Local food',
    image: 'photo-1504674900247-0877df9cc836',
  },
  {
    title: 'Hotels and stays',
    description: 'Compare room types, estimated costs, amenities, and links to live hotel searches.',
    to: '/stays',
    icon: BedDouble,
    detail: 'Accommodation',
    image: 'photo-1611892440504-42a792e24d32',
  },
  {
    title: 'Budget planner',
    description: 'Review estimated trip expenses and see how your budget is allocated.',
    to: '/budget',
    icon: Wallet,
    detail: 'Trip costs',
    image: 'photo-1464822759023-fed622ff2c3b',
  },
  {
    title: 'Itinerary ideas',
    description: 'Browse sample routes and featured trip outlines for inspiration.',
    to: '/itineraries',
    icon: CalendarDays,
    detail: 'Trip plans',
    image: 'photo-1488646953014-85cb44e25828',
  },
  {
    title: 'Travel map',
    description: 'See your itinerary stops and travel routes on a map.',
    to: '/map',
    icon: MapPinned,
    detail: 'Routes',
    image: 'photo-1500530855697-b586d89ba3ee',
  },
  {
    title: 'AI travel assistant',
    description: 'Ask for ideas and travel information while planning your trip.',
    to: '/assistant',
    icon: Bot,
    detail: 'Travel help',
    image: 'photo-1470770841072-f978cf4d019e',
  },
];

export default function ResourcesPage() {
  return (
    <div className="space-y-8">
      <PhotoBanner
        image="photo-1488646953014-85cb44e25828"
        eyebrow="Everything for the journey"
        title="Travel resources"
        description="Choose a guide or tool directly. Your trip preferences are used where available to tailor food, stay, budget, and route suggestions."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {resources.map((resource) => {
          const Icon = resource.icon;
          return (
            <Link key={resource.to} to={resource.to} className="card group overflow-hidden p-0 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg">
              <div className="relative h-44 overflow-hidden bg-stone-200">
                <img src={getDestinationImageUrl(resource.image)} alt={`${resource.title} inspiration`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092b31]/75 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-indigo">{resource.detail}</span>
                <span className="absolute bottom-4 right-4 rounded-full bg-white/90 p-3 text-moss">
                  <Icon size={20} />
                </span>
              </div>
              <div className="flex min-h-48 flex-col p-5">
                <h2 className="display-heading text-2xl font-bold text-indigo">{resource.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{resource.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-moss group-hover:text-indigo">
                  Open resource <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
