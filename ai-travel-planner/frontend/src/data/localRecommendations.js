import { destinations } from './destinations';

const dish = (name, description, area, minPrice, maxPrice, diet) => ({
  name,
  description,
  area,
  minPrice,
  maxPrice,
  diet,
});

export const foodGuides = [
  { state: 'Andhra Pradesh', foods: [
    dish('Pesarattu', 'Green-gram crepe, commonly served with ginger chutney.', 'Vijayawada and coastal Andhra', 70, 160, 'Vegan'),
    dish('Gongura pachadi with rice', 'Tangy sorrel-leaf chutney served with a traditional rice meal.', 'Guntur and Rayalaseema', 100, 240, 'Vegetarian'),
    dish('Andhra chicken curry', 'A spicy regional curry prepared with local chilies.', 'Guntur and Vijayawada', 180, 380, 'Non-vegetarian'),
  ] },
  { state: 'Arunachal Pradesh', foods: [
    dish('Thukpa', 'Noodle soup with vegetables or meat, popular in the Himalayan region.', 'Tawang and Bomdila', 120, 260, 'Vegetarian'),
    dish('Zan', 'A hearty millet or maize porridge served with local greens.', 'Tawang', 100, 220, 'Vegetarian'),
    dish('Smoked pork with bamboo shoot', 'A traditional slow-cooked pork dish with bamboo shoot.', 'Itanagar and Tawang', 220, 450, 'Non-vegetarian'),
  ] },
  { state: 'Assam', foods: [
    dish('Masor tenga', 'Light, tangy Assamese fish curry, often made with tomato or lemon.', 'Guwahati and Jorhat', 180, 360, 'Non-vegetarian'),
    dish('Khar', 'A distinctive alkaline preparation served as part of an Assamese meal.', 'Guwahati', 120, 260, 'Vegetarian'),
    dish('Pitha', 'Rice-flour cakes with sweet or savory fillings, especially popular at festivals.', 'Guwahati and Majuli', 40, 120, 'Vegetarian'),
  ] },
  { state: 'Bihar', foods: [
    dish('Litti chokha', 'Roasted wheat balls with sattu, served with mashed vegetables.', 'Patna and Bodh Gaya', 80, 180, 'Vegan'),
    dish('Sattu paratha', 'Flatbread stuffed with roasted gram flour and spices.', 'Patna', 60, 140, 'Vegan'),
    dish('Thekua', 'Crisp sweet made with wheat flour and jaggery.', 'Gaya and Patna', 30, 100, 'Vegan'),
  ] },
  { state: 'Chhattisgarh', foods: [
    dish('Chila', 'Savory rice or lentil pancake served with chutney.', 'Raipur', 50, 130, 'Vegan'),
    dish('Faraa', 'Steamed rice-flour dumplings seasoned with local spices.', 'Raipur and Bilaspur', 60, 150, 'Vegan'),
    dish('Bafauri', 'Steamed lentil dumplings, a lighter regional snack.', 'Raipur', 60, 150, 'Vegan'),
  ] },
  { state: 'Goa', foods: [
    dish('Goan fish curry rice', 'Coconut-based curry with local fish and steamed rice.', 'Panaji and coastal Goa', 220, 480, 'Non-vegetarian'),
    dish('Vegetable xacuti', 'Aromatic roasted-spice and coconut curry, available in vegetarian versions.', 'Old Goa and Panaji', 160, 340, 'Vegetarian'),
    dish('Bebinca', 'Layered baked coconut dessert traditionally served at celebrations.', 'Panaji and Margao', 70, 180, 'Vegetarian'),
  ] },
  { state: 'Gujarat', foods: [
    dish('Dhokla', 'Soft steamed fermented gram-flour cake with a light tempering.', 'Ahmedabad', 40, 120, 'Vegan'),
    dish('Undhiyu with puri', 'Seasonal mixed-vegetable preparation with flatbread.', 'Surat and Ahmedabad', 120, 280, 'Vegetarian'),
    dish('Thepla', 'Spiced flatbread often served with pickle or yogurt.', 'Ahmedabad and Vadodara', 40, 120, 'Vegan'),
  ] },
  { state: 'Haryana', foods: [
    dish('Bajra khichri', 'Pearl-millet and lentil comfort dish, often served with yogurt.', 'Kurukshetra and Hisar', 80, 180, 'Vegetarian'),
    dish('Kadhi pakora', 'Yogurt-based curry with gram-flour fritters and rice.', 'Chandigarh and Gurugram', 100, 220, 'Vegetarian'),
    dish('Bajra roti with seasonal saag', 'Millet flatbread served with locally prepared greens.', 'Kurukshetra', 80, 190, 'Vegan'),
  ] },
  { state: 'Himachal Pradesh', foods: [
    dish('Siddu', 'Steamed wheat-bread with a savory filling, served with ghee or chutney.', 'Manali and Shimla', 80, 180, 'Vegetarian'),
    dish('Dham meal', 'Traditional celebratory meal with rice, lentils, and regional sides.', 'Manali and Chamba', 180, 380, 'Vegetarian'),
    dish('Madra', 'Slow-cooked yogurt and chickpea curry from the hill region.', 'Kangra and Shimla', 140, 300, 'Vegetarian'),
  ] },
  { state: 'Jharkhand', foods: [
    dish('Dhuska', 'Deep-fried rice and lentil snack, commonly served with curry.', 'Ranchi', 50, 140, 'Vegan'),
    dish('Rugra curry', 'Seasonal forest mushroom preparation with local spices.', 'Ranchi and Khunti', 140, 320, 'Vegan'),
    dish('Thekua', 'Jaggery-sweetened wheat snack popular during festivals.', 'Deoghar and Ranchi', 30, 100, 'Vegan'),
  ] },
  { state: 'Karnataka', foods: [
    dish('Bisi bele bath', 'Rice, lentils, vegetables, and spice blend cooked together.', 'Bengaluru and Mysuru', 90, 200, 'Vegetarian'),
    dish('Mysore masala dosa', 'Crisp dosa with spiced potato and red chutney.', 'Mysuru', 80, 180, 'Vegan'),
    dish('Ragi mudde with soppu saaru', 'Finger-millet balls served with a greens-based curry.', 'Mysuru and Bengaluru', 100, 220, 'Vegan'),
  ] },
  { state: 'Kerala', foods: [
    dish('Puttu and kadala curry', 'Steamed rice cylinders served with black-chickpea curry.', 'Kochi and Kozhikode', 90, 200, 'Vegan'),
    dish('Appam with vegetable stew', 'Soft fermented rice pancakes with gently spiced coconut stew.', 'Kochi and Alappuzha', 120, 260, 'Vegan'),
    dish('Kerala sadya', 'Vegetarian feast served with rice and a variety of traditional sides.', 'Kochi and Thrissur', 180, 450, 'Vegetarian'),
  ] },
  { state: 'Madhya Pradesh', foods: [
    dish('Poha jalebi', 'Flattened-rice breakfast with a crisp sweet jalebi.', 'Indore', 50, 130, 'Vegetarian'),
    dish('Dal bafla', 'Baked wheat dumplings served with lentils and ghee.', 'Bhopal and Ujjain', 120, 260, 'Vegetarian'),
    dish('Bhutte ka kees', 'Grated corn simmered with milk and mild spices.', 'Indore', 70, 160, 'Vegetarian'),
  ] },
  { state: 'Maharashtra', foods: [
    dish('Vada pav', 'Spiced potato fritter in a bun with chutneys.', 'Mumbai', 30, 90, 'Vegan'),
    dish('Misal pav', 'Sprouted-bean curry topped with farsan and served with bread.', 'Pune and Nashik', 80, 180, 'Vegan'),
    dish('Puran poli', 'Sweet lentil-filled flatbread, often served with ghee.', 'Pune and Kolhapur', 60, 150, 'Vegetarian'),
  ] },
  { state: 'Manipur', foods: [
    dish('Eromba', 'Mashed vegetables with fermented fish; vegetarian versions are also prepared.', 'Imphal', 120, 280, 'Non-vegetarian'),
    dish('Kangshoi', 'Light seasonal vegetable stew with local herbs.', 'Imphal', 100, 220, 'Vegan'),
    dish('Singju', 'Crunchy traditional salad with herbs and seasonal vegetables.', 'Imphal', 70, 170, 'Vegan'),
  ] },
  { state: 'Meghalaya', foods: [
    dish('Jadoh', 'Rice cooked with aromatic spices; pork versions are common.', 'Shillong', 150, 320, 'Non-vegetarian'),
    dish('Dohneiiong', 'Pork curry cooked with black sesame.', 'Shillong', 220, 420, 'Non-vegetarian'),
    dish('Pukhlein', 'Fried rice-flour and jaggery sweet, often enjoyed with tea.', 'Shillong', 50, 140, 'Vegetarian'),
  ] },
  { state: 'Mizoram', foods: [
    dish('Bai', 'Simple stew of vegetables and herbs, sometimes prepared with pork.', 'Aizawl', 100, 240, 'Vegetarian'),
    dish('Sawhchiar', 'Rice porridge traditionally cooked with meat; ask for a vegetable version.', 'Aizawl', 150, 320, 'Non-vegetarian'),
    dish('Chhangban', 'Steamed sticky-rice cake commonly served as a snack.', 'Aizawl', 40, 120, 'Vegan'),
  ] },
  { state: 'Nagaland', foods: [
    dish('Smoked pork with bamboo shoot', 'Smoky pork stew with bamboo shoot and Naga chilies.', 'Kohima', 250, 500, 'Non-vegetarian'),
    dish('Galho', 'One-pot rice dish with vegetables or meat and local greens.', 'Kohima', 140, 320, 'Vegetarian'),
    dish('Anishi pork curry', 'Pork cooked with fermented yam leaves and regional spices.', 'Kohima', 240, 480, 'Non-vegetarian'),
  ] },
  { state: 'Odisha', foods: [
    dish('Dalma', 'Lentils cooked with vegetables and a distinctive roasted spice mix.', 'Bhubaneswar and Puri', 90, 210, 'Vegan'),
    dish('Pakhala bhata', 'Fermented rice meal served with seasonal sides.', 'Puri and Bhubaneswar', 80, 200, 'Vegan'),
    dish('Chhena poda', 'Baked cheese dessert with caramelized edges.', 'Bhubaneswar and Nayagarh', 50, 140, 'Vegetarian'),
  ] },
  { state: 'Punjab', foods: [
    dish('Amritsari kulcha', 'Stuffed baked flatbread served with chickpea curry.', 'Amritsar', 100, 240, 'Vegetarian'),
    dish('Sarson da saag and makki roti', 'Mustard greens with corn flatbread, especially popular in winter.', 'Amritsar and Ludhiana', 160, 340, 'Vegetarian'),
    dish('Chole bhature', 'Spiced chickpeas served with puffed fried bread.', 'Amritsar and Chandigarh', 100, 230, 'Vegetarian'),
  ] },
  { state: 'Rajasthan', foods: [
    dish('Dal baati churma', 'Lentils, baked wheat dumplings, and sweetened crumbled baati.', 'Jaipur and Jodhpur', 150, 340, 'Vegetarian'),
    dish('Gatte ki sabzi', 'Gram-flour dumplings cooked in a spiced yogurt gravy.', 'Jaipur', 130, 280, 'Vegetarian'),
    dish('Ker sangri', 'Desert beans and berries cooked with traditional spices.', 'Jodhpur and Jaipur', 160, 340, 'Vegan'),
  ] },
  { state: 'Sikkim', foods: [
    dish('Momos', 'Steamed dumplings with vegetable or meat fillings.', 'Gangtok', 90, 220, 'Vegetarian'),
    dish('Thukpa', 'Warm noodle soup with vegetables or meat.', 'Gangtok', 120, 260, 'Vegetarian'),
    dish('Phagshapa', 'Pork and radish stew with local chilies.', 'Gangtok', 220, 420, 'Non-vegetarian'),
  ] },
  { state: 'Tamil Nadu', foods: [
    dish('Idli and sambar', 'Steamed rice-lentil cakes with lentil and vegetable stew.', 'Chennai and Madurai', 50, 140, 'Vegan'),
    dish('Chettinad vegetable curry', 'Boldly spiced regional curry served with rice or dosa.', 'Karaikudi and Madurai', 160, 340, 'Vegetarian'),
    dish('Pongal', 'Comforting rice and lentil dish seasoned with pepper and cumin.', 'Chennai and Thanjavur', 70, 170, 'Vegetarian'),
  ] },
  { state: 'Telangana', foods: [
    dish('Hyderabadi vegetable biryani', 'Layered spiced rice with vegetables and aromatic herbs.', 'Hyderabad', 160, 340, 'Vegetarian'),
    dish('Sarva pindi', 'Savory pan-cooked rice-flour snack with peanuts and spices.', 'Hyderabad', 60, 150, 'Vegan'),
    dish('Hyderabadi chicken biryani', 'Fragrant rice layered with marinated chicken and spices.', 'Hyderabad', 220, 480, 'Non-vegetarian'),
  ] },
  { state: 'Tripura', foods: [
    dish('Chakhwi', 'Traditional vegetable stew with bamboo shoot and local herbs.', 'Agartala', 100, 240, 'Vegan'),
    dish('Mui borok', 'Traditional platter featuring fermented and seasonal local ingredients.', 'Agartala', 140, 320, 'Vegetarian'),
    dish('Wahan mosdeng', 'Pork salad with chilies and herbs.', 'Agartala', 180, 360, 'Non-vegetarian'),
  ] },
  { state: 'Uttar Pradesh', foods: [
    dish('Kachori sabzi', 'Crisp stuffed kachori served with spiced potato curry.', 'Varanasi and Lucknow', 60, 150, 'Vegan'),
    dish('Galouti kebab', 'Soft minced-meat kebab seasoned with a fragrant spice blend.', 'Lucknow', 180, 380, 'Non-vegetarian'),
    dish('Petha', 'Soft translucent sweet made from ash gourd.', 'Agra', 40, 130, 'Vegan'),
  ] },
  { state: 'Uttarakhand', foods: [
    dish('Kafuli', 'Leafy greens cooked into a thick, nourishing hill-style curry.', 'Dehradun and Garhwal', 110, 240, 'Vegetarian'),
    dish('Aloo ke gutke', 'Spiced potato preparation often paired with local greens.', 'Nainital and Kumaon', 80, 180, 'Vegan'),
    dish('Bal mithai', 'Local fudge-like sweet coated with tiny sugar balls.', 'Almora and Nainital', 50, 140, 'Vegetarian'),
  ] },
  { state: 'West Bengal', foods: [
    dish('Macher jhol with rice', 'Light Bengali fish curry served with steamed rice.', 'Kolkata', 180, 380, 'Non-vegetarian'),
    dish('Shukto', 'Mild mixed-vegetable preparation traditionally served with rice.', 'Kolkata', 130, 280, 'Vegetarian'),
    dish('Mishti doi', 'Sweetened, set yogurt dessert served chilled.', 'Kolkata', 50, 140, 'Vegetarian'),
  ] },
  { state: 'Jammu and Kashmir', foods: [
    dish('Kashmiri dum aloo', 'Potatoes simmered in a fragrant yogurt-based spice gravy.', 'Srinagar', 150, 320, 'Vegetarian'),
    dish('Kahwa', 'Green tea infused with saffron, cardamom, and nuts.', 'Srinagar and Gulmarg', 50, 130, 'Vegan'),
    dish('Rogan josh', 'Slow-cooked lamb curry with Kashmiri spices.', 'Srinagar', 240, 500, 'Non-vegetarian'),
  ] },
];

