import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getRecommendedState, getStayOptions, stayGuides } from '../data/localRecommendations';
import { readTripDraft } from '../utils/tripDraft';

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const addDays = (date, days) => {
  const result = new Date(`${date}T00:00:00`);
  result.setDate(result.getDate() + days);
  return formatDate(result);
};

function nightsBetween(checkIn, checkOut) {
  const nights = Math.round(
    (new Date(`${checkOut}T00:00:00`) - new Date(`${checkIn}T00:00:00`)) / 86400000,
  );
  return Number.isFinite(nights) && nights > 0 ? nights : 1;
}

export default function StaysPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tripForm] = useState(() => readTripDraft()?.form || {});
  const requestedState = searchParams.get('state');
  const plannedState = getRecommendedState(tripForm.destination);
  const initialState = stayGuides.some((guide) => guide.state === requestedState)
    ? requestedState
    : stayGuides.some((guide) => guide.state === plannedState)
      ? plannedState
      : 'Andhra Pradesh';
  const tomorrow = addDays(formatDate(new Date()), 1);
  const [selectedState, setSelectedState] = useState(initialState);
  const [budget, setBudget] = useState(Number(tripForm.budget) || 12000);
  const [checkIn, setCheckIn] = useState(tripForm.start_date || tomorrow);
  const [checkOut, setCheckOut] = useState(
    tripForm.end_date && tripForm.end_date > (tripForm.start_date || tomorrow)
      ? tripForm.end_date
      : addDays(tripForm.start_date || tomorrow, 2),
  );
  const [guests, setGuests] = useState(Number(tripForm.travelers) || 2);
  const [rooms, setRooms] = useState(1);
  const [priceOrder, setPriceOrder] = useState('low');
  const [withinBudgetOnly, setWithinBudgetOnly] = useState(false);
  const [selectedStayName, setSelectedStayName] = useState('');

  const options = getStayOptions(selectedState);
  const nights = nightsBetween(checkIn, checkOut);
  const nightlyBudget = Math.floor((budget * 0.3) / nights / rooms);
  const visibleOptions = [...options]
    .sort((first, second) => priceOrder === 'low'
      ? first.nightlyRate - second.nightlyRate
      : second.nightlyRate - first.nightlyRate)
    .filter((option) => !withinBudgetOnly || option.nightlyRate <= nightlyBudget);
  const selectedStay = options.find((option) => option.name === selectedStayName);

  const updateState = (event) => {
    const nextState = event.target.value;
    setSelectedState(nextState);
    setSelectedStayName('');
    setSearchParams({ state: nextState });
  };

  const liveSearchUrl = (option) => {
    const search = new URLSearchParams({
      q: `hotels in ${option.area}, ${selectedState}, ${checkIn} to ${checkOut}, ${guests} guests, ${rooms} room${rooms === 1 ? '' : 's'}`,
    });
    return `https://www.google.com/search?${search.toString()}`;
  };

  return (
    <div className="space-y-8">
      <header className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-soft">
        <div className="page-banner rounded-none border-0 shadow-none">
          <p className="page-eyebrow">Stay somewhere memorable</p>
          <h1 className="page-title">Find a stay in {selectedState}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75 md:text-base">
            Compare example room types, estimate your total, then search live listings for real availability and guest reviews.
            {tripForm.destination && <> Matched to your planned destination, {tripForm.destination}.</>}
          </p>
        </div>
        <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-sm font-medium text-slate-700">
            State or region
            <select value={selectedState} onChange={updateState} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5">
              {stayGuides.map((item) => <option key={item.state} value={item.state}>{item.state}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">
            Check-in
            <input type="date" value={checkIn} onChange={(event) => {
              const nextCheckIn = event.target.value;
              setCheckIn(nextCheckIn);
              if (nextCheckIn && checkOut <= nextCheckIn) setCheckOut(addDays(nextCheckIn, 1));
            }} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Check-out
            <input type="date" min={addDays(checkIn, 1)} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Total trip budget (₹)
            <input type="number" min="0" value={budget} onChange={(event) => setBudget(Math.max(0, Number(event.target.value)))} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Guests
            <input type="number" min="1" value={guests} onChange={(event) => setGuests(Math.max(1, Number(event.target.value)))} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Rooms
            <input type="number" min="1" value={rooms} onChange={(event) => setRooms(Math.max(1, Number(event.target.value)))} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Sort by price
            <select value={priceOrder} onChange={(event) => setPriceOrder(event.target.value)} className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5">
              <option value="low">Lowest to highest</option>
              <option value="high">Highest to lowest</option>
            </select>
          </label>
          <label className="flex items-center gap-3 self-end rounded-2xl border border-stone-200 p-3 text-sm font-medium text-slate-700">
            <input type="checkbox" checked={withinBudgetOnly} onChange={(event) => setWithinBudgetOnly(event.target.checked)} className="h-4 w-4 accent-emerald-800" />
            Show stays within budget
          </label>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="text-sm font-semibold text-emerald-950">Your estimated accommodation allowance</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-900">₹{nightlyBudget.toLocaleString('en-IN')} per room / night</p>
          <p className="mt-1 text-sm text-emerald-900">
            Based on 30% of your trip budget across {nights} night{nights === 1 ? '' : 's'} and {rooms} room{rooms === 1 ? '' : 's'}.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
          <p className="font-semibold">About prices, photos, and reviews</p>
          <p className="mt-1">
            Room photos and prices below are illustrative examples, not specific hotels or live offers. This app does not yet take bookings.
            Use the live search links for current properties, availability, verified guest ratings, taxes, and cancellation rules.
          </p>
        </div>
      </section>

      {selectedStay && (
        <section className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-moss">Your stay shortlist</p>
            <h2 className="mt-1 text-xl font-bold text-indigo">{selectedStay.name} in {selectedStay.area}</h2>
            <p className="mt-1 text-sm text-slate-600">
              Estimated room total: ₹{(selectedStay.nightlyRate * nights * rooms).toLocaleString('en-IN')} for {nights} night{nights === 1 ? '' : 's'} · {rooms} room{rooms === 1 ? '' : 's'}
            </p>
          </div>
          <a href={liveSearchUrl(selectedStay)} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-moss px-5 py-3 text-sm font-semibold text-white hover:bg-indigo">
            Find live rooms and reviews
          </a>
        </section>
      )}

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-indigo">Stay types around {options[0]?.area || selectedState}</h2>
            <p className="mt-1 text-sm text-slate-600">Example room options sorted by your selected price order.</p>
          </div>
          <Link to={`/food?state=${encodeURIComponent(selectedState)}`} className="font-semibold text-moss hover:text-indigo">
            Explore {selectedState} food
          </Link>
        </div>

        {visibleOptions.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-3">
            {visibleOptions.map((option) => {
              const withinBudget = option.nightlyRate <= nightlyBudget;
              const total = option.nightlyRate * nights * rooms;
              return (
                <article key={option.name} className="card flex flex-col overflow-hidden p-0">
                  <figure className="relative h-52 bg-gradient-to-br from-stone-200 via-emerald-100 to-stone-300">
                    <img
                      src={option.image}
                      alt={option.imageAlt}
                      loading="lazy"
                      onError={(event) => { event.currentTarget.style.display = 'none'; }}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-indigo shadow">
                      {option.category}
                    </span>
                    <span className="absolute bottom-2 right-3 rounded bg-black/60 px-2 py-1 text-[11px] text-white">
                      Illustrative room photo
                    </span>
                  </figure>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-indigo">{option.name}</h3>
                      <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${withinBudget ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {withinBudget ? 'Within budget' : 'Over budget'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{option.summary}</p>
                    <p className="mt-4 text-2xl font-extrabold text-moss">
                      ₹{option.nightlyRate.toLocaleString('en-IN')}
                      <span className="text-sm font-medium text-slate-500"> / room / night (estimate)</span>
                    </p>
                    <p className="mt-1 text-sm font-semibold text-indigo">
                      ₹{total.toLocaleString('en-IN')} estimated total before taxes
                    </p>
                    <dl className="mt-4 space-y-3 border-t border-stone-200 pt-4 text-sm">
                      <div>
                        <dt className="font-semibold text-slate-700">Suggested area</dt>
                        <dd className="text-slate-600">{option.area}, {selectedState}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-700">Room details</dt>
                        <dd className="text-slate-600">{option.room}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-700">Amenities</dt>
                        <dd className="text-slate-600">{option.amenities.join(' · ')}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-700">Typical timings</dt>
                        <dd className="text-slate-600">Check-in {option.checkIn} · Check-out {option.checkOut}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-700">Cancellation</dt>
                        <dd className="text-slate-600">{option.cancellation}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-700">Best for</dt>
                        <dd className="text-slate-600">{option.bestFor}</dd>
                      </div>
                    </dl>
                    <p className="mt-4 rounded-xl bg-stone-50 p-3 text-xs leading-5 text-slate-600">
                      No guest rating is assigned to this example stay type. Use live search to read ratings and reviews from actual guests.
                    </p>
                    <div className="mt-auto flex flex-col gap-2 pt-4">
                      <button type="button" onClick={() => setSelectedStayName(option.name)} className="rounded-full border border-moss px-4 py-2.5 text-sm font-semibold text-moss hover:bg-emerald-50">
                        Add this stay type to my shortlist
                      </button>
                      <a href={liveSearchUrl(option)} target="_blank" rel="noreferrer" className="rounded-full bg-moss px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo">
                        Search live hotels & guest ratings
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="card p-6 text-sm text-slate-600">
            No example stay type fits this nightly budget. Increase the accommodation budget or turn off “Show stays within budget” to compare all options.
          </div>
        )}
      </section>

      <p className="text-xs leading-5 text-slate-500">
        Illustrative rates are per room per night and may exclude taxes, meals, and seasonal charges. Room photographs are examples, not photos of a specific hotel.
        Actual hotel prices, ratings, room features, accessibility, and booking terms must be confirmed with the property or booking provider.
      </p>
    </div>
  );
}
