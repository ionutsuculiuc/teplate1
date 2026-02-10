"use client";

import { useState, useEffect, useRef } from "react";
import FlipCountdown from "@/components/FlipCountdown";

export default function WeddingPage() {
  const [showNavbar, setShowNavbar] = useState(false);
  const [currentStoryImage, setCurrentStoryImage] = useState(0);
  const [currentScheduleEvent, setCurrentScheduleEvent] = useState(0);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  // Imagini pentru sectiunea Povestea Noastra
  const storyImages = [
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1529634597503-139d3726fed5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
    "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1621112904887-419379ce6824?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "yes",
    guests: "1",
    message: "",
  });

  // Data nuntii
  const weddingDate = new Date("2026-07-15T14:00:00");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aici ar fi logica de trimitere
    setRsvpSubmitted(true);
  };

  // Detecteaza scroll pentru navbar
  useEffect(() => {
    const handleScroll = () => {
      // Arata navbar-ul dupa ce treci de hero (100vh)
      const heroHeight = window.innerHeight;
      setShowNavbar(window.scrollY > heroHeight - 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Slideshow pentru Povestea Noastra
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStoryImage((prev) => (prev + 1) % storyImages.length);
    }, 5000); // Schimba imaginea la fiecare 5 secunde

    return () => clearInterval(interval);
  }, [storyImages.length]);

  // Imagini pentru Programul Zilei
  const scheduleEvents = [
    {
      time: "14:00",
      event: "Ceremonia religioasa",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      time: "15:30",
      event: "Sedinta foto",
      image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      time: "17:00",
      event: "Sosirea invitatilor",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      time: "17:30",
      event: "Cina festiva",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      time: "19:00",
      event: "Primul dans",
      image: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      time: "19:30",
      event: "Petrecere & Distractie",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      time: "23:00",
      event: "Tortul miresei",
      image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
  ];

  // Slideshow pentru Programul Zilei
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScheduleEvent((prev) => (prev + 1) % scheduleEvents.length);
    }, 4000); // Schimba imaginea la fiecare 4 secunde

    return () => clearInterval(interval);
  }, [scheduleEvents.length]);

  // Intersection Observer pentru animatii la scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("section-visible");
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll(".animate-section");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navbar - apare dupa hero */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          showNavbar
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4">
            <div className="flex items-center justify-center">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="h-px w-6 md:w-8 bg-rose-300" />
                <h1 className="font-serif text-xl md:text-2xl text-stone-800 tracking-wide">
                  Maria & Andrei
                </h1>
                <div className="h-px w-6 md:w-8 bg-rose-300" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center px-4 md:px-6 py-16 md:py-20">
          <p className="text-rose-200 tracking-[0.2em] md:tracking-[0.3em] uppercase text-xs md:text-sm mb-4 md:mb-6">
            Va invitam la nunta noastra
          </p>

          <h1 className="font-serif text-5xl md:text-8xl text-white mb-4 drop-shadow-lg">
            Maria & Andrei
          </h1>

          <div className="flex items-center justify-center gap-3 md:gap-4 my-6 md:my-8">
            <div className="h-px w-12 md:w-16 bg-rose-300" />
            <svg
              className="w-5 h-5 md:w-6 md:h-6 text-rose-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <div className="h-px w-12 md:w-16 bg-rose-300" />
          </div>

          <p className="text-2xl md:text-3xl text-white/90 font-light">
            15 Iulie 2026
          </p>
          <p className="text-lg text-white/70 mt-2">Bucuresti, Romania</p>

          {/* Flip Clock Countdown */}
          <div className="mt-10 md:mt-16 flex justify-center">
            <FlipCountdown to={weddingDate} />
          </div>

          <a
            href="#rsvp"
            className="inline-block mt-8 md:mt-12 px-6 md:px-8 py-3 bg-rose-400 text-white rounded-full hover:bg-rose-500 transition-colors shadow-lg text-sm md:text-base"
          >
            Confirma Prezenta
          </a>
        </div>
      </section>

      {/* Divider cu verighete - intre hero si povestea noastra */}
      <div className="relative z-30 h-0">
        {/* Linia de la un capat la altul */}
        <div className="absolute top-0 left-0 right-0 h-0.5 md:h-1 bg-rose-300/60 -translate-y-1/2" />
        {/* Iconul centrat */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-full bg-black/60 backdrop-blur-md border border-rose-300/50 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {/* Verigheta stanga */}
              <circle cx="8" cy="12" r="5" />
              {/* Verigheta dreapta (suprapusa) */}
              <circle cx="16" cy="12" r="5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Povestea Noastra */}
      <section className="animate-section relative py-16 md:py-24 pb-24 md:pb-32 px-4 md:px-6 overflow-hidden">
        {/* Background Slideshow */}
        {storyImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              index === currentStoryImage ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url('${image}')` }}
          />
        ))}
        {/* Overlay cu fade in sus */}
        <div
          className="absolute inset-0 bg-black/60"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 100%)"
          }}
        />

        {/* Wave divider jos - tranzitie catre Detalii Eveniment */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
          <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 96" preserveAspectRatio="none">
            <path d="M0,96 L0,48 Q720,0 1440,48 L1440,96 Z" fill="#f5f5f4" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
            Povestea Noastra
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mb-8 md:mb-12" />

          <p className="text-lg text-white/90 leading-relaxed mb-8">
            Ne-am cunoscut intr-o seara de vara, la o petrecere a prietenilor
            comuni. Din acea clipa, am stiut ca ceva special urmeaza sa se
            intample. Dupa 5 ani de aventuri impreuna, zambete si momente
            nepretuite, suntem gata sa facem urmatorul pas.
          </p>

          <p className="text-lg text-white/90 leading-relaxed">
            Va invitam sa fiti alaturi de noi in aceasta zi speciala, cand vom
            spune "Da" pentru totdeauna.
          </p>

          <div className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8">
            <div className="text-center">
              <div className="relative w-24 h-16 md:w-36 md:h-24 mx-auto mb-2 md:mb-4 flex items-center justify-center">
                {/* Nor forma 1 - fluffy cu arce */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" fill="none">
                  <path d="M10,45 L90,45 A10,10 0 0,0 90,45 A15,15 0 0,0 75,25 A20,20 0 0,0 35,20 A15,15 0 0,0 10,35 A10,10 0 0,0 10,45 Z"
                    fill="rgba(255,255,255,0.15)"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1"
                  />
                </svg>
                <span className="relative z-10 text-base md:text-xl text-white mt-1 md:mt-2" style={{ fontFamily: "'Blantela', Georgia, serif", textShadow: "0 2px 4px rgba(0, 0, 0, 0.4)" }}>2019</span>
              </div>
              <h3 className="font-medium text-white text-sm md:text-base">Prima Intalnire</h3>
              <p className="text-sm text-white/70 mt-2">
                Iunie 2019 - Bucuresti
              </p>
            </div>
            <div className="text-center">
              <div className="relative w-24 h-16 md:w-36 md:h-24 mx-auto mb-2 md:mb-4 flex items-center justify-center">
                {/* Nor forma 2 - mai inalt in mijloc */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" fill="none">
                  <path d="M8,45 L92,45 A12,12 0 0,0 80,30 A18,18 0 0,0 50,12 A18,18 0 0,0 20,30 A12,12 0 0,0 8,45 Z"
                    fill="rgba(255,255,255,0.15)"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1"
                  />
                </svg>
                <span className="relative z-10 text-base md:text-xl text-white mt-1 md:mt-2" style={{ fontFamily: "'Blantela', Georgia, serif", textShadow: "0 2px 4px rgba(0, 0, 0, 0.4)" }}>2023</span>
              </div>
              <h3 className="font-medium text-white text-sm md:text-base">Cererea</h3>
              <p className="text-sm text-white/70 mt-2">
                Decembrie 2023 - Paris
              </p>
            </div>
            <div className="text-center">
              <div className="relative w-24 h-16 md:w-36 md:h-24 mx-auto mb-2 md:mb-4 flex items-center justify-center">
                {/* Nor forma 3 - asimetric spre dreapta */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" fill="none">
                  <path d="M5,45 L95,45 A8,8 0 0,0 85,35 A14,14 0 0,0 70,18 A22,22 0 0,0 30,22 A12,12 0 0,0 5,38 A8,8 0 0,0 5,45 Z"
                    fill="rgba(255,255,255,0.15)"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1"
                  />
                </svg>
                <span className="relative z-10 text-base md:text-xl text-white mt-1 md:mt-2" style={{ fontFamily: "'Blantela', Georgia, serif", textShadow: "0 2px 4px rgba(0, 0, 0, 0.4)" }}>2026</span>
              </div>
              <h3 className="font-medium text-white text-sm md:text-base">Nunta</h3>
              <p className="text-sm text-white/70 mt-2">
                Iulie 2026 - Bucuresti
              </p>
            </div>
          </div>

          {/* Indicatori slideshow */}
          <div className="flex justify-center gap-2 mt-12">
            {storyImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStoryImage(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentStoryImage
                    ? "bg-rose-400 w-6"
                    : "bg-white/50 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detalii Eveniment */}
      <section className="animate-section py-16 md:py-24 px-4 md:px-6 bg-stone-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-stone-800 mb-4 text-center">
            Detalii Eveniment
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mb-10 md:mb-16" />

          <div className="grid md:grid-cols-2 gap-6 md:gap-12">
            {/* Ceremonie */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-5 md:p-8 text-center">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-rose-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {/* Crucea de sus */}
                    <rect x="11" y="1" width="2" height="4" />
                    <rect x="9" y="2" width="6" height="2" />
                    {/* Turla */}
                    <path d="M12 5L8 9H16L12 5Z" />
                    {/* Corpul bisericii */}
                    <rect x="8" y="9" width="8" height="6" />
                    {/* Acoperisul mare */}
                    <path d="M12 9L4 15H20L12 9Z" />
                    {/* Baza bisericii */}
                    <rect x="4" y="15" width="16" height="7" />
                    {/* Usa */}
                    <rect x="10" y="17" width="4" height="5" rx="2" fill="white" />
                    {/* Ferestre */}
                    <rect x="6" y="17" width="2" height="3" fill="white" />
                    <rect x="16" y="17" width="2" height="3" fill="white" />
                  </svg>
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-stone-800 mb-2">
                  Ceremonia Religioasa
                </h3>
                <p className="text-rose-400 font-medium mb-4">14:00</p>
                <p className="text-stone-600 mb-2">Biserica Sfantul Gheorghe</p>
                <p className="text-stone-500 text-sm">
                  Strada Victoriei nr. 25, Sector 1
                </p>
                <p className="text-stone-500 text-sm">Bucuresti</p>
              </div>
              {/* Google Maps Embed */}
              <div className="h-48 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.8444388398076!2d26.0970!3d44.4396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI2JzIyLjYiTiAyNsKwMDUnNDkuMiJF!5e0!3m2!1sen!2sro!4v1620000000000!5m2!1sen!2sro"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Locatie Biserica"
                />
              </div>
            </div>

            {/* Petrecere */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-5 md:p-8 text-center">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-rose-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-stone-800 mb-2">
                  Petrecerea
                </h3>
                <p className="text-rose-400 font-medium mb-4">17:00</p>
                <p className="text-stone-600 mb-2">Casa Vernescu</p>
                <p className="text-stone-500 text-sm">
                  Calea Victoriei nr. 133, Sector 1
                </p>
                <p className="text-stone-500 text-sm">Bucuresti</p>
              </div>
              {/* Google Maps Embed */}
              <div className="h-48 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.4!2d26.0853!3d44.4478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff472f47f047%3A0x493384726f01f!2sCasa%20Vernescu!5e0!3m2!1sen!2sro!4v1620000000000!5m2!1sen!2sro"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Locatie Petrecere"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider Detalii Eveniment -> Program */}
      <div className="relative z-30 h-0">
        {/* Linia de la un capat la altul */}
        <div className="absolute top-0 left-0 right-0 h-0.5 md:h-1 bg-rose-300/60 -translate-y-1/2" />
        {/* Iconul party centrat */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-full bg-stone-100 border border-rose-300/50 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {/* Pahar sampanie stanga */}
              <path d="M8 22h8M12 11v11M5.5 2h13l-1.5 9h-10L5.5 2z"/>
              {/* Bule */}
              <circle cx="9" cy="6" r="0.5" fill="currentColor"/>
              <circle cx="12" cy="5" r="0.5" fill="currentColor"/>
              <circle cx="15" cy="7" r="0.5" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Program */}
      <section className="animate-section relative py-16 md:py-24 px-4 md:px-6 overflow-hidden">
        {/* Background Slideshow */}
        {scheduleEvents.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              index === currentScheduleEvent ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url('${item.image}')` }}
          />
        ))}
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4 text-center">
            Programul Zilei
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mb-10 md:mb-16" />

          <div className="relative">
            {/* Linia centrala - ascunsa pe mobil */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/30 md:-translate-x-1/2" />

            <div className="space-y-8 md:space-y-12">
              {scheduleEvents.map((item, index) => {
                const isActive = index === currentScheduleEvent;

                return (
                  <div
                    key={index}
                    className={`relative transition-all duration-500 ${
                      isActive ? "scale-105" : "scale-100 opacity-60"
                    }`}
                  >
                    {/* Layout mobil - vertical */}
                    <div className="md:hidden flex items-start gap-4 pl-10">
                      {/* Bulina */}
                      <button
                        onClick={() => setCurrentScheduleEvent(index)}
                        className={`absolute left-4 -translate-x-1/2 rounded-full z-10 shadow-md transition-all duration-500 cursor-pointer ${
                          isActive
                            ? "w-5 h-5 bg-rose-400 ring-4 ring-rose-400/30"
                            : "w-3 h-3 bg-white/50 mt-1"
                        }`}
                      />
                      <div className="flex-1">
                        <span
                          className={`font-medium transition-all duration-500 ${
                            isActive ? "text-rose-400 text-xl" : "text-white/70 text-lg"
                          }`}
                        >
                          {item.time}
                        </span>
                        <div
                          className={`rounded-lg p-3 mt-2 transition-all duration-500 ${
                            isActive
                              ? "bg-white/20 backdrop-blur-sm shadow-lg border border-white/30"
                              : "bg-white/10"
                          }`}
                        >
                          <p
                            className={`text-sm transition-all duration-500 ${
                              isActive ? "text-white font-medium" : "text-white/70"
                            }`}
                          >
                            {item.event}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Layout desktop - alternant */}
                    <div className="hidden md:flex items-center">
                      {/* Bulina centrala */}
                      <button
                        onClick={() => setCurrentScheduleEvent(index)}
                        className={`absolute left-1/2 -translate-x-1/2 rounded-full z-10 shadow-md transition-all duration-500 cursor-pointer hover:scale-125 ${
                          isActive
                            ? "w-6 h-6 bg-rose-400 ring-4 ring-rose-400/30"
                            : "w-4 h-4 bg-white/50 hover:bg-white/80"
                        }`}
                      />

                      {index % 2 === 0 ? (
                        <>
                          {/* Ora stanga, descriere dreapta */}
                          <div className="w-1/2 pr-8 text-right">
                            <span
                              className={`font-medium text-lg transition-all duration-500 ${
                                isActive ? "text-rose-400 text-2xl" : "text-white/70"
                              }`}
                            >
                              {item.time}
                            </span>
                          </div>
                          <div className="w-1/2 pl-8">
                            <div
                              className={`rounded-lg p-4 transition-all duration-500 ${
                                isActive
                                  ? "bg-white/20 backdrop-blur-sm shadow-lg border border-white/30"
                                  : "bg-white/10"
                              }`}
                            >
                              <p
                                className={`transition-all duration-500 ${
                                  isActive ? "text-white font-medium" : "text-white/70"
                                }`}
                              >
                                {item.event}
                              </p>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          {/* Descriere stanga, ora dreapta */}
                          <div className="w-1/2 pr-8 text-right">
                            <div
                              className={`rounded-lg p-4 transition-all duration-500 ${
                                isActive
                                  ? "bg-white/20 backdrop-blur-sm shadow-lg border border-white/30"
                                  : "bg-white/10"
                              }`}
                            >
                              <p
                                className={`transition-all duration-500 ${
                                  isActive ? "text-white font-medium" : "text-white/70"
                                }`}
                              >
                                {item.event}
                              </p>
                            </div>
                          </div>
                          <div className="w-1/2 pl-8">
                            <span
                              className={`font-medium text-lg transition-all duration-500 ${
                                isActive ? "text-rose-400 text-2xl" : "text-white/70"
                              }`}
                            >
                              {item.time}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Divider Program -> Galerie */}
      <div className="relative z-30 h-0">
        {/* Linia de la un capat la altul */}
        <div className="absolute top-0 left-0 right-0 h-0.5 md:h-1 bg-rose-300/60 -translate-y-1/2" />
        {/* Iconul inima centrat */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-full bg-stone-100 border border-rose-300/50 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Galerie */}
      <section className="animate-section py-16 md:py-24 px-4 md:px-6 bg-stone-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-stone-800 mb-4 text-center">
            Galerie Foto
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mb-10 md:mb-16" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
            {[
              "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1529634597503-139d3726fed5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1621112904887-419379ce6824?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            ].map((image, index) => (
              <div
                key={index}
                className="aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer group"
              >
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url('${image}')` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider Galerie -> RSVP */}
      <div className="relative z-30 h-0">
        {/* Linia de la un capat la altul */}
        <div className="absolute top-0 left-0 right-0 h-0.5 md:h-1 bg-rose-300/60 -translate-y-1/2" />
        {/* Iconul check-in centrat */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-full bg-stone-100 border border-rose-300/50 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3L22 4"/>
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
            </svg>
          </div>
        </div>
      </div>

      {/* RSVP */}
      <section id="rsvp" className="animate-section relative py-16 md:py-24 px-4 md:px-6 overflow-hidden">
        {/* Background Image - buchet mireasa si papion */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        />
        {/* Overlay transparent */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4 text-center drop-shadow-lg">
            Confirma Prezenta
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mb-6 md:mb-8" />
          <p className="text-center text-white/90 mb-8 md:mb-12 drop-shadow text-sm md:text-base">
            Va rugam sa ne anuntati pana la data de 1 Iulie 2026
          </p>

          {rsvpSubmitted ? (
            <div className="text-center py-12 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-rose-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl text-stone-800 mb-2">
                Multumim pentru confirmare!
              </h3>
              <p className="text-stone-600">
                Abia asteptam sa te vedem la nunta noastra.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6 bg-white/90 backdrop-blur-sm rounded-2xl p-5 md:p-8 shadow-lg">
              <div>
                <label className="block text-sm text-stone-700 mb-2 font-medium">
                  Nume complet *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border-2 border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 shadow-sm text-stone-800"
                  placeholder="Ion Popescu"
                />
              </div>

              <div>
                <label className="block text-sm text-stone-700 mb-2 font-medium">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border-2 border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 shadow-sm text-stone-800"
                  placeholder="ion@email.com"
                />
              </div>

              <div>
                <label className="block text-sm text-stone-700 mb-2 font-medium">
                  Vei participa? *
                </label>
                <select
                  value={formData.attending}
                  onChange={(e) =>
                    setFormData({ ...formData, attending: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border-2 border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 shadow-sm text-stone-800"
                >
                  <option value="yes">Da, voi fi prezent</option>
                  <option value="no">Din pacate, nu pot participa</option>
                </select>
              </div>

              {formData.attending === "yes" && (
                <div>
                  <label className="block text-sm text-stone-700 mb-2 font-medium">
                    Numar de persoane
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({ ...formData, guests: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border-2 border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 shadow-sm text-stone-800"
                  >
                    <option value="1">1 persoana</option>
                    <option value="2">2 persoane</option>
                    <option value="3">3 persoane</option>
                    <option value="4">4 persoane</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm text-stone-700 mb-2 font-medium">
                  Mesaj pentru miri (optional)
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-3 bg-white border-2 border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 shadow-sm text-stone-800 resize-none"
                  placeholder="Felicitari si urari..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-rose-400 text-white rounded-lg hover:bg-rose-500 transition-colors font-medium"
              >
                Trimite Confirmarea
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Divider RSVP -> Informatii Aditionale */}
      <div className="relative z-30 h-0">
        {/* Linia de la un capat la altul */}
        <div className="absolute top-0 left-0 right-0 h-0.5 md:h-1 bg-rose-300/60 -translate-y-1/2" />
        {/* Iconul info centrat */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-full bg-stone-100 border border-rose-300/50 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4"/>
              <path d="M12 8h.01"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Informatii Aditionale */}
      <section className="animate-section py-16 md:py-24 px-4 md:px-6 bg-stone-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-stone-800 mb-4 text-center">
            Informatii Utile
          </h2>
          <div className="w-16 h-px bg-rose-300 mx-auto mb-10 md:mb-16" />

          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            <div className="bg-white rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-rose-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="font-medium text-stone-800 mb-2">Dress Code</h3>
              <p className="text-sm text-stone-600">
                Elegant / Semi-formal
                <br />
                Culori pastelate recomandate
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-rose-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-medium text-stone-800 mb-2">Cadouri</h3>
              <p className="text-sm text-stone-600">
                Prezenta voastra este cel mai
                <br />
                frumos cadou pentru noi
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 md:p-6 text-center">
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-rose-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="font-medium text-stone-800 mb-2">Cazare</h3>
              <p className="text-sm text-stone-600">
                Hotel Marriott - 10% discount
                <br />
                Cod: MARIAANDREI2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider Informatii Aditionale -> Footer */}
      <div className="relative z-30 h-0">
        {/* Linia de la un capat la altul */}
        <div className="absolute top-0 left-0 right-0 h-0.5 md:h-1 bg-rose-300/60 -translate-y-1/2" />
        {/* Iconul verighete centrat */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="p-2 md:p-3 rounded-full bg-stone-800 border border-rose-300/50 shadow-lg">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {/* Verigheta stanga */}
              <circle cx="8" cy="12" r="5" />
              {/* Verigheta dreapta (suprapusa) */}
              <circle cx="16" cy="12" r="5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="animate-section py-12 md:py-16 px-4 md:px-6 bg-stone-800 text-white text-center">
        <h2 className="font-serif text-2xl md:text-3xl mb-4">Maria & Andrei</h2>
        <p className="text-stone-400 mb-8">15 Iulie 2026</p>

        <div className="flex justify-center gap-6 mb-8">
          <a href="#" className="text-stone-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a href="#" className="text-stone-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
            </svg>
          </a>
        </div>

        <p className="text-sm text-stone-500">
          Cu drag, Maria & Andrei
        </p>

        <div className="mt-8 pt-8 border-t border-stone-700">
          <p className="text-xs text-stone-500">
            #MariaAndAndrei2026
          </p>
        </div>
      </footer>
    </div>
  );
}
