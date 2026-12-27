import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#0c3037] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="mb-4 text-lg font-extrabold">AI Travel Planner India</h3>
          <p className="text-sm leading-6 text-white/65">
            Personalized trip planning powered by destination data, recommendation logic, budget analysis, and AI assistance.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-semibold">Explore</h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link to="/dashboard">Travel Dashboard</Link></li>
            <li><Link to="/plan">Plan My Trip</Link></li>
            <li><Link to="/explore">Destinations</Link></li>
            <li><Link to="/map">Travel Map</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold">Resources</h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link to="/resources">All Resources</Link></li>
            <li><Link to="/budget">Budget Planner</Link></li>
            <li><Link to="/food">Food Guide</Link></li>
            <li><Link to="/stays">Hotel Stays</Link></li>
            <li><Link to="/assistant">AI Assistant</Link></li>
            <li><Link to="/admin">Admin Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li>support@aitravelplanner.in</li>
            <li>+91 98765 43210</li>
            <li>India-wide trip assistance</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
