import React, { useState, useMemo } from "react";
import { Search, Calendar, Clock, MapPin } from "lucide-react";

export default function EventsList({ events, onOpen }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return events;
    return events.filter((e) =>
      [e.name, e.venue, e.city, e.country].some((f) => f.toLowerCase().includes(q))
    );
  }, [query, events]);

  return (
    <section className="py-16 bg-gray-950" id="events">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header + Search */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <h2 className="text-3xl font-bold text-white">Upcoming Events</h2>
          <div className="relative w-full md:w-80">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events..."
              className="w-full border border-blue-600 bg-gray-900 text-white placeholder-gray-400 rounded-xl px-4 py-2 pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <Search size={18} className="absolute right-3 top-2.5 text-blue-400" />
          </div>
        </div>

        {/* Event Cards */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => (
            <div
              key={e.id}
              className="group border border-gray-800 rounded-xl overflow-hidden shadow-lg bg-gray-900 hover:border-blue-600 transition"
            >
              <img
                src={e.image}
                alt={e.name}
                className="h-44 w-full object-cover group-hover:opacity-90 transition"
              />
              <div className="p-5">
                <h3 className="font-semibold text-lg text-white group-hover:text-blue-400 transition">
                  {e.name}
                </h3>
                <p className="text-sm text-gray-400 flex items-center gap-2 mt-2">
                  <Calendar size={14} className="text-blue-400" />
                  {new Date(e.date).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-400 flex items-center gap-2">
                  <Clock size={14} className="text-blue-400" />
                  {e.time}
                </p>
                <p className="text-sm text-gray-400 flex items-center gap-2">
                  <MapPin size={14} className="text-blue-400" />
                  {e.venue}
                </p>
                <p className="mt-3 text-sm text-gray-300 line-clamp-2">{e.short}</p>
                <button
                  onClick={() => onOpen(e)}
                  className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition shadow"
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
