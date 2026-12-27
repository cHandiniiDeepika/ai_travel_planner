import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import PhotoBanner from '../components/PhotoBanner';
import { destinations } from '../data/destinations';

const INDIA_CENTER = [22.9734, 78.6569];

const locationCoordinates = {
  hyderabad: [17.385, 78.4867],
  tirupati: [13.6288, 79.4192],
  tirumala: [13.683, 79.347],
  tiruchanur: [13.6173, 79.451],
  'kapila theertham': [13.6754, 79.3493],
  'chandragiri fort': [13.583, 79.317],
  kochi: [9.9312, 76.2673],
  alappuzha: [9.4981, 76.3388],
  munnar: [10.0889, 77.0595],
  thekkady: [9.6031, 77.1626],
  jaipur: [26.9124, 75.7873],
  'amber fort': [26.9855, 75.8513],
  'city palace': [26.9255, 75.8235],
  'jantar mantar': [26.9247, 75.8246],
  manali: [32.2432, 77.1892],
  'hadimba temple': [32.2496, 77.1888],
  'solang valley': [32.3167, 77.1667],
  'old manali': [32.252, 77.18],
  varanasi: [25.3176, 82.9739],
  'kashi vishwanath temple': [25.3109, 83.0107],
  'assi ghat': [25.2895, 83.0056],
  sarnath: [25.3811, 83.0215],
  panaji: [15.4909, 73.8278],
  'old goa': [15.5009, 73.911],
  'fort aguada': [15.492, 73.773],
  palolem: [15.009, 74.023],
  srinagar: [34.0837, 74.7973],
  kashmir: [34.0837, 74.7973],
  gulmarg: [34.0484, 74.3805],
  pahalgam: [34.0161, 75.315],
  sonamarg: [34.3068, 75.293],
  dehradun: [30.3165, 78.0322],
  uttarakhand: [30.3165, 78.0322],
  rishikesh: [30.0869, 78.2676],
  haridwar: [29.9457, 78.1642],
  nainital: [29.3919, 79.4542],
  amritsar: [31.634, 74.8723],
  'golden temple': [31.62, 74.8765],
  'jallianwala bagh': [31.6201, 74.8804],
  'wagah-attari': [31.604, 74.573],
  mumbai: [19.076, 72.8777],
  'gateway of india': [18.922, 72.8347],
  'ajanta caves': [20.5519, 75.7033],
  shirdi: [19.7667, 74.4774],
  bengaluru: [12.9716, 77.5946],
  karnataka: [12.9716, 77.5946],
  'mysore palace': [12.3052, 76.6552],
  hampi: [15.335, 76.46],
  coorg: [12.4244, 75.7382],
  chennai: [13.0827, 80.2707],
  'meenakshi temple': [9.9195, 78.1193],
  'brihadisvara temple': [10.7828, 79.1318],
  kanyakumari: [8.0883, 77.5385],
  itanagar: [27.0844, 93.6053],
  tawang: [27.586, 91.857],
  'sela pass': [27.510, 92.087],
  'namdapha national park': [27.5, 96.4],
  guwahati: [26.1445, 91.7362],
  'kaziranga national park': [26.5775, 93.1711],
  majuli: [26.95, 94.2],
  'kamakhya temple': [26.1667, 91.705],
  patna: [25.5941, 85.1376],
  'bodh gaya': [24.695, 84.991],
  nalanda: [25.1367, 85.443],
  'vishnupad temple': [24.781, 84.99],
  raipur: [21.2514, 81.6296],
  'bhoramdeo temple': [22.1, 81.2],
  'chitrakote falls': [19.2, 81.7],
  sirpur: [21.35, 82.18],
  ahmedabad: [23.0225, 72.5714],
  'somnath temple': [20.888, 70.401],
  'dwarkadhish temple': [22.2442, 68.9685],
  'rann of kutch': [23.8, 69.8],
  chandigarh: [30.7333, 76.7794],
  kurukshetra: [29.9695, 76.8783],
  jyotisar: [29.973, 76.826],
  'yadavindra gardens': [30.798, 76.918],
  ranchi: [23.3441, 85.3096],
  'baidyanath temple': [24.482, 86.697],
  'hundru falls': [23.44, 85.66],
  'parasnath hill': [23.96, 86.14],
  bhopal: [23.2599, 77.4126],
  'khajuraho temples': [24.8318, 79.9199],
  'sanchi stupa': [23.486, 77.739],
  'mahakaleshwar temple': [23.1828, 75.7682],
  imphal: [24.817, 93.9368],
  'loktak lake': [24.55, 93.77],
  'kangla fort': [24.799, 93.937],
  'shree govindajee temple': [24.809, 93.936],
  'andhra pradesh': [16.5, 80.64],
  rajasthan: [26.9124, 75.7873],
  'himachal pradesh': [31.1, 77.2],
  'uttar pradesh': [26.8, 80.9],
  shillong: [25.5788, 91.8933],
  'nohkalikai falls': [25.272, 91.714],
  'living root bridges': [25.23, 91.73],
  'dawki and the umngot river': [25.1857, 92.0182],
  aizawl: [23.7271, 92.7176],
  "solomon's temple": [23.707, 92.719],
  'vantawng falls': [23.25, 92.772],
  reiek: [23.68, 92.6],
  kohima: [25.6751, 94.1086],
  'dzukou valley': [25.55, 94.12],
  'kohima war cemetery': [25.676, 94.109],
  'kisama heritage village': [25.65, 94.13],
  bhubaneswar: [20.2961, 85.8245],
  'konark sun temple': [19.8876, 86.0945],
  'jagannath temple': [19.8135, 85.8312],
  'lingaraj temple': [20.238, 85.834],
  gangtok: [27.3389, 88.6065],
  'rumtek monastery': [27.2886, 88.5615],
  'tsomgo lake': [27.374, 88.876],
  'nathula pass': [27.386, 88.831],
  'ramappa temple': [18.259, 79.943],
  charminar: [17.3616, 78.4747],
  'yadadri temple': [17.586, 78.943],
  agartala: [23.8315, 91.2868],
  'tripura sundari temple': [23.53, 91.49],
  neermahal: [23.5, 91.35],
  'ujjayanta palace': [23.836, 91.28],
  kolkata: [22.5726, 88.3639],
  'dakshineswar kali temple': [22.655, 88.357],
  'kalighat kali temple': [22.519, 88.343],
  'victoria memorial': [22.5448, 88.3426],
};

