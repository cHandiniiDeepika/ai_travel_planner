import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PhotoBanner from '../components/PhotoBanner';
import { destinations, getDestinationSlug } from '../data/destinations';
import { readTripDraft, writeTripDraft } from '../utils/tripDraft';

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const defaultStartDate = new Date();
defaultStartDate.setDate(defaultStartDate.getDate() + 1);
const defaultEndDate = new Date(defaultStartDate);
defaultEndDate.setDate(defaultEndDate.getDate() + 2);

const initialForm = {
  start_city: 'Hyderabad',
  destination: 'Tirupati',
  start_date: formatDate(defaultStartDate),
  end_date: formatDate(defaultEndDate),
  travelers: 2,
  budget: 12000,
  travel_style: 'comfortable',
  interests: ['temples', 'food'],
  food_preferences: 'vegetarian',
  transportation: 'train',
  accommodation: 'budget',
  pace: 'balanced',
  requirements: 'Need easy walking routes and vegetarian food nearby.',
};

export default function PlanTripPage() {
  const location = useLocation();
  const [savedDraft] = useState(readTripDraft);
  const [form, setForm] = useState(() => ({ ...initialForm, ...savedDraft?.form }));
  const [interestDraft, setInterestDraft] = useState(() => savedDraft?.interestDraft || '');
  const [result, setResult] = useState(() => savedDraft?.result || null);
  const [isSignedIn] = useState(() => Boolean(localStorage.getItem('travel-planner-token')));
  const [loading, setLoading] = useState(false);
  const selectedDestination = destinations.find((destination) => (
    destination.name.toLowerCase() === form.destination.trim().toLowerCase()
    || destination.state.toLowerCase() === form.destination.trim().toLowerCase()
  )) || destinations.find((destination) => destination.name === 'Tirupati');

  useEffect(() => {
    writeTripDraft({ form, interestDraft, result });
  }, [form, interestDraft, result]);

  useEffect(() => {
    if (location.state?.destination) {
      setForm((current) => ({ ...current, destination: location.state.destination }));
    }
  }, [location.state]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const parseInterests = (value) => value
    .split(',')
    .map((interest) => interest.trim())
    .filter(Boolean);

  const addInterests = (value) => {
    const additions = parseInterests(value);
    if (additions.length) {
      setForm((current) => {
        const existing = new Set(current.interests.map((interest) => interest.toLowerCase()));
        return {
          ...current,
          interests: [
            ...current.interests,
            ...additions.filter((interest) => {
              const normalized = interest.toLowerCase();
              if (existing.has(normalized)) return false;
              existing.add(normalized);
              return true;
            }),
          ],
        };
      });
    }
    setInterestDraft('');
  };

  const parseJsonResponse = async (response) => {
    const text = await response.text();
    if (!text) {
      return {};
    }

    try {
      return JSON.parse(text);
    } catch (error) {
      throw new Error(text || 'The server returned an invalid response.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    const interests = [...form.interests];
    const existingInterests = new Set(interests.map((interest) => interest.toLowerCase()));
    for (const interest of parseInterests(interestDraft)) {
      if (!existingInterests.has(interest.toLowerCase())) {
        interests.push(interest);
        existingInterests.add(interest.toLowerCase());
      }
    }

    try {
      const token = localStorage.getItem('travel-planner-token');
      const response = await fetch('/api/plan-trip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          ...form,
          interests,
          travelers: Number(form.travelers),
          budget: Number(form.budget),
        }),
      });

      const data = await parseJsonResponse(response);
      if (!response.ok) {
        throw new Error(data.detail || data.message || 'Trip planning failed');
      }
      try {
        sessionStorage.setItem('travel-planner-last-plan', JSON.stringify(data));
      } catch (error) {
        console.error('Unable to save the latest plan for the Travel Map.', error);
      }
      setResult(data);
    } catch (error) {
      setResult({ error: error.message || 'Trip planning failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveItinerary = async () => {
    const token = localStorage.getItem('travel-planner-token');
    if (!token) {
      setResult((current) => ({ ...current, saveError: 'Please log in to save an itinerary.' }));
      return;
    }

    try {
      const response = await fetch('/api/itineraries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          destination: form.destination,
          start_date: form.start_date,
          end_date: form.end_date,
          budget: Number(form.budget),
          travel_style: form.travel_style,
        }),
      });
      const data = await parseJsonResponse(response);
      if (!response.ok) throw new Error(data.detail || data.message || 'Unable to save itinerary');
      setResult((current) => ({ ...current, savedItinerary: data }));
    } catch (error) {
      setResult((current) => ({ ...current, saveError: error.message }));
    }
  };

  return (
    <div className="space-y-8">
      <PhotoBanner
        image={selectedDestination.image}
        eyebrow="Your next great escape"
        title="Plan a journey that feels like yours."
        description="Choose your route, dates, and travel style. We’ll shape them into a day-by-day trip and budget estimate."
      >
        <Link to={`/explore/${getDestinationSlug(selectedDestination.name)}`} className="mt-5 inline-flex rounded-full border border-white/55 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">
          Explore {selectedDestination.name}
        </Link>
      </PhotoBanner>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="card p-6">
        <div className="mb-6 border-b border-stone-200 pb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">Trip details</p>
          <h2 className="display-heading mt-1 text-2xl font-bold text-indigo">Tell us what you have in mind</h2>
        </div>
        <p className="mb-5 rounded-2xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-950">
          {isSignedIn
            ? 'Generated preferences are linked to your account for the admin preference view.'
            : <>Your draft stays in this tab. <Link to="/auth" className="font-semibold text-moss">Sign in</Link> before generating to link preferences to your account.</>}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Starting city
              <input name="start_city" value={form.start_city} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Destination
              <input name="destination" value={form.destination} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Start date
              <input type="date" name="start_date" value={form.start_date} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              End date
              <input type="date" name="end_date" value={form.end_date} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Travelers
              <input type="number" name="travelers" min="1" value={form.travelers} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Budget (₹)
              <input type="number" name="budget" min="0" value={form.budget} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Travel style
              <select name="travel_style" value={form.travel_style} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss">
                <option value="budget">Budget</option>
                <option value="comfortable">Comfortable</option>
                <option value="luxury">Luxury</option>
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Food preference
              <select name="food_preferences" value={form.food_preferences} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss">
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="non-vegetarian">Non-vegetarian</option>
                <option value="any">Any</option>
              </select>
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Transportation
              <select name="transportation" value={form.transportation} onChange={handleChange} className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss">
                <option value="train">Train</option>
                <option value="bus">Bus</option>
                <option value="car">Car</option>
                <option value="flight">Flight</option>
                <option value="public transport">Public transport</option>
              </select>
            </label>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            Interests
            <div className="mt-2 flex flex-wrap gap-2">
              {form.interests.map((interest) => (
                <span key={interest} className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-sm text-emerald-900">
                  {interest}
                  <button
                    type="button"
                    onClick={() => setForm((current) => ({
                      ...current,
                      interests: current.interests.filter((item) => item !== interest),
                    }))}
                    aria-label={`Remove ${interest} interest`}
                    className="font-bold text-emerald-800 hover:text-red-700"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <input
                value={interestDraft}
                onChange={(event) => setInterestDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ',') {
                    event.preventDefault();
                    addInterests(interestDraft);
                  }
                }}
                placeholder="Add interests, e.g. temples, nature"
                className="min-w-0 flex-1 rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss"
              />
              <button
                type="button"
                onClick={() => addInterests(interestDraft)}
                className="rounded-2xl border border-stone-300 bg-white px-4 py-2 font-semibold text-slate-700 hover:border-moss"
              >
                Add
              </button>
            </div>
          </label>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            Special requirements
            <textarea name="requirements" value={form.requirements} onChange={handleChange} rows="3" className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-moss" />
          </label>

          <div className="flex gap-3">
            <button type="submit" disabled={loading} className="flex-1 rounded-full bg-moss px-5 py-3 font-semibold text-white shadow-soft disabled:cursor-not-allowed disabled:opacity-70">
              {loading ? 'Generating itinerary...' : 'Generate travel plan'}
            </button>
            <button type="button" onClick={handleSaveItinerary} className="rounded-full border border-stone-300 bg-white px-5 py-3 font-semibold text-indigo transition hover:border-moss hover:bg-emerald-50">
              Save
            </button>
          </div>
        </form>
      </div>

      <div className="card p-6">
        <div className="mb-6 border-b border-stone-200 pb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">Your itinerary</p>
          <h2 className="display-heading mt-1 text-2xl font-bold text-indigo">Generated plan</h2>
        </div>
        {!result ? (
          <div className="mt-6 rounded-3xl border border-dashed border-stone-300 bg-stone-50 p-8 text-sm text-slate-500">
            Fill the form to receive a personalized itinerary and budget estimate.
          </div>
        ) : result.error ? (
          <div className="mt-6 rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">{result.error}</div>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="rounded-3xl bg-[#123c46] p-5 text-white">
              <div className="text-sm text-white/65">Your route</div>
              <div className="mt-2 text-2xl font-extrabold text-white">{result.start_city} to {result.destination}</div>
              <div className="mt-3 text-sm text-white/80">Estimated total: ₹{result.budget_estimate?.estimated_total ?? 0}</div>
              <Link
                to="/map"
                state={{ itinerary: result }}
                className="mt-4 inline-flex rounded-full bg-amber-300 px-4 py-2 text-sm font-bold text-emerald-950 hover:bg-amber-200"
              >
                View day-by-day route on map
              </Link>
            </div>

            <div className="space-y-4">
              {result.days?.map((day) => (
                <div key={day.day} className="rounded-3xl border border-stone-200 bg-white p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-indigo">Day {day.day}</h3>
                    <span className="rounded-full bg-stone-100 px-2 py-1 text-xs text-slate-600">{day.date}</span>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li><strong>Morning:</strong> {day.morning}</li>
                    <li><strong>Afternoon:</strong> {day.afternoon}</li>
                    <li><strong>Evening:</strong> {day.evening}</li>
                    <li><strong>Route:</strong> {day.route?.from} to {day.route?.to}</li>
                    <li><strong>Cost:</strong> ₹{day.estimated_cost}</li>
                  </ul>
                </div>
              ))}
            </div>

            {result.saveError && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                {result.saveError}
              </div>
            )}
            {result.savedItinerary && (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                Itinerary saved successfully for {result.savedItinerary.destination}.
              </div>
            )}
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
