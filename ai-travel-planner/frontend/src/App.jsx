import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PlanTripPage from './pages/PlanTripPage';
import ExplorePage from './pages/ExplorePage';
import DestinationPage from './pages/DestinationPage';
import AssistantPage from './pages/AssistantPage';
import ItinerariesPage from './pages/ItinerariesPage';
import BudgetPage from './pages/BudgetPage';
import MapPage from './pages/MapPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import FoodPage from './pages/FoodPage';
import StaysPage from './pages/StaysPage';
import TravelDashboardPage from './pages/TravelDashboardPage';
import ResourcesPage from './pages/ResourcesPage';
import FeaturedItineraryPage from './pages/FeaturedItineraryPage';

function App() {
  return (
    <div className="min-h-screen bg-cream text-slate-800">
      <Navbar />
      <main className="mx-auto w-full max-w-[1600px] px-4 py-7 sm:px-6 md:py-9 lg:px-10 xl:px-12">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<TravelDashboardPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/plan" element={<PlanTripPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/:destinationSlug" element={<DestinationPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/food" element={<FoodPage />} />
          <Route path="/stays" element={<StaysPage />} />
          <Route path="/itineraries" element={<ItinerariesPage />} />
          <Route path="/itineraries/featured/:itinerarySlug" element={<FeaturedItineraryPage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/admin" element={<DashboardPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
