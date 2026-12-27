import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AUTH_CHANGED_EVENT, readStoredAccount, signOut } from '../utils/auth';

async function readJson(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || data.message || 'Request failed.');
  }
  return data;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [metrics, setMetrics] = useState(null);
  const [metricsError, setMetricsError] = useState('');
  const [users, setUsers] = useState([]);
  const [usersError, setUsersError] = useState('');
  const [usersLoading, setUsersLoading] = useState(true);
  const [account, setAccount] = useState(readStoredAccount);

  const handleSignOut = () => {
    signOut();
    navigate('/', { replace: true });
  };

  useEffect(() => {
    let active = true;
    const updateAccount = () => setAccount(readStoredAccount());
    window.addEventListener(AUTH_CHANGED_EVENT, updateAccount);

    const loadMetrics = async () => {
      try {
        const response = await fetch('/api/analytics');
        const data = await readJson(response);
        if (active) setMetrics(data);
      } catch (error) {
        if (active) setMetricsError(error.message || 'Unable to load dashboard analytics.');
      }
    };

    const loadUsers = async () => {
      const token = localStorage.getItem('travel-planner-token');
      if (!token) {
        setUsersError('Sign in with the configured administrator account to view account emails.');
        setUsersLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await readJson(response);
        if (active) setUsers(data);
      } catch (error) {
        if (active) setUsersError(error.message || 'Unable to load user accounts.');
      } finally {
        if (active) setUsersLoading(false);
      }
    };

    loadMetrics();
    loadUsers();

    return () => {
      active = false;
      window.removeEventListener(AUTH_CHANGED_EVENT, updateAccount);
    };
  }, []);

  const metricCards = metrics ? [
    { label: 'Most recommended destination', value: metrics.most_recommended_destination },
    { label: 'Popular category', value: metrics.popular_category },
    { label: 'Average trip budget', value: `₹${metrics.average_trip_budget}` },
    { label: 'Recommendation model', value: metrics.recommendation_model },
  ] : [];

  return (
    <div className="space-y-8">
      <header className="page-banner">
        <p className="page-eyebrow">Administration</p>
        <h1 className="page-title">Travel planner dashboard</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75 md:text-base">
          Review account activity, trip preferences, and platform-wide travel insights.
        </p>
      </header>

      <section className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-indigo">Signed-in account</h2>
          {account.isAuthenticated && (
            <button type="button" onClick={handleSignOut} className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-red-300 hover:text-red-700">
              Sign out
            </button>
          )}
        </div>
        {account.user ? (
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Name</dt>
              <dd className="mt-1 font-semibold text-slate-800">{account.user.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</dt>
              <dd className="mt-1 font-semibold text-slate-800">{account.user.email}</dd>
            </div>
          </dl>
        ) : (
          <p role={account.error ? 'alert' : undefined} className="mt-2 text-sm text-slate-600">
            {account.error || 'No account is currently signed in.'}
          </p>
        )}
      </section>

      {metricsError && (
        <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {metricsError}
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((item) => (
          <div key={item.label} className="card border-t-4 border-t-amber-300 p-5">
            <div className="text-sm font-medium text-slate-500">{item.label}</div>
            <div className="mt-3 text-2xl font-extrabold text-indigo">{item.value}</div>
          </div>
        ))}
        {!metrics && !metricsError && (
          <div className="card p-5 text-sm text-slate-500">Loading dashboard analytics…</div>
        )}
      </div>

      <section className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 p-6">
          <div>
            <h2 className="text-xl font-extrabold text-indigo">Registered users</h2>
            <p className="mt-1 text-sm text-slate-500">Account emails are visible only to configured administrators.</p>
          </div>
          {usersError.includes('Sign in') && (
            <Link to="/auth" className="rounded-full bg-indigo px-4 py-2 text-sm font-semibold text-white">
              Sign in
            </Link>
          )}
        </div>

        {usersLoading ? (
          <p className="p-6 text-sm text-slate-500">Loading user accounts…</p>
        ) : usersError ? (
          <p role="alert" className="p-6 text-sm text-red-700">{usersError}</p>
        ) : users.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No registered users yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th scope="col" className="px-6 py-3">Name</th>
                  <th scope="col" className="px-6 py-3">Email</th>
                  <th scope="col" className="px-6 py-3">Registered</th>
                  <th scope="col" className="px-6 py-3">Trip preferences</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 font-semibold text-indigo">{user.name}</td>
                    <td className="px-6 py-4 text-slate-700">{user.email}</td>
                    <td className="px-6 py-4 text-slate-500">{user.created_at || '—'}</td>
                    <td className="px-6 py-4">
                      {user.preferences?.length ? (
                        <details className="max-w-md">
                          <summary className="cursor-pointer font-semibold text-moss">
                            View {user.preferences.length} trip preference{user.preferences.length === 1 ? '' : 's'}
                          </summary>
                          <div className="mt-3 space-y-3">
                            {user.preferences.map((preference) => (
                              <div key={preference.id} className="rounded-xl bg-stone-50 p-3 text-xs text-slate-600">
                                <div className="font-semibold text-indigo">
                                  {preference.start_city} to {preference.destination}
                                </div>
                                <div>{preference.start_date} – {preference.end_date} · {preference.travelers} traveler(s)</div>
                                <div>Budget: ₹{preference.budget} · {preference.travel_style} · {preference.pace} pace</div>
                                <div>Interests: {preference.interests.join(', ') || 'None selected'}</div>
                                <div>Food: {preference.food_preferences} · Travel: {preference.transportation} · Stay: {preference.accommodation}</div>
                                {preference.requirements && <div>Requirements: {preference.requirements}</div>}
                                {preference.generated_itinerary?.days?.length ? (
                                  <details className="mt-2">
                                    <summary className="cursor-pointer font-semibold text-moss">
                                      View generated {preference.generated_itinerary.days.length}-day itinerary
                                    </summary>
                                    <div className="mt-2 space-y-2">
                                      {preference.generated_itinerary.days.map((day) => (
                                        <div key={day.day} className="rounded-lg border border-stone-200 bg-white p-2">
                                          <div className="font-semibold text-indigo">Day {day.day} · {day.route?.from} to {day.route?.to}</div>
                                          <div>{day.morning}</div>
                                          <div>{day.afternoon}</div>
                                          <div>{day.evening}</div>
                                        </div>
                                      ))}
                                    </div>
                                  </details>
                                ) : (
                                  <div className="mt-2 text-slate-500">Generated itinerary not available for this older record.</div>
                                )}
                              </div>
                            ))}
                          </div>
                        </details>
                      ) : (
                        <span className="text-slate-500">No trip preferences submitted</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