export const stayGuides = [
  { state: 'Andhra Pradesh', area: 'Tirupati', baseNightlyRate: 900 },
  { state: 'Arunachal Pradesh', area: 'Tawang', baseNightlyRate: 1300 },
  { state: 'Assam', area: 'Guwahati', baseNightlyRate: 900 },
  { state: 'Bihar', area: 'Bodh Gaya', baseNightlyRate: 750 },
  { state: 'Chhattisgarh', area: 'Raipur', baseNightlyRate: 750 },
  { state: 'Goa', area: 'Panaji', baseNightlyRate: 1400 },
  { state: 'Gujarat', area: 'Ahmedabad', baseNightlyRate: 900 },
  { state: 'Haryana', area: 'Kurukshetra', baseNightlyRate: 850 },
  { state: 'Himachal Pradesh', area: 'Manali', baseNightlyRate: 1300 },
  { state: 'Jharkhand', area: 'Ranchi', baseNightlyRate: 800 },
  { state: 'Karnataka', area: 'Mysuru', baseNightlyRate: 1000 },
  { state: 'Kerala', area: 'Kochi', baseNightlyRate: 1200 },
  { state: 'Madhya Pradesh', area: 'Bhopal', baseNightlyRate: 800 },
  { state: 'Maharashtra', area: 'Pune', baseNightlyRate: 1300 },
  { state: 'Manipur', area: 'Imphal', baseNightlyRate: 900 },
  { state: 'Meghalaya', area: 'Shillong', baseNightlyRate: 1200 },
  { state: 'Mizoram', area: 'Aizawl', baseNightlyRate: 1000 },
  { state: 'Nagaland', area: 'Kohima', baseNightlyRate: 1000 },
  { state: 'Odisha', area: 'Puri', baseNightlyRate: 1100 },
  { state: 'Punjab', area: 'Amritsar', baseNightlyRate: 1000 },
  { state: 'Rajasthan', area: 'Jaipur', baseNightlyRate: 1200 },
  { state: 'Sikkim', area: 'Gangtok', baseNightlyRate: 1200 },
  { state: 'Tamil Nadu', area: 'Chennai', baseNightlyRate: 1100 },
  { state: 'Telangana', area: 'Hyderabad', baseNightlyRate: 1100 },
  { state: 'Tripura', area: 'Agartala', baseNightlyRate: 850 },
  { state: 'Uttar Pradesh', area: 'Varanasi', baseNightlyRate: 1000 },
  { state: 'Uttarakhand', area: 'Rishikesh', baseNightlyRate: 1100 },
  { state: 'West Bengal', area: 'Kolkata', baseNightlyRate: 1200 },
  { state: 'Jammu and Kashmir', area: 'Srinagar', baseNightlyRate: 1300 },
];

