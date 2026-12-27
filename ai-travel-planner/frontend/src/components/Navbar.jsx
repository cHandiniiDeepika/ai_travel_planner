import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, Plane, Sparkles, UserRound, X } from 'lucide-react';
import { AUTH_CHANGED_EVENT, readStoredAccount, signOut } from '../utils/auth';

const navItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Plan trip', to: '/plan' },
  { label: 'Explore', to: '/explore' },
  { label: 'Resources', to: '/resources', resourceGroup: true },
];

const resourcePaths = ['/resources', '/food', '/stays', '/budget', '/itineraries', '/map', '/assistant'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [account, setAccount] = useState(readStoredAccount);
  const location = useLocation();
  const navigate = useNavigate();
  const isResourcePage = resourcePaths.includes(location.pathname);

  useEffect(() => {
    const updateAccount = () => setAccount(readStoredAccount());
    window.addEventListener(AUTH_CHANGED_EVENT, updateAccount);
    return () => window.removeEventListener(AUTH_CHANGED_EVENT, updateAccount);
  }, []);

  const handleSignOut = () => {
    signOut();
    setMenuOpen(false);
    navigate('/', { replace: true });
  };

  const renderNavLinks = (linkClass) => navItems.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      end={item.end}
      onClick={() => setMenuOpen(false)}
      className={({ isActive }) =>
        `${linkClass} ${(isActive || (item.resourceGroup && isResourcePage)) ? 'text-amber-300' : 'text-white/75'}`
      }
    >
      {item.label}
    </NavLink>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0c3037]/95 text-white shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-base font-extrabold tracking-tight text-white sm:text-lg">
          <div className="rounded-2xl bg-gradient-to-br from-amber-200 to-amber-400 p-2 text-emerald-950 shadow-soft">
            <Plane size={18} />
          </div>
          AI Travel Planner India
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-semibold lg:flex">
          {renderNavLinks('transition hover:text-moss')}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link to="/assistant" aria-label="Open AI Assistant" className="hidden items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 transition hover:border-amber-200/70 hover:bg-white/10 md:inline-flex">
            <Sparkles className="mr-2 h-4 w-4 text-amber-300" />
            AI Assistant
          </Link>
          {account.isAuthenticated ? (
            <>
              <div className="hidden max-w-48 flex-col text-right leading-tight xl:flex" title={account.user?.email || account.error}>
                <span className="truncate text-sm font-bold text-white">{account.user?.name || 'Signed in'}</span>
                <span className="truncate text-xs text-white/60">{account.user?.email || account.error}</span>
              </div>
              <button type="button" onClick={handleSignOut} aria-label="Sign out" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-3 py-2 text-sm font-semibold text-white/90 transition hover:border-red-300 hover:text-red-200 sm:px-4">
                <LogOut size={16} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-3 py-2 text-sm font-bold text-emerald-950 shadow-soft transition hover:bg-amber-200 sm:px-4">
              <UserRound size={16} />
              Sign in
            </Link>
          )}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 p-2 text-white lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="mt-4 grid w-full basis-full grid-cols-2 gap-2 border-t border-white/15 pt-4 lg:hidden">
            {renderNavLinks('rounded-xl px-3 py-3 text-sm font-semibold hover:bg-white/10')}
            <NavLink
              to="/assistant"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `col-span-2 rounded-xl px-3 py-3 text-sm font-semibold hover:bg-white/10 ${isActive ? 'text-amber-300' : 'text-white/75'}`}
            >
              AI Assistant
            </NavLink>
          </nav>
        )}
      </div>
    </header>
  );
}
