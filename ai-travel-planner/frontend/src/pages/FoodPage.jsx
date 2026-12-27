import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PhotoBanner from '../components/PhotoBanner';
import { getDestinationImageUrl } from '../data/destinations';
import { foodGuides, getRecommendedState } from '../data/localRecommendations';
import { readTripDraft } from '../utils/tripDraft';

const foodPhotosByType = [
  { matches: /biryani|pulao/i, image: 'photo-1589302168068-964664d93dc0' },
  { matches: /dosa|pesarattu/i, image: 'photo-1708146464361-5c5ce4f9abb6' },
  { matches: /idli/i, image: 'photo-1668236543090-82eba5ee5976' },
  { matches: /momo|dumpling|thukpa/i, image: 'photo-1563245372-f21724e3856d' },
  { matches: /sweet|thekua|petha|jalebi|pitha|bebinca|mishti doi|chhena poda|puran poli|bal mithai|gulab jamun/i, image: 'photo-1695568180070-8b5acead5cf4' },
  { matches: /snack|kachori|dhokla|chila|dhuska|samosa/i, image: 'photo-1601050690597-df0568f70950' },
  { matches: /curry|saag|kadhi|madra|masor|dalma|chokha|shukto|eromba|bai|saaru|rogan/i, image: 'photo-1585937421612-70a008356fbe' },
  { matches: /fish|mutton|pork|chicken|kebab|meat/i, image: 'photo-1555939594-58d7cb561ad1' },
  { matches: /rice|dal|thali|khichri|meal|churma|bhat|pakhala|galho|zan|bisi bele/i, image: 'photo-1546833999-b9f581a1996d' },
];
const defaultFoodPhoto = 'photo-1504674900247-0877df9cc836';

function getFoodImage(name = '') {
  return foodPhotosByType.find((entry) => entry.matches.test(name))?.image || defaultFoodPhoto;
}

function tripLength(form) {
  if (!form.start_date || !form.end_date) return 3;
  const start = new Date(`${form.start_date}T00:00:00`);
  const end = new Date(`${form.end_date}T00:00:00`);
  const days = Math.round((end - start) / 86400000) + 1;
  return Number.isFinite(days) && days > 0 ? days : 3;
}

export default function FoodPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tripForm] = useState(() => readTripDraft()?.form || {});
  const requestedState = searchParams.get('state');
  const plannedState = getRecommendedState(tripForm.destination);
  const initialState = foodGuides.some((guide) => guide.state === requestedState)
    ? requestedState
    : foodGuides.some((guide) => guide.state === plannedState)
      ? plannedState
      : 'Andhra Pradesh';
  const [selectedState, setSelectedState] = useState(initialState);
  const [budget, setBudget] = useState(Number(tripForm.budget) || 12000);
  const [travelers, setTravelers] = useState(Number(tripForm.travelers) || 2);
  const [days, setDays] = useState(tripLength(tripForm));
  const [diet, setDiet] = useState(tripForm.food_preferences || 'any');

  const guide = foodGuides.find((item) => item.state === selectedState);
  const dailyFoodBudget = Math.floor((budget * 0.18) / Math.max(days, 1) / Math.max(travelers, 1));
  const foods = (guide?.foods || []).filter((item) => {
    if (diet === 'vegan') return item.diet === 'Vegan';
    if (diet === 'vegetarian') return item.diet !== 'Non-vegetarian';
    if (diet === 'non-vegetarian') return item.diet === 'Non-vegetarian';
    return true;
  });

  const updateState = (event) => {
    const nextState = event.target.value;
    setSelectedState(nextState);
    setSearchParams({ state: nextState });
  };

  return (
    <div className="space-y-8">
      <PhotoBanner
        image={getFoodImage(foods[0]?.name || guide?.foods[0]?.name)}
        eyebrow="A taste of the region"
        title={`What to eat in ${selectedState}`}
        description={`Discover well-known local dishes, where to try them, and how their estimated prices fit your trip.${tripForm.destination ? ` Recommendations are matched to your planned destination, ${tripForm.destination}.` : ''}`}
      />

      <section className="card grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-5">
        <label className="text-sm font-medium text-slate-700">
          State or region
          <select value={selectedState} onChange={updateState} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5">
            {foodGuides.map((item) => <option key={item.state} value={item.state}>{item.state}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">
          Total trip budget (₹)
          <input type="number" min="0" value={budget} onChange={(event) => setBudget(Number(event.target.value))} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Trip days
          <input type="number" min="1" value={days} onChange={(event) => setDays(Math.max(1, Number(event.target.value)))} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Travelers
          <input type="number" min="1" value={travelers} onChange={(event) => setTravelers(Math.max(1, Number(event.target.value)))} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Food preference
          <select value={diet} onChange={(event) => setDiet(event.target.value)} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5">
            <option value="any">Any</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="non-vegetarian">Non-vegetarian</option>
          </select>
        </label>
      </section>

      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-white p-5 text-sm text-emerald-950 shadow-sm">
        <span className="font-bold">Your estimated food allowance:</span> about ₹{dailyFoodBudget} per person per day, based on the planner’s 18% food budget allocation.
      </div>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {foods.map((item) => {
          const withinBudget = item.maxPrice <= dailyFoodBudget;
          return (
            <article key={item.name} className="card group overflow-hidden p-0 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
              <div className="relative h-48 overflow-hidden bg-stone-200">
                <img src={getDestinationImageUrl(getFoodImage(item.name))} alt="Regional food inspiration" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092b31]/65 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-moss">Local favorite</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="display-heading text-2xl font-bold text-indigo">{item.name}</h2>
                  <span className="shrink-0 rounded-full bg-stone-100 px-3 py-1 text-xs text-slate-600">{item.diet}</span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
                <div className="mt-4 rounded-2xl bg-stone-50 p-3 text-sm text-slate-600">
                  <span className="font-semibold text-indigo">Where to try:</span> {item.area}
                </div>
                <div className="mt-3 font-semibold text-indigo">₹{item.minPrice}–₹{item.maxPrice} per serving (estimate)</div>
                <div className={`mt-2 text-sm font-semibold ${withinBudget ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {withinBudget ? 'Within your estimated daily food budget' : 'May exceed your estimated daily food budget'}
                </div>
              </div>
            </article>
          );
        })}
        {foods.length === 0 && (
          <p className="card p-6 text-sm text-slate-600">No dishes match this food preference for the selected state.</p>
        )}
      </section>

      <p className="text-xs text-slate-500">
        Menu prices are indicative curated estimates per serving, not live restaurant quotes. Ask about ingredients and preparation when ordering.
      </p>
    </div>
  );
}
