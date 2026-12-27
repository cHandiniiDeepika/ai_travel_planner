import { Link } from 'react-router-dom';
import PhotoBanner from '../components/PhotoBanner';
import { destinations } from '../data/destinations';

const categories = [
  { name: 'Transport', value: '₹4,200' },
  { name: 'Accommodation', value: '₹3,600' },
  { name: 'Food', value: '₹2,800' },
  { name: 'Attractions', value: '₹1,500' },
  { name: 'Local travel', value: '₹1,200' },
  { name: 'Miscellaneous', value: '₹900' },
];

export default function BudgetPage() {
  const heroDestination = destinations.find((destination) => destination.name === 'Jaipur');

  return (
    <div className="space-y-8">
      <PhotoBanner
        image={heroDestination.image}
        eyebrow="Spend with confidence"
        title="A clearer view of your trip budget."
        description="See how an example travel budget is divided between getting there, staying, eating, and exploring."
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="card overflow-hidden p-0">
          <div className="bg-[#123c46] p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Sample 3-day trip · 2 travelers</p>
            <h2 className="display-heading mt-2 text-2xl font-bold">Estimated trip total</h2>
            <div className="mt-3 text-4xl font-extrabold">₹14,200</div>
            <div className="mt-1 text-sm text-white/70">₹7,100 per person · illustrative estimate</div>
          </div>
          <div className="p-6">
          <div className="mt-6 grid gap-4">
            {categories.map((item) => (
              <div key={item.name} className="rounded-2xl border border-stone-100 bg-[#f7f9f6] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-slate-700">{item.name}</span>
                  <span className="font-bold text-indigo">{item.value}</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-moss to-[#72b9a5]"
                    style={{ width: `${(Number(item.value.replace(/[₹,]/g, '')) / 14200) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="mb-5 text-xl font-bold text-indigo">Insights</h2>
          <div className="space-y-4 text-sm text-slate-600">
            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <div className="font-semibold text-amber-900">Low-cost alternatives</div>
              <div className="mt-2">Switch from private car to train or bus to reduce transport costs by 28%.</div>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <div className="font-semibold text-moss">Remaining budget</div>
              <div className="mt-2">₹5,800 left within your original planned window.</div>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <div className="font-semibold text-sky-700">Estimation note</div>
              <div className="mt-2">Values are estimates based on stored destination pricing and should be verified before booking.</div>
            </div>
          </div>
          <Link to="/plan" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#123c46] px-5 py-3 font-bold text-white transition hover:bg-moss">
            Build a personalized trip budget
          </Link>
        </div>
      </div>
    </div>
  );
}