const fallbackMarkers = [
  { position: [13.6288, 79.4192], name: 'Tirupati', description: 'Main temple area' },
  { position: [10.8505, 76.2711], name: 'Kerala', description: 'Backwaters and greenery' },
  { position: [26.9124, 75.7873], name: 'Jaipur', description: 'Heritage district' },
];

function readSavedItinerary() {
  const saved = sessionStorage.getItem('travel-planner-last-plan');
  if (!saved) return null;

  try {
    return JSON.parse(saved);
  } catch (error) {
    console.error('Unable to read the saved itinerary for the Travel Map.', error);
    return null;
  }
}

function MapRecenter({ points }) {
  const map = useMap();

  useEffect(() => {
    if (points.length > 1) {
      map.fitBounds(points, { padding: [40, 40], maxZoom: 8 });
    } else if (points.length === 1) {
      map.setView(points[0], 8);
    }
  }, [map, points]);

  return null;
}

export default function MapPage() {
  const location = useLocation();
  const [itinerary, setItinerary] = useState(
    () => location.state?.itinerary || readSavedItinerary(),
  );
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  useEffect(() => {
    if (location.state?.itinerary) {
      setItinerary(location.state.itinerary);
      setSelectedDayIndex(0);
    }
  }, [location.state]);

  const days = itinerary?.days || [];
  const selectedDay = days[selectedDayIndex];
  const routeNames = selectedDay?.route?.stops?.length
    ? selectedDay.route.stops
    : [selectedDay?.route?.from, selectedDay?.route?.to].filter(Boolean);
  const points = useMemo(
    () => routeNames
      .map((name) => locationCoordinates[name.toLowerCase().trim()])
      .filter(Boolean),
    [routeNames],
  );
  const markers = routeNames
    .map((name) => {
      const position = locationCoordinates[name.toLowerCase().trim()];
      return position ? { name, position } : null;
    })
    .filter(Boolean);
  const itineraryDestinationName = itinerary?.destination?.toLowerCase().trim() || '';
  const bannerDestination = destinations.find((destination) => (
    destination.name.toLowerCase() === itineraryDestinationName
    || destination.state.toLowerCase() === itineraryDestinationName
  )) || destinations.find((destination) => (
    itineraryDestinationName.includes(destination.name.toLowerCase())
    || itineraryDestinationName.includes(destination.state.toLowerCase())
  )) || destinations.find((destination) => destination.name === 'Kerala');

  return (
    <div className="space-y-8">
      <PhotoBanner
        image={bannerDestination.image}
        eyebrow="See the journey unfold"
        title="Your travel map"
        description={itinerary
          ? `Day-by-day route from ${itinerary.start_city} to ${itinerary.destination}.`
          : 'Plan a trip to see its daily route and travel stops here.'}
      >
        {!itinerary && (
          <Link to="/plan" className="mt-5 inline-flex rounded-full bg-amber-300 px-5 py-3 text-sm font-bold text-emerald-950">
            Plan a trip
          </Link>
        )}
      </PhotoBanner>

      {days.length > 0 && (
        <section className="card p-5">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Itinerary days">
            {days.map((day, index) => (
              <button
                key={day.day}
                type="button"
                role="tab"
                aria-selected={selectedDayIndex === index}
                onClick={() => setSelectedDayIndex(index)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  selectedDayIndex === index ? 'bg-[#123c46] text-white' : 'bg-stone-100 text-slate-700'
                }`}
              >
                Day {day.day}
              </button>
            ))}
          </div>
          {selectedDay && (
            <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">From</div>
                <div className="mt-1 text-lg font-bold text-indigo">{selectedDay.route?.from || itinerary.start_city}</div>
              </div>
              <div className="text-2xl text-moss" aria-hidden="true">→</div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">To</div>
                <div className="mt-1 text-lg font-bold text-indigo">{selectedDay.route?.to || itinerary.destination}</div>
              </div>
            </div>
          )}
        </section>
      )}

      {selectedDay && (
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="card overflow-hidden p-3">
            <MapContainer center={points[0] || INDIA_CENTER} zoom={5} className="map-container">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {points.length > 1 && <Polyline positions={points} pathOptions={{ color: '#197b78', weight: 4 }} />}
              {markers.map((marker, index) => (
                <Marker key={`${marker.name}-${index}`} position={marker.position}>
                  <Popup>{marker.name}</Popup>
                </Marker>
              ))}
              <MapRecenter points={points} />
            </MapContainer>
            {points.length === 0 && (
              <p className="px-3 py-2 text-sm text-amber-800">
                Map coordinates are not available for this route yet; the daily route details are still shown.
              </p>
            )}
          </div>

          <aside className="card p-6">
            <h2 className="text-xl font-extrabold text-indigo">Day {selectedDay.day} plan</h2>
            <p className="mt-1 text-sm text-slate-500">{selectedDay.date}</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              <li><strong>Morning:</strong> {selectedDay.morning}</li>
              <li><strong>Afternoon:</strong> {selectedDay.afternoon}</li>
              <li><strong>Evening:</strong> {selectedDay.evening}</li>
            </ul>
            {markers.length > 0 && (
              <div className="mt-5 border-t border-stone-200 pt-4">
                <h3 className="text-sm font-bold text-indigo">Mapped stops</h3>
                <ol className="mt-2 list-inside list-decimal space-y-1 text-sm text-slate-600">
                  {markers.map((marker, index) => <li key={`${marker.name}-stop-${index}`}>{marker.name}</li>)}
                </ol>
              </div>
            )}
          </aside>
        </div>
      )}

      {!itinerary && (
        <div className="card overflow-hidden p-3">
          <MapContainer center={INDIA_CENTER} zoom={5} className="map-container">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {fallbackMarkers.map((marker) => (
              <Marker key={marker.name} position={marker.position}>
                <Popup><strong>{marker.name}</strong><br />{marker.description}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      )}
    </div>
  );
}
