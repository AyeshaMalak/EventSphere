import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EventsList from "./components/EventsList";
import EventDetail from "./components/EventDetail";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import EVENTS from "./data/events";

export default function App() {
  const [page, setPage] = useState("home");
  const [activeEvent, setActiveEvent] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar current={page} onNavigate={setPage} />

      {/* Home Page */}
      {page === "home" && (
        <>
          <Hero 
            onExplore={() => setPage("events")} 
            onContact={() => setPage("contact")} 
          />
          <EventsList 
            events={EVENTS} 
            onOpen={(e) => {
              setActiveEvent(e);
              setPage("detail");
            }} 
          />
        </>
      )}

      {/* Events Page */}
      {page === "events" && (
        <EventsList 
          events={EVENTS} 
          onOpen={(e) => {
            setActiveEvent(e);
            setPage("detail");
          }} 
        />
      )}

      {/* Event Detail Page */}
      {page === "detail" && activeEvent && (
        <EventDetail 
          event={activeEvent} 
          onBack={() => setPage("events")} 
        />
      )}

      {/* Contact Page */}
     {page === "contact" && <Contact onNavigate={setPage} />}


      {/* Footer */}
      <Footer />
    </div>
  );
}