export function getRecommendedState(destination) {
  const normalizedDestination = String(destination || '').trim().toLocaleLowerCase();
  if (!normalizedDestination) return undefined;

  const matchingDestination = destinations.find(
    (item) => item.name.toLocaleLowerCase() === normalizedDestination,
  );
  const state = matchingDestination?.state || destination;
  return stayGuides.some((guide) => guide.state === state) ? state : undefined;
}

export function getStayOptions(state) {
  const guide = stayGuides.find((item) => item.state === state);
  if (!guide) return [];

  return [
    {
      name: 'Budget guesthouse',
      category: 'Budget',
      summary: 'A simple private room for travelers who want to keep accommodation costs low.',
      nightlyRate: guide.baseNightlyRate,
      area: guide.area,
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Illustrative budget guesthouse bedroom',
      room: 'Basic private double room; indicative rate per room per night',
      amenities: ['Private bathroom', 'Fan or seasonal cooling', 'Local transport access'],
      bestFor: 'Travelers prioritizing a lower nightly cost',
      cancellation: 'Check the selected property’s cancellation terms before booking.',
      checkIn: 'Usually from 12:00 PM',
      checkOut: 'Usually by 11:00 AM',
    },
    {
      name: 'Comfort hotel',
      category: 'Comfort',
      summary: 'A mid-range room with everyday conveniences for a comfortable sightseeing trip.',
      nightlyRate: Math.round((guide.baseNightlyRate * 2.2) / 50) * 50,
      area: guide.area,
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Illustrative standard hotel bedroom',
      room: 'Standard private double room; indicative rate per room per night',
      amenities: ['Wi-Fi', 'Air conditioning where available', 'Breakfast option', 'Front desk'],
      bestFor: 'Travelers wanting convenient amenities at a mid-range price',
      cancellation: 'Check the selected property’s cancellation terms before booking.',
      checkIn: 'Usually from 2:00 PM',
      checkOut: 'Usually by 11:00 AM',
    },
    {
      name: 'Premium hotel or resort',
      category: 'Premium',
      summary: 'A higher-comfort room with more on-site services for a relaxed stay.',
      nightlyRate: Math.round((guide.baseNightlyRate * 4.5) / 50) * 50,
      area: guide.area,
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Illustrative premium hotel room interior',
      room: 'Premium private double room; indicative rate per room per night',
      amenities: ['Wi-Fi', 'On-site dining', 'Room service', 'Enhanced facilities'],
      bestFor: 'Travelers prioritizing comfort and on-site services',
      cancellation: 'Check the selected property’s cancellation terms before booking.',
      checkIn: 'Usually from 2:00 PM',
      checkOut: 'Usually by 11:00 AM',
    },
  ].sort((first, second) => first.nightlyRate - second.nightlyRate);
}
