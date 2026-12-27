import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhotoAttribution from '../components/PhotoAttribution';
import { destinations, getDestinationImageUrl } from '../data/destinations';
import { notifyAuthChanged } from '../utils/auth';

export default function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const kerala = destinations.find((destination) => destination.name === 'Kerala');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Authentication failed');

      localStorage.setItem('travel-planner-token', data.token);
      localStorage.setItem('travel-planner-user', JSON.stringify(data.user));
      notifyAuthChanged();
      navigate(mode === 'login' ? '/' : '/explore', { replace: true });
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-soft lg:grid lg:grid-cols-[0.9fr_1.1fr]">
      <aside
        className="travel-hero relative flex min-h-64 flex-col justify-end p-7 text-white sm:p-10 lg:min-h-[680px]"
        style={{ backgroundImage: `url("${getDestinationImageUrl(kerala.image)}")` }}
      >
        <div className="relative z-10">
          <p className="page-eyebrow">Your next chapter starts here</p>
          <h1 className="display-heading mt-3 text-4xl font-bold sm:text-5xl">The world is waiting.</h1>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/80">
            Sign in to plan and save the journeys you want to remember.
          </p>
        </div>
        {kerala.image && typeof kerala.image === 'object' && (
          <PhotoAttribution attribution={kerala.image} overlay />
        )}
      </aside>

      <section className="p-6 sm:p-9 lg:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss">Welcome to your travel planner</p>
        <h2 className="display-heading mt-2 text-3xl font-bold text-indigo">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h2>

        <div className="mt-4 flex rounded-full bg-stone-100 p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold ${mode === 'login' ? 'bg-indigo text-white' : 'text-slate-600'}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold ${mode === 'register' ? 'bg-indigo text-white' : 'text-slate-600'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          {mode === 'register' && (
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-3 outline-none focus:border-moss"
            />
          )}
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-3 outline-none focus:border-moss"
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-3 outline-none focus:border-moss"
          />
          <button type="submit" className="w-full rounded-full bg-[#123c46] px-5 py-3 font-bold text-white shadow-sm transition hover:bg-moss">
            {mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>

        {message && <div role="alert" className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{message}</div>}
      </section>
    </div>
  );
}
