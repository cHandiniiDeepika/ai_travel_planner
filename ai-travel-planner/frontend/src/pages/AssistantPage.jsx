import { useState } from 'react';
import PhotoBanner from '../components/PhotoBanner';
import PhotoAttribution from '../components/PhotoAttribution';
import { destinations, getDestinationImageUrl } from '../data/destinations';
import { apiRequest } from '../utils/api';

const starterMessages = [
  { text: 'Plan a 3-day trip to Tirupati within ₹10,000.', destination: 'Tirupati' },
  { text: 'Suggest a spiritual trip in Andhra Pradesh.', destination: 'Varanasi' },
  { text: 'Replace the expensive hotel with a budget option.', destination: 'Kerala' },
];

export default function AssistantPage() {
  const heroDestination = destinations.find((destination) => destination.name === 'Kerala');
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I can help you plan travel routes, accommodations, dining, and itinerary changes for destinations across India.' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    if (!input.trim()) return;
    const message = input.trim();
    setMessages((current) => [...current, { from: 'user', text: message }]);
    setInput('');

    try {
      const data = await apiRequest('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      setMessages((current) => [...current, { from: 'bot', text: data.answer || 'I could not generate an answer for that request.' }]);
    } catch (error) {
      const message = error.message || 'The assistant is temporarily unavailable.';
      setMessages((current) => [...current, { from: 'bot', text: message }]);
    }
  };

  return (
    <div className="space-y-8">
      <PhotoBanner
        image={heroDestination.image}
        eyebrow="A little help along the way"
        title="Your travel companion"
        description="Ask about routes, budgets, local experiences, or ways to make your itinerary work better."
      />

      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="card p-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">Try asking</p>
        <h2 className="display-heading mt-1 text-2xl font-bold text-indigo">Ideas to get started</h2>
        <p className="mt-2 text-sm text-slate-600">Choose a prompt or type your own question.</p>

        <div className="mt-6 space-y-3">
          {starterMessages.map((message) => {
            const destination = destinations.find((place) => place.name === message.destination);
            return (
              <div key={message.text} className="group relative h-36 overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setInput(message.text)}
                  className="absolute inset-0 block h-full w-full text-left"
                >
                  <img src={getDestinationImageUrl(destination.image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-r from-[#092b31]/90 to-[#092b31]/25" />
                  <span className="absolute inset-x-4 bottom-4 text-sm font-semibold leading-6 text-white">{message.text}</span>
                </button>
                {destination.image && typeof destination.image === 'object' && (
                  <PhotoAttribution attribution={destination.image} overlay className="assistant-starter-credit z-10" />
                )}
              </div>
          );})}
        </div>
      </div>

      <div className="card flex h-[620px] flex-col overflow-hidden p-0">
        <div className="border-b border-stone-200 px-6 py-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-indigo">Ask the assistant</h2>
          <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-moss">RAG ready</span>
        </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto bg-[#f5f7f5] p-5">
          {messages.map((message, index) => (
            <div key={`${message.from}-${index}`} className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${message.from === 'user' ? 'ml-auto rounded-br-sm bg-[#123c46] text-white' : 'rounded-bl-sm border border-stone-200 bg-white text-slate-700'}`}>
              {message.text}
            </div>
          ))}
        </div>

        <div className="flex gap-3 border-t border-stone-200 bg-white p-4">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') sendMessage();
            }}
            placeholder="Ask for a place, budget, route, or itinerary change..."
            className="flex-1 rounded-full border border-stone-300 bg-white px-4 py-3 text-sm outline-none focus:border-moss"
          />
          <button onClick={sendMessage} className="rounded-full bg-[#123c46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-moss">Send</button>
        </div>
      </div>
      </div>
    </div>
  );
}
