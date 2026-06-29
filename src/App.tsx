/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Flame, 
  Utensils, 
  Wifi, 
  ShieldCheck, 
  Bed, 
  Users, 
  Expand, 
  Check, 
  Plus, 
  Minus, 
  Calendar, 
  MapPin, 
  Phone, 
  Star, 
  ArrowRight, 
  ChevronDown, 
  Clock, 
  Menu, 
  X, 
  Award, 
  Activity, 
  Sparkles, 
  Coffee, 
  CheckCircle,
  MessageSquare,
  HelpCircle
} from 'lucide-react';

import { 
  OMAH_BARACK_CONTACT, 
  ROOMS, 
  FACILITIES, 
  REVIEWS, 
  FAQS, 
  ADD_ONS 
} from './data';
import { Room, AddOnService } from './types';

export default function App() {
  // Navigation & Menu State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  // Interactive Room Selection State
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOMS[0].id);
  const selectedRoomDetails = useMemo(() => {
    return ROOMS.find(r => r.id === selectedRoomId) || ROOMS[0];
  }, [selectedRoomId]);

  // Gallery Filtering State
  const [galleryFilter, setGalleryFilter] = useState<'semua' | 'kamar' | 'fasilitas'>('semua');
  
  // Custom Photo List for Gallery
  const galleryItems = [
    { id: 1, type: 'kamar', url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80', title: 'Deluxe Athlete Bed' },
    { id: 2, type: 'kamar', url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80', title: 'Premium Twin Setup' },
    { id: 3, type: 'fasilitas', url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80', title: 'Fitness & Stretching Gear' },
    { id: 4, type: 'fasilitas', url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80', title: 'Clean Ablution & Bathroom' },
    { id: 5, type: 'kamar', url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80', title: 'Championship Family Suite' },
    { id: 6, type: 'fasilitas', url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', title: 'Healthy Dining Lounge' }
  ];

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'semua') return galleryItems;
    return galleryItems.filter(item => item.type === galleryFilter);
  }, [galleryFilter]);

  // Gallery Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // FAQ Accordion State
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  // Interactive Booking Calculator State
  const [calcRoomId, setCalcRoomId] = useState<string>(ROOMS[0].id);
  const [calcCheckIn, setCalcCheckIn] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [calcCheckOut, setCalcCheckOut] = useState<string>(() => {
    const date = new Date();
    date.setDate(date.getDate() + 3); // 2 nights default
    return date.toISOString().split('T')[0];
  });
  const [calcRoomsCount, setCalcRoomsCount] = useState<number>(1);
  const [calcGuests, setCalcGuests] = useState<number>(1);
  const [calcAddOns, setCalcAddOns] = useState<string[]>([]);

  // Calculate dynamic nights from check-in and check-out
  const totalNights = useMemo(() => {
    const start = new Date(calcCheckIn);
    const end = new Date(calcCheckOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return isNaN(diffDays) ? 1 : diffDays || 1;
  }, [calcCheckIn, calcCheckOut]);

  const selectedCalcRoom = useMemo(() => {
    return ROOMS.find(r => r.id === calcRoomId) || ROOMS[0];
  }, [calcRoomId]);

  // Limit guests based on selected room capacity
  const handleRoomChange = (roomId: string) => {
    setCalcRoomId(roomId);
    const room = ROOMS.find(r => r.id === roomId);
    if (room && calcGuests > room.capacity) {
      setCalcGuests(room.capacity);
    }
  };

  const toggleAddOn = (addOnId: string) => {
    setCalcAddOns(prev => 
      prev.includes(addOnId) 
        ? prev.filter(id => id !== addOnId) 
        : [...prev, addOnId]
    );
  };

  // Dynamic pricing calculation
  const baseCost = selectedCalcRoom.price * totalNights * calcRoomsCount;
  
  const addOnsCost = useMemo(() => {
    return calcAddOns.reduce((sum, addOnId) => {
      const service = ADD_ONS.find(a => a.id === addOnId);
      if (!service) return sum;
      
      if (service.unit === 'per_malam') {
        return sum + (service.price * totalNights * calcRoomsCount);
      } else if (service.unit === 'per_orang') {
        return sum + (service.price * calcGuests * totalNights);
      } else { // per_item (one-off)
        return sum + (service.price * calcRoomsCount);
      }
    }, 0);
  }, [calcAddOns, selectedCalcRoom, totalNights, calcRoomsCount, calcGuests]);

  const grandTotal = baseCost + addOnsCost;

  // Format IDR currency
  const formatIDR = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Compile WhatsApp message
  const handleBookingSubmit = () => {
    const formattedCheckIn = new Date(calcCheckIn).toLocaleDateString('id-ID', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    const formattedCheckOut = new Date(calcCheckOut).toLocaleDateString('id-ID', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const activeAddOnsList = calcAddOns.map(id => {
      const service = ADD_ONS.find(a => a.id === id);
      return service ? `- ${service.name} (${formatIDR(service.price)} ${service.unit.replace('_', ' ')})` : '';
    }).filter(Boolean).join('\n');

    const message = `Halo Admin Omah Barack, 

Saya tertarik untuk memesan kamar di *OMAH BARACK Homestay Syariah* melalui website resmi Anda. Berikut rincian rencana kunjungan saya:

🏨 *Kamar:* ${selectedCalcRoom.name}
🔢 *Jumlah Kamar:* ${calcRoomsCount} Kamar
📅 *Check-in:* ${formattedCheckIn}
📅 *Check-out:* ${formattedCheckOut}
⏳ *Durasi:* ${totalNights} Malam
👥 *Jumlah Tamu:* ${calcGuests} Orang

${activeAddOnsList ? `✨ *Layanan Tambahan (Add-ons):*\n${activeAddOnsList}\n` : ''}
💰 *Estimasi Total Biaya:* ${formatIDR(grandTotal)}

Mohon info ketersediaan kamar serta instruksi selanjutnya untuk pembayaran uang muka (DP). Terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${OMAH_BARACK_CONTACT.whatsappFormatted}&text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  // Helper to map string to icon components
  const renderIcon = (iconName: string, className = "w-6 h-6 text-brand-gold-500") => {
    switch (iconName) {
      case 'Compass': return <Compass className={className} id={`icon-${iconName}`} />;
      case 'Flame': return <Flame className={className} id={`icon-${iconName}`} />;
      case 'Utensils': return <Utensils className={className} id={`icon-${iconName}`} />;
      case 'Wifi': return <Wifi className={className} id={`icon-${iconName}`} />;
      case 'ShieldCheck': return <ShieldCheck className={className} id={`icon-${iconName}`} />;
      case 'Award': return <Award className={className} id={`icon-${iconName}`} />;
      default: return <Compass className={className} id={`icon-${iconName}`} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-warm-50 text-brand-emerald-900 selection:bg-brand-gold-200 selection:text-brand-emerald-900 relative overflow-hidden">
      
      {/* Frosted Glass Floating Premium Background Elements */}
      <div className="absolute top-[5%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-indigo-100 to-blue-50 rounded-full blur-[120px] opacity-70 pointer-events-none z-0" />
      <div className="absolute top-[25%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-amber-50 to-orange-100 rounded-full blur-[100px] opacity-60 pointer-events-none z-0" />
      <div className="absolute top-[50%] right-[-5%] w-[550px] h-[550px] bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full blur-[110px] opacity-60 pointer-events-none z-0" />
      <div className="absolute top-[75%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-tr from-amber-50 to-rose-50 rounded-full blur-[100px] opacity-55 pointer-events-none z-0" />
      
      {/* 1. Glassmorphic Sticky Header */}
      <header className="fixed top-4 left-4 right-4 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto glass-effect rounded-[24px] px-6 py-4 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-white/60">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" id="logo-header">
            <div className="w-10 h-10 rounded-xl bg-brand-emerald-600 flex items-center justify-center shadow-md shadow-brand-emerald-900/10 group-hover:bg-brand-emerald-700 transition-all duration-300">
              <Compass className="w-5 h-5 text-brand-gold-200 animate-pulse" />
            </div>
            <div>
              <span className="font-display font-extrabold tracking-tight text-brand-emerald-700 text-lg leading-none block">OMAH BARACK</span>
              <span className="font-sans text-[10px] uppercase tracking-widest text-brand-gold-600 font-semibold leading-none block mt-0.5">Homestay Atlit Syariah</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {['beranda', 'kamar', 'fasilitas', 'galeri', 'faq'].map((item) => (
              <a 
                key={item}
                href={`#${item}`}
                onClick={() => setActiveSection(item)}
                className={`font-sans text-sm font-medium capitalize tracking-wide transition-all duration-300 hover:text-brand-gold-600 relative ${
                  activeSection === item ? 'text-brand-emerald-600' : 'text-brand-emerald-900/70'
                }`}
                id={`nav-link-${item}`}
              >
                {item}
                {activeSection === item && (
                  <motion.span 
                    layoutId="activeNavIndicator" 
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-gold-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-3">
            <a 
              href="#kalkulator" 
              className="hidden sm:inline-flex items-center gap-2 bg-brand-emerald-600 hover:bg-brand-emerald-700 text-white font-sans font-semibold text-xs py-2.5 px-5 rounded-full transition-all duration-300 shadow-md shadow-brand-emerald-900/10 hover:shadow-lg hover:-translate-y-0.5"
              id="cta-quick-book"
            >
              <Calendar className="w-3.5 h-3.5 text-brand-gold-200" />
              <span>Hitung Estimasi</span>
            </a>
            
            <a 
              href={`https://wa.me/${OMAH_BARACK_CONTACT.whatsappFormatted}`}
              target="_blank"
              rel="noreferrer"
              className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-emerald-900 font-sans font-bold text-xs py-2.5 px-5 rounded-full flex items-center gap-2 transition-all duration-300 shadow-md shadow-brand-gold-500/20 hover:-translate-y-0.5"
              id="cta-whatsapp-header"
            >
              <Phone className="w-3.5 h-3.5 text-brand-emerald-950" />
              <span className="hidden xs:inline">WhatsApp Admin</span>
            </a>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-brand-emerald-100/50 text-brand-emerald-900 focus:outline-none transition-colors"
              aria-label="Toggle Mobile Menu"
              id="btn-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-24 left-4 right-4 z-40 md:hidden glass-effect rounded-[24px] p-6 shadow-xl border border-white/60"
            id="mobile-dropdown-menu"
          >
            <div className="flex flex-col gap-4">
              {['beranda', 'kamar', 'fasilitas', 'galeri', 'faq'].map((item) => (
                <a 
                  key={item}
                  href={`#${item}`}
                  onClick={() => {
                    setActiveSection(item);
                    setIsMobileMenuOpen(false);
                  }}
                  className="font-sans text-lg font-semibold capitalize text-brand-emerald-900/80 hover:text-brand-emerald-600 border-b border-brand-emerald-900/5 pb-2 transition-colors"
                  id={`mobile-nav-link-${item}`}
                >
                  {item}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-3">
                <a 
                  href="#kalkulator"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full bg-brand-emerald-600 text-white font-sans font-bold text-center py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm"
                  id="mobile-cta-calc"
                >
                  <Calendar className="w-4 h-4 text-brand-gold-200" />
                  <span>Kalkulator & Pesan Kamar</span>
                </a>
                <a 
                  href={OMAH_BARACK_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-brand-warm-100 text-brand-emerald-950 font-sans font-semibold text-center py-3 rounded-xl flex items-center justify-center gap-2 border border-brand-emerald-900/10"
                  id="mobile-cta-maps"
                >
                  <MapPin className="w-4 h-4 text-brand-gold-600" />
                  <span>Petunjuk Arah Google Maps</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Hero Segment with Luxurious Dark Theme & Subtle Motion */}
      <section id="beranda" className="relative bg-brand-emerald-900 min-h-[92vh] flex items-center pt-32 pb-24 overflow-hidden">
        {/* Ambient Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-radial-[circle_at_bottom_left] from-brand-emerald-700/60 via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-brand-emerald-900 z-0" />
        
        {/* Dynamic Glowing Amber Orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-gold-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-brand-emerald-500/15 rounded-full blur-[100px] animate-pulse" />

        {/* Ambient Decorative Graphic Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left: Large Clean Typography & Bulletproof Selling Points */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Syariah Athlete Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-brand-gold-500/15 border border-brand-gold-500/30 rounded-full px-4 py-1.5 mb-6 shadow-sm shadow-black/10"
              id="hero-badge"
            >
              <Award className="w-4 h-4 text-brand-gold-500 animate-spin-slow" />
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-brand-gold-200">100% Syariah & Atlet Friendly</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-6"
              id="hero-title"
            >
              Istirahat Sempurna Para <span className="text-brand-gold-500 font-normal italic">Juara</span> & Keluarga Mulia.
            </motion.h1>

            {/* Sub-headline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-brand-emerald-100/80 leading-relaxed max-w-xl mb-10"
              id="hero-desc"
            >
              Akomodasi penginapan syariah berstandar atlet pertama di Sleman, Yogyakarta. Tempat memulihkan energi fisik, menenangkan jiwa, dan berkumpul bersama keluarga dengan nyaman dan amanah.
            </motion.p>

            {/* Call to Actions with tactile spring feedback */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
              id="hero-cta-container"
            >
              <a 
                href="#kalkulator" 
                className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-emerald-950 font-sans font-extrabold text-sm py-4 px-8 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-brand-gold-500/10 hover:shadow-brand-gold-500/20 active:scale-95 group"
                id="hero-cta-calc"
              >
                <span>Hitung & Pesan Kamar</span>
                <ArrowRight className="w-4 h-4 text-brand-emerald-950 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a 
                href="#kamar" 
                className="bg-white/5 hover:bg-white/10 text-white font-sans font-bold text-sm py-4 px-8 rounded-xl flex items-center justify-center gap-2 border border-white/10 backdrop-blur-sm transition-all duration-300 active:scale-95"
                id="hero-cta-rooms"
              >
                <span>Lihat Tipe Kamar</span>
              </a>
            </motion.div>

            {/* Quick stats / Highlights list */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 sm:gap-12 mt-12 border-t border-white/10 pt-8 w-full"
              id="hero-highlights"
            >
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-brand-gold-500">10 Min</span>
                <span className="block font-sans text-xs text-brand-emerald-200/70 mt-1 uppercase tracking-wider font-semibold">Ke Stadion Utama</span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-brand-gold-500">100%</span>
                <span className="block font-sans text-xs text-brand-emerald-200/70 mt-1 uppercase tracking-wider font-semibold">Sertifikasi Syariah</span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-brand-gold-500">Bintang 5</span>
                <span className="block font-sans text-xs text-brand-emerald-200/70 mt-1 uppercase tracking-wider font-semibold">Ulasan Google Maps</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right: Premium Image Frame with athletic elegance */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-md aspect-[3/4] rounded-[24px] overflow-hidden shadow-2xl border-4 border-white/10"
              id="hero-image-frame"
            >
              {/* Luxury Room Image */}
              <img 
                src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80" 
                alt="Hotel / Homestay Atlit Syariah Omah Barack" 
                className="w-full h-full object-cover brightness-95"
                referrerPolicy="no-referrer"
              />
              
              {/* Soft Gradient Overlay on bottom of image */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-emerald-950 via-transparent to-transparent" />

              {/* Float Card: Quick Call Info */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-effect-dark rounded-xl border border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-gold-500 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-emerald-900" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-gold-200 font-bold block">Respon Admin Cepat</span>
                    <span className="text-sm font-display font-bold text-white block mt-0.5">{OMAH_BARACK_CONTACT.whatsapp}</span>
                    <span className="text-[11px] text-brand-emerald-100/70 block mt-0.5">Sleman, Daerah Istimewa Yogyakarta</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 3. Section Overlap: Core Benefits Blocks (Tactile Apple-style cards) */}
      <section className="relative z-20 px-6 -mt-16 sm:-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8" id="benefit-cards">
            
            {/* Card 1: Syariah Compliance */}
            <motion.div 
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-[24px] p-8 shadow-[0_15px_40px_rgba(8,60,57,0.04)] border border-brand-emerald-900/5 flex flex-col justify-between"
              id="benefit-card-1"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-emerald-50 flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6 text-brand-emerald-600" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-emerald-950 mb-3">Sertifikasi Syariah Utama</h3>
                <p className="font-sans text-sm text-brand-emerald-900/70 leading-relaxed mb-6">
                  Keamanan moral terjamin. Bebas rokok, minuman beralkohol, dan lingkungan non-muhrim. Penunjuk kiblat, perlengkapan shalat, dan air wudhu mengalir bersih selalu tersedia.
                </p>
              </div>
              <div className="flex items-center gap-2 font-sans text-xs font-extrabold uppercase text-brand-emerald-600 tracking-wider">
                <span>Nyaman & Berkah</span>
                <Check className="w-4 h-4" />
              </div>
            </motion.div>

            {/* Card 2: Athlete Support */}
            <motion.div 
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-[24px] p-8 shadow-[0_15px_40px_rgba(8,60,57,0.04)] border border-brand-emerald-900/5 flex flex-col justify-between"
              id="benefit-card-2"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-gold-100 flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-brand-gold-700" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-emerald-950 mb-3">Sistem Recovery Atlet</h3>
                <p className="font-sans text-sm text-brand-emerald-900/70 leading-relaxed mb-6">
                  Didesain untuk kebugaran prima. Menyediakan sewa Ice Bath (terapi es kristal untuk otot), foam rollers gratis, dapur higienis blender protein, serta rak penyimpanan gear olahraga yang aman.
                </p>
              </div>
              <div className="flex items-center gap-2 font-sans text-xs font-extrabold uppercase text-brand-gold-600 tracking-wider">
                <span>Siap Untuk Bertanding</span>
                <Check className="w-4 h-4" />
              </div>
            </motion.div>

            {/* Card 3: Strategic Location */}
            <motion.div 
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-[24px] p-8 shadow-[0_15px_40px_rgba(8,60,57,0.04)] border border-brand-emerald-900/5 flex flex-col justify-between"
              id="benefit-card-3"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-emerald-50 flex items-center justify-center mb-6">
                  <MapPin className="w-6 h-6 text-brand-emerald-600" />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-emerald-950 mb-3">Lokasi Sangat Strategis</h3>
                <p className="font-sans text-sm text-brand-emerald-900/70 leading-relaxed mb-6">
                  Hanya beberapa menit menuju stadion utama di Sleman & Yogyakarta, kompleks GOR olahraga, pusat fisioterapi, dan kuliner sehat. Akses jalan lebar, parkir luas muat untuk minibus tim atlet.
                </p>
              </div>
              <div className="flex items-center gap-2 font-sans text-xs font-extrabold uppercase text-brand-emerald-600 tracking-wider">
                <span>Akses Cepat</span>
                <Check className="w-4 h-4" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. Interactive Room Selection & Features Comparator */}
      <section id="kamar" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header Segment */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-extrabold uppercase tracking-widest text-brand-gold-600">Pilihan Akomodasi</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-emerald-950 mt-2 mb-4 tracking-tight">Kamar Nyaman Kelas Atlet & Keluarga</h2>
            <p className="font-sans text-sm sm:text-base text-brand-emerald-900/60 leading-relaxed">
              Pilih tipe kamar yang paling sesuai dengan kebutuhan jumlah tim atlet atau rencana wisata syariah keluarga Anda di Yogyakarta.
            </p>
          </div>

          {/* Interactive room layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start" id="room-selection-system">
            
            {/* Rooms Selector Toggles (Left Column) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {ROOMS.map((room) => {
                const isSelected = room.id === selectedRoomId;
                return (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`p-6 rounded-[24px] text-left transition-all duration-300 border focus:outline-none flex flex-col justify-between relative overflow-hidden group ${
                      isSelected 
                        ? 'bg-brand-emerald-600 text-white border-brand-emerald-700 shadow-xl shadow-brand-emerald-900/10' 
                        : 'bg-white text-brand-emerald-900 border-brand-emerald-900/5 hover:border-brand-emerald-600/20 hover:bg-brand-emerald-50/20'
                    }`}
                    id={`room-toggle-${room.id}`}
                  >
                    <div>
                      {/* Price Badge */}
                      <span className={`inline-block text-xs font-bold font-sans uppercase tracking-wider mb-3 px-3 py-1 rounded-full ${
                        isSelected ? 'bg-white/10 text-brand-gold-200' : 'bg-brand-emerald-50 text-brand-emerald-700'
                      }`}>
                        {formatIDR(room.price)} / Malam
                      </span>
                      <h3 className="font-display font-bold text-lg sm:text-xl block">{room.name}</h3>
                      <p className={`font-sans text-xs mt-2 line-clamp-2 ${isSelected ? 'text-brand-emerald-100/80' : 'text-brand-emerald-900/60'}`}>
                        {room.description}
                      </p>
                    </div>

                    {/* Room Capacity Indicators */}
                    <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
                        <Users className="w-4 h-4 shrink-0" />
                        <span>Max {room.capacity} Orang</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
                        <Expand className="w-4 h-4 shrink-0" />
                        <span>{room.size} m²</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Room Detailed Viewer Card (Right Column) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRoomId}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-[24px] overflow-hidden shadow-[0_20px_50px_rgba(8,60,57,0.03)] border border-brand-emerald-900/5 grid grid-cols-1 md:grid-cols-2"
                  id={`room-detail-card-${selectedRoomId}`}
                >
                  {/* Detailed Room Image */}
                  <div className="relative min-h-[300px] md:min-h-full">
                    <img 
                      src={selectedRoomDetails.imageUrl} 
                      alt={selectedRoomDetails.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-brand-emerald-900/90 backdrop-blur-sm text-brand-gold-200 text-xs font-extrabold uppercase px-4 py-1.5 rounded-full border border-white/10 shadow-md">
                      {selectedRoomDetails.bed}
                    </div>
                  </div>

                  {/* Room Details & Highlights */}
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      {/* Athlete Tag */}
                      <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold-600 block mb-1">
                        Sleman Yogyakarta • Syariah Compliant
                      </span>
                      <h3 className="font-display font-extrabold text-2xl text-brand-emerald-950 mb-4">
                        {selectedRoomDetails.name}
                      </h3>
                      <p className="font-sans text-sm text-brand-emerald-900/70 leading-relaxed mb-6">
                        {selectedRoomDetails.description}
                      </p>

                      {/* Regular Facilities list */}
                      <div className="mb-6">
                        <span className="font-display text-xs font-bold text-brand-emerald-950 block uppercase tracking-wider mb-3">
                          Fasilitas Kamar Standar:
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {selectedRoomDetails.features.map((feat, index) => (
                            <div key={index} className="flex items-center gap-2 font-sans text-xs text-brand-emerald-900/80">
                              <CheckCircle className="w-3.5 h-3.5 text-brand-emerald-500 shrink-0" />
                              <span className="line-clamp-1">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Athlete Special Section */}
                      {selectedRoomDetails.isAthleticSpecial && (
                        <div className="bg-brand-emerald-50 border border-brand-emerald-100 p-4 rounded-xl mb-6">
                          <div className="flex items-center gap-2 mb-2">
                            <Activity className="w-4 h-4 text-brand-emerald-600" />
                            <span className="font-display text-xs font-bold text-brand-emerald-700 uppercase tracking-wider">
                              Spesial Fasilitas Atlet & Pemulihan:
                            </span>
                          </div>
                          <ul className="grid grid-cols-1 gap-1.5">
                            {selectedRoomDetails.athleticFeatures.map((feat, index) => (
                              <li key={index} className="flex items-center gap-2 font-sans text-xs text-brand-emerald-800">
                                <Sparkles className="w-3 h-3 text-brand-gold-500 shrink-0 animate-pulse" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Booking Prompt directly linking to Calculator */}
                    <div className="pt-4 border-t border-brand-emerald-900/5 flex flex-col xs:flex-row gap-3 items-stretch xs:items-center justify-between">
                      <div>
                        <span className="text-[10px] text-brand-emerald-900/50 uppercase block">Harga Terbaik Mulai</span>
                        <span className="font-display font-extrabold text-xl text-brand-emerald-700 block">
                          {formatIDR(selectedRoomDetails.price)} <span className="text-xs text-brand-emerald-900/60 font-sans font-normal">/malam</span>
                        </span>
                      </div>
                      
                      <a
                        href="#kalkulator"
                        onClick={() => {
                          setCalcRoomId(selectedRoomId);
                        }}
                        className="bg-brand-emerald-600 hover:bg-brand-emerald-700 text-white font-sans font-bold text-xs py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md shadow-brand-emerald-600/10 hover:shadow-lg active:scale-95"
                        id={`btn-book-room-${selectedRoomId}`}
                      >
                        <span>Pilih Kamar Ini</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Interactive Price Calculator & Bespoke Reservation Builder */}
      <section id="kalkulator" className="py-24 bg-brand-emerald-900 relative overflow-hidden">
        {/* Glowing Orbs for immersive feel */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-gold-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-gold-500">Estimasi Instan & Booking</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2 mb-4 tracking-tight">Kalkulator Biaya Omah Barack</h2>
            <p className="font-sans text-sm text-brand-emerald-100/70 leading-relaxed">
              Atur detail kunjungan Anda, pilih layanan tambahan atlet, hitung harga transparan, lalu lakukan pemesanan instan via WhatsApp resmi admin kami.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch" id="calculator-dashboard">
            
            {/* Input Config Form (Left 7 cols) */}
            <div className="lg:col-span-7 bg-brand-emerald-900/40 border border-white/10 rounded-[24px] p-8 backdrop-blur-md flex flex-col justify-between">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* 1. Room Selection */}
                <div className="sm:col-span-2">
                  <label htmlFor="calc-room-select" className="block text-xs font-bold uppercase tracking-wider text-brand-gold-200 mb-2">Tipe Kamar</label>
                  <div className="relative">
                    <select
                      id="calc-room-select"
                      value={calcRoomId}
                      onChange={(e) => handleRoomChange(e.target.value)}
                      className="w-full bg-brand-emerald-950 text-white rounded-xl py-3 px-4 border border-white/10 font-sans text-sm focus:outline-none focus:border-brand-gold-500 focus:ring-1 focus:ring-brand-gold-500 transition-all appearance-none cursor-pointer"
                    >
                      {ROOMS.map(room => (
                        <option key={room.id} value={room.id} className="bg-brand-emerald-950 text-white">
                          {room.name} — {formatIDR(room.price)}/malam
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold-500 pointer-events-none" />
                  </div>
                </div>

                {/* 2. Check in Date */}
                <div>
                  <label htmlFor="calc-checkin-date" className="block text-xs font-bold uppercase tracking-wider text-brand-gold-200 mb-2">Tanggal Check-In</label>
                  <div className="relative">
                    <input
                      id="calc-checkin-date"
                      type="date"
                      value={calcCheckIn}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => {
                        setCalcCheckIn(e.target.value);
                        // Ensure check-out is at least the next day
                        if (new Date(e.target.value) >= new Date(calcCheckOut)) {
                          const nextDay = new Date(e.target.value);
                          nextDay.setDate(nextDay.getDate() + 1);
                          setCalcCheckOut(nextDay.toISOString().split('T')[0]);
                        }
                      }}
                      className="w-full bg-brand-emerald-950 text-white rounded-xl py-3 px-4 border border-white/10 font-sans text-sm focus:outline-none focus:border-brand-gold-500 transition-all cursor-pointer"
                    />
                  </div>
                </div>

                {/* 3. Check out Date */}
                <div>
                  <label htmlFor="calc-checkout-date" className="block text-xs font-bold uppercase tracking-wider text-brand-gold-200 mb-2">Tanggal Check-Out</label>
                  <div className="relative">
                    <input
                      id="calc-checkout-date"
                      type="date"
                      value={calcCheckOut}
                      min={calcCheckIn}
                      onChange={(e) => {
                        if (new Date(e.target.value) <= new Date(calcCheckIn)) {
                          const nextDay = new Date(calcCheckIn);
                          nextDay.setDate(nextDay.getDate() + 1);
                          setCalcCheckOut(nextDay.toISOString().split('T')[0]);
                        } else {
                          setCalcCheckOut(e.target.value);
                        }
                      }}
                      className="w-full bg-brand-emerald-950 text-white rounded-xl py-3 px-4 border border-white/10 font-sans text-sm focus:outline-none focus:border-brand-gold-500 transition-all cursor-pointer"
                    />
                  </div>
                </div>

                {/* 4. Number of Rooms */}
                <div>
                  <label htmlFor="calc-rooms-count" className="block text-xs font-bold uppercase tracking-wider text-brand-gold-200 mb-2">Jumlah Kamar</label>
                  <div className="flex items-center gap-3 bg-brand-emerald-950 rounded-xl border border-white/10 p-1.5">
                    <button
                      id="btn-decrement-rooms"
                      disabled={calcRoomsCount <= 1}
                      onClick={() => setCalcRoomsCount(calcRoomsCount - 1)}
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-white flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      aria-label="Kurangi Kamar"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-sans font-bold text-white text-sm flex-1 text-center">{calcRoomsCount}</span>
                    <button
                      id="btn-increment-rooms"
                      disabled={calcRoomsCount >= 5}
                      onClick={() => setCalcRoomsCount(calcRoomsCount + 1)}
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-white flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      aria-label="Tambah Kamar"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 5. Guests Count */}
                <div>
                  <label htmlFor="calc-guests-count" className="block text-xs font-bold uppercase tracking-wider text-brand-gold-200 mb-2">
                    Jumlah Tamu 
                    <span className="text-[10px] text-brand-gold-500/80 normal-case ml-1.5">(Max {selectedCalcRoom.capacity * calcRoomsCount} orang)</span>
                  </label>
                  <div className="flex items-center gap-3 bg-brand-emerald-950 rounded-xl border border-white/10 p-1.5">
                    <button
                      id="btn-decrement-guests"
                      disabled={calcGuests <= 1}
                      onClick={() => setCalcGuests(calcGuests - 1)}
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-white flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      aria-label="Kurangi Tamu"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-sans font-bold text-white text-sm flex-1 text-center">{calcGuests}</span>
                    <button
                      id="btn-increment-guests"
                      disabled={calcGuests >= selectedCalcRoom.capacity * calcRoomsCount}
                      onClick={() => setCalcGuests(calcGuests + 1)}
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-white flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      aria-label="Tambah Tamu"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Add Ons Configurator */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <span className="block text-xs font-bold uppercase tracking-wider text-brand-gold-200 mb-4">
                  Layanan Tambahan Kebugaran Atlet (Opsional)
                </span>
                
                <div className="grid grid-cols-1 gap-4">
                  {ADD_ONS.map(addon => {
                    const isChecked = calcAddOns.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        onClick={() => toggleAddOn(addon.id)}
                        className={`p-4 rounded-xl text-left border flex items-start gap-3 transition-all duration-300 focus:outline-none ${
                          isChecked 
                            ? 'bg-brand-emerald-950 border-brand-gold-500 shadow-md shadow-brand-emerald-900/30' 
                            : 'bg-brand-emerald-950/40 border-white/5 hover:bg-brand-emerald-950/80 hover:border-white/15'
                        }`}
                        id={`addon-toggle-${addon.id}`}
                      >
                        {/* Custom visual checkbox */}
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-0.5 transition-all duration-300 ${
                          isChecked 
                            ? 'bg-brand-gold-500 border-brand-gold-500 text-brand-emerald-950' 
                            : 'border-white/20 text-transparent'
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3px]" />
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                            <span className="font-display font-bold text-sm text-white">{addon.name}</span>
                            <span className="font-sans text-xs font-bold text-brand-gold-500 shrink-0">
                              {formatIDR(addon.price)} / {addon.unit.replace('_', ' ')}
                            </span>
                          </div>
                          <p className="font-sans text-xs text-brand-emerald-200/60 mt-1 leading-relaxed">
                            {addon.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Price Preview Invoice Card (Right 5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-[24px] p-8 shadow-[0_30px_70px_rgba(4,31,29,0.2)] border border-brand-emerald-900/5 flex flex-col justify-between" id="invoice-panel">
              
              <div>
                {/* Logo and invoice Title */}
                <div className="flex items-center justify-between border-b border-brand-emerald-900/5 pb-4 mb-6">
                  <div>
                    <span className="font-display font-extrabold text-sm text-brand-emerald-700">OMAH BARACK</span>
                    <span className="block font-sans text-[9px] uppercase tracking-wider text-brand-gold-600 font-bold">Billing Statement</span>
                  </div>
                  <div className="text-right">
                    <span className="bg-brand-emerald-50 text-brand-emerald-700 font-sans font-extrabold text-[10px] uppercase px-3 py-1 rounded-full border border-brand-emerald-100">
                      Draf Estimasi
                    </span>
                  </div>
                </div>

                {/* Room Summary Header */}
                <div className="mb-6">
                  <span className="text-[10px] font-sans uppercase tracking-wider text-brand-emerald-900/40 font-bold block">Unit Terpilih</span>
                  <span className="font-display font-bold text-lg text-brand-emerald-950 mt-1 block">{selectedCalcRoom.name}</span>
                  <p className="font-sans text-xs text-brand-emerald-900/60 mt-1 flex items-center gap-4">
                    <span>{calcRoomsCount} Kamar</span>
                    <span>•</span>
                    <span>{calcGuests} Tamu</span>
                    <span>•</span>
                    <span>{totalNights} Malam</span>
                  </p>
                </div>

                {/* Line Items Pricing Breakdowns */}
                <div className="space-y-4 border-t border-brand-emerald-900/5 pt-6 mb-8">
                  
                  {/* Line Item 1: Base accommodation */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-sans text-xs font-semibold text-brand-emerald-900">Akomodasi Penginapan</span>
                      <span className="block font-mono text-[10px] text-brand-emerald-900/50 mt-0.5">
                        {formatIDR(selectedCalcRoom.price)} x {totalNights} malam x {calcRoomsCount} kamar
                      </span>
                    </div>
                    <span className="font-display font-bold text-sm text-brand-emerald-900 shrink-0">
                      {formatIDR(baseCost)}
                    </span>
                  </div>

                  {/* Line Item 2: Add-Ons listed breakdown */}
                  {calcAddOns.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-dashed border-brand-emerald-900/5">
                      <span className="font-sans text-xs font-bold text-brand-gold-600 block uppercase tracking-wider">
                        Layanan Tambahan:
                      </span>
                      {calcAddOns.map(id => {
                        const srv = ADD_ONS.find(a => a.id === id);
                        if (!srv) return null;
                        
                        let calcLabel = '';
                        let cost = 0;
                        if (srv.unit === 'per_malam') {
                          calcLabel = `${formatIDR(srv.price)} x ${totalNights} malam`;
                          cost = srv.price * totalNights * calcRoomsCount;
                        } else if (srv.unit === 'per_orang') {
                          calcLabel = `${formatIDR(srv.price)} x ${calcGuests} orang x ${totalNights} malam`;
                          cost = srv.price * calcGuests * totalNights;
                        } else {
                          calcLabel = `${formatIDR(srv.price)} (Sewa 1x)`;
                          cost = srv.price * calcRoomsCount;
                        }

                        return (
                          <div key={srv.id} className="flex items-start justify-between gap-4 font-sans text-xs pl-2 border-l border-brand-gold-500/30">
                            <div>
                              <span className="text-brand-emerald-900/80">{srv.name}</span>
                              <span className="block font-mono text-[9px] text-brand-emerald-900/40 mt-0.5">{calcLabel}</span>
                            </div>
                            <span className="font-mono text-brand-emerald-900 shrink-0">{formatIDR(cost)}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Line Item 3: Admin fee / discount block (Free for syariah/athletes) */}
                  <div className="flex items-center justify-between pt-3 border-t border-brand-emerald-900/5">
                    <div>
                      <span className="font-sans text-xs text-brand-emerald-900">PPN & Biaya Layanan</span>
                      <span className="block text-[9px] font-sans uppercase tracking-wider text-brand-emerald-500 font-bold">Gratis Atlet & Syariah</span>
                    </div>
                    <span className="font-sans text-xs font-semibold text-brand-emerald-500 uppercase tracking-widest">Rp 0</span>
                  </div>

                </div>

              </div>

              {/* Absolute Total and Call to Action */}
              <div className="border-t border-brand-emerald-900/10 pt-6">
                
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <span className="font-sans text-xs text-brand-emerald-900/50 uppercase block font-bold">Estimasi Total Biaya</span>
                    <span className="font-sans text-[10px] text-brand-gold-600 font-semibold uppercase tracking-wider">Garansi Transparan</span>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-extrabold text-2xl sm:text-3xl text-brand-emerald-700 block tracking-tight">
                      {formatIDR(grandTotal)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleBookingSubmit}
                  className="w-full bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-emerald-950 font-sans font-extrabold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-brand-gold-500/20 active:scale-[0.98]"
                  id="btn-whatsapp-invoice"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Kirim Pesanan ke WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <span className="block text-[10px] text-brand-emerald-900/40 text-center mt-3 font-sans">
                  Sistem pemesanan aman. Setelah menekan tombol, Anda akan diarahkan ke obrolan WhatsApp terverifikasi kami untuk konfirmasi ketersediaan kamar.
                </span>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 6. High-Standard Premium Facilities Grid */}
      <section id="fasilitas" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-extrabold uppercase tracking-widest text-brand-gold-600">Ekosistem Kebugaran</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-emerald-950 mt-2 mb-4 tracking-tight">Fasilitas Penunjang Latihan & Ibadah</h2>
            <p className="font-sans text-sm text-brand-emerald-900/60 leading-relaxed">
              Kami merancang setiap sudut Omah Barack dengan integrasi fungsional tinggi untuk menjaga stamina fisik atlet dan ketenangan ibadah keluarga Muslim.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="facilities-list-grid">
            {FACILITIES.map((fac) => (
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                key={fac.id}
                className="p-8 rounded-[24px] border border-brand-emerald-900/5 bg-brand-warm-50/50 hover:bg-white hover:shadow-[0_15px_40px_rgba(8,60,57,0.03)] hover:border-brand-gold-500/20 transition-all duration-300 flex flex-col justify-between"
                id={`facility-card-${fac.id}`}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-brand-emerald-900/5 mb-6">
                    {renderIcon(fac.iconName, "w-6 h-6 text-brand-emerald-600")}
                  </div>
                  
                  {/* Category Pill */}
                  <span className={`inline-block font-sans text-[9px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full mb-3 ${
                    fac.category === 'athletic' 
                      ? 'bg-brand-emerald-100 text-brand-emerald-700' 
                      : fac.category === 'syariah' 
                      ? 'bg-brand-gold-200 text-brand-gold-700' 
                      : 'bg-brand-warm-100 text-brand-emerald-900/70'
                  }`}>
                    {fac.category === 'athletic' ? 'Atlit Recovery' : fac.category === 'syariah' ? 'Syariah Compliant' : 'Umum'}
                  </span>

                  <h3 className="font-display font-bold text-lg text-brand-emerald-950 mb-3">{fac.name}</h3>
                  <p className="font-sans text-xs sm:text-sm text-brand-emerald-900/70 leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Gallery with Filter & Apple-inspired Grid */}
      <section id="galeri" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <div>
              <span className="font-sans text-xs font-extrabold uppercase tracking-widest text-brand-gold-600">Dokumentasi</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-emerald-950 mt-2 tracking-tight">Galeri Foto Omah Barack</h2>
            </div>
            
            {/* Gallery Filters (Touch friendly targets) */}
            <div className="flex items-center gap-2 p-1.5 bg-brand-warm-100 rounded-full border border-brand-emerald-900/5 self-start md:self-auto shadow-sm" id="gallery-filters">
              {(['semua', 'kamar', 'fasilitas'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setGalleryFilter(filter)}
                  className={`font-sans text-xs font-extrabold uppercase tracking-wider py-2.5 px-6 rounded-full transition-all focus:outline-none cursor-pointer ${
                    galleryFilter === filter 
                      ? 'bg-brand-emerald-600 text-white shadow-md' 
                      : 'text-brand-emerald-900/60 hover:text-brand-emerald-900'
                  }`}
                  id={`gallery-filter-btn-${filter}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            id="gallery-photos-grid"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, index) => (
                <motion.button
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm border border-brand-emerald-900/5 focus:outline-none cursor-pointer"
                  id={`gallery-photo-${item.id}`}
                >
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle hover glass backdrop with title */}
                  <div className="absolute inset-0 bg-brand-emerald-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="glass-effect-dark w-full p-4 rounded-xl border border-white/10 text-left">
                      <span className="text-[9px] uppercase tracking-wider text-brand-gold-300 font-bold block">
                        {item.type === 'kamar' ? 'Kamar' : 'Fasilitas'}
                      </span>
                      <span className="font-display font-bold text-sm text-white block mt-0.5">{item.title}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-emerald-900/95 z-50 flex items-center justify-center p-4 backdrop-blur-md"
              onClick={() => setLightboxIndex(null)}
              id="gallery-lightbox-modal"
            >
              <button 
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center focus:outline-none"
                aria-label="Close Lightbox"
                id="btn-close-lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              <div 
                className="relative max-w-4xl max-h-[80vh] aspect-[4/3] rounded-[24px] overflow-hidden shadow-2xl border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <img 
                  src={galleryItems[lightboxIndex].url} 
                  alt={galleryItems[lightboxIndex].title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image info bar */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-brand-gold-400 font-bold">
                      {galleryItems[lightboxIndex].type === 'kamar' ? 'Kamar & Istirahat' : 'Fasilitas Pendukung'}
                    </span>
                    <h4 className="text-white font-display font-extrabold text-lg mt-0.5">{galleryItems[lightboxIndex].title}</h4>
                  </div>
                  <span className="font-sans text-xs font-semibold text-white/50">
                    {lightboxIndex + 1} / {galleryItems.length}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 8. Google Maps Integration & Transit Commute Guide */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Location details and customized transit times */}
            <div className="lg:col-span-5 flex flex-col items-start text-left" id="location-guide">
              <span className="font-sans text-xs font-extrabold uppercase tracking-widest text-brand-gold-600">Lokasi & Navigasi</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-emerald-950 mt-2 mb-4 tracking-tight">Mudah Dijangkau, Dekat Pusat Olahraga</h2>
              <p className="font-sans text-sm text-brand-emerald-900/70 leading-relaxed mb-8">
                Omah Barack berlokasi strategis di Sleman, Daerah Istimewa Yogyakarta. Memudahkan para atlet dan official tim menjangkau stadion-stadion tanding utama di Yogyakarta tanpa kendala kemacetan.
              </p>

              {/* Transit checklist styled nicely */}
              <div className="space-y-4 w-full mb-8" id="transit-checklist">
                
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-warm-50 border border-brand-emerald-900/5">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 border border-brand-emerald-900/5 shadow-xs">
                    <Award className="w-4 h-4 text-brand-emerald-600" />
                  </div>
                  <div>
                    <span className="text-xs font-sans text-brand-emerald-900/40 uppercase font-bold block">Stadion Utama Sleman</span>
                    <span className="font-display font-bold text-sm text-brand-emerald-950 mt-0.5 block">Stadion Tridadi • 5 Menit</span>
                    <span className="text-xs text-brand-emerald-900/60 block mt-0.5">Akses langsung jalan kabupaten, bebas macet pagi hari.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-warm-50 border border-brand-emerald-900/5">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 border border-brand-emerald-900/5 shadow-xs">
                    <Activity className="w-4 h-4 text-brand-emerald-600" />
                  </div>
                  <div>
                    <span className="text-xs font-sans text-brand-emerald-900/40 uppercase font-bold block">Kompleks GOR Bulutangkis</span>
                    <span className="font-display font-bold text-sm text-brand-emerald-950 mt-0.5 block">GOR Pangukan & Kolam Renang • 7 Menit</span>
                    <span className="text-xs text-brand-emerald-900/60 block mt-0.5">Sangat ideal untuk pemanasan atau latihan fisik harian tim atlet.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-warm-50 border border-brand-emerald-900/5">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 border border-brand-emerald-900/5 shadow-xs">
                    <Compass className="w-4 h-4 text-brand-emerald-600" />
                  </div>
                  <div>
                    <span className="text-xs font-sans text-brand-emerald-900/40 uppercase font-bold block">Stadion Sepak Bola Sleman</span>
                    <span className="font-display font-bold text-sm text-brand-emerald-950 mt-0.5 block">Stadion Maguwoharjo • 15 Menit</span>
                    <span className="text-xs text-brand-emerald-900/60 block mt-0.5">Melalui rute ring road utara dengan akses jalur yang lebar dan cepat.</span>
                  </div>
                </div>

              </div>

              {/* Action maps button */}
              <a 
                href={OMAH_BARACK_CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-brand-emerald-600 hover:bg-brand-emerald-700 text-white font-sans font-bold text-sm py-4 px-8 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md shadow-brand-emerald-600/10 hover:shadow-lg active:scale-95"
                id="btn-open-gmaps"
              >
                <MapPin className="w-4 h-4 text-brand-gold-200" />
                <span>Petunjuk Arah Google Maps</span>
              </a>

            </div>

            {/* Right: Sleek Interactive Simulated Apple Maps Layout Card */}
            <div className="lg:col-span-7 w-full">
              <div className="bg-brand-warm-50 rounded-[24px] p-4 border border-brand-emerald-900/5 shadow-[0_20px_50px_rgba(8,60,57,0.03)] overflow-hidden relative">
                
                {/* Embed Map Iframe securely with no-referrer policy */}
                <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-sm relative border border-brand-emerald-900/10">
                  <iframe 
                    title="Google Maps Omah Barack"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1198.85244585145!2d110.3725515259461!3d-7.712166542750624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5ece08ea6903%3A0xc6cb1c7df44a7f0e!2sOmah%20Barack!5e0!3m2!1sid!2sid!4v1719445100000!5m2!1sid!2sid" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer"
                    className="grayscale-[20%] contrast-[110%] pointer-events-auto"
                  />
                </div>

                {/* Bottom Address info bar */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-white rounded-xl border border-brand-emerald-900/5 shadow-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-gold-600 block">Alamat Terverifikasi</span>
                    <span className="font-display font-bold text-sm text-brand-emerald-950 mt-0.5 block">OMAH BARACK</span>
                    <p className="font-sans text-xs text-brand-emerald-900/60 mt-1 max-w-sm leading-relaxed">
                      {OMAH_BARACK_CONTACT.address}
                    </p>
                  </div>
                  <a 
                    href={OMAH_BARACK_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-emerald-950 font-sans font-extrabold text-xs py-3 px-5 rounded-lg shrink-0 flex items-center justify-center gap-1.5 transition-colors"
                    id="btn-mini-maps"
                  >
                    <span>Rute Google Maps</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 9. Guest Testimonials with Athletic & Family Focus */}
      <section className="py-24 md:py-32 bg-brand-warm-50">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-extrabold uppercase tracking-widest text-brand-gold-600">Testimoni Pengunjung</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-emerald-950 mt-2 mb-4 tracking-tight">Kisah Puas Dari Lapangan & Keluarga</h2>
            <p className="font-sans text-sm text-brand-emerald-900/60 leading-relaxed">
              Dengarkan langsung ulasan tulus dari para atlet nasional, pelatih tim daerah, hingga keluarga muslim yang telah membuktikan kenyamanan premium di Omah Barack.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-cards">
            {REVIEWS.map((rev) => (
              <div 
                key={rev.id}
                className="bg-white rounded-[24px] p-8 shadow-[0_15px_40px_rgba(8,60,57,0.02)] border border-brand-emerald-900/5 flex flex-col justify-between"
                id={`review-card-${rev.id}`}
              >
                <div>
                  {/* Stars Rating Row */}
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-gold-500 text-brand-gold-500 shrink-0" />
                    ))}
                  </div>

                  <p className="font-sans text-sm text-brand-emerald-900/80 italic leading-relaxed mb-6">
                    "{rev.text}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3.5 pt-4 border-t border-brand-emerald-900/5">
                  <img 
                    src={rev.avatarUrl} 
                    alt={rev.author} 
                    className="w-10 h-10 rounded-full object-cover border border-brand-emerald-900/5"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="font-display font-bold text-sm text-brand-emerald-950 block">{rev.author}</span>
                    <span className="font-sans text-[10px] text-brand-emerald-900/60 mt-0.5 block">{rev.role}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. Frequently Asked Questions (FAQ) Accordions */}
      <section id="faq" className="py-24 md:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="font-sans text-xs font-extrabold uppercase tracking-widest text-brand-gold-600">Butuh Informasi Tambahan?</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-emerald-950 mt-2 mb-4 tracking-tight">Tanya Jawab Syariah & Atlet</h2>
            <p className="font-sans text-sm text-brand-emerald-900/60 leading-relaxed">
              Pelajari aturan menginap syariah dan pengoperasian fasilitas kebugaran atlet kami melalui draf jawaban informatif berikut.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4" id="faq-accordions-group">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="rounded-[24px] border border-brand-emerald-900/5 bg-brand-warm-50/30 overflow-hidden transition-all duration-300"
                  id={`faq-item-${faq.id}`}
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-sans focus:outline-none cursor-pointer"
                    id={`faq-trigger-${faq.id}`}
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-brand-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-display font-bold text-sm sm:text-base text-brand-emerald-950 leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 border border-brand-emerald-900/5 shadow-xs"
                    >
                      <ChevronDown className="w-4 h-4 text-brand-emerald-900/60" />
                    </motion.div>
                  </button>

                  {/* Smooth collapsible height panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-brand-emerald-900/5 text-xs sm:text-sm text-brand-emerald-900/70 leading-relaxed font-sans">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Interactive CTA to WhatsApp if question is not answered */}
          <div className="mt-12 text-center p-6 bg-brand-warm-50 border border-brand-emerald-900/5 rounded-[24px]">
            <span className="font-sans text-xs text-brand-emerald-900/70 block">
              Punya pertanyaan khusus mengenai tim atlet Anda atau kebutuhan rombongan keluarga?
            </span>
            <a 
              href={`https://wa.me/${OMAH_BARACK_CONTACT.whatsappFormatted}?text=Halo%20Admin%20Omah%20Barack,%20saya%20ingin%20bertanya%20mengenai%20fasilitas%20dan%20rombongan...`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-4 font-sans text-xs font-extrabold text-brand-emerald-600 hover:text-brand-gold-600 tracking-wider uppercase transition-colors"
              id="btn-faq-chat-admin"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Tanyakan Langsung ke Admin via WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* 11. Luxury Premium Footer */}
      <footer className="bg-brand-emerald-900 text-white pt-20 pb-12 relative overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-gold-500/5 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            
            {/* Footer Left: Brand info */}
            <div className="md:col-span-5 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-6" id="footer-logo">
                <div className="w-9 h-9 rounded-xl bg-brand-gold-500 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-brand-emerald-900" />
                </div>
                <span className="font-display font-extrabold text-lg text-white tracking-tight">OMAH BARACK</span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-brand-emerald-100/70 leading-relaxed max-w-sm mb-6">
                Akomodasi atlet dan keluarga muslim nomor satu di Sleman, Yogyakarta. Keseimbangan prima antara olahraga, kebersihan moral, dan pelayanan islami yang penuh integritas.
              </p>
              
              {/* Halal Certified logo placeholder styled beautifully */}
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg p-3">
                <ShieldCheck className="w-5 h-5 text-brand-gold-500" />
                <div>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-brand-gold-300 block">Jaminan Ketenangan</span>
                  <span className="text-[11px] font-sans font-semibold text-white block mt-0.5">Halal & Syariah Compliant</span>
                </div>
              </div>
            </div>

            {/* Footer Mid: Quick links */}
            <div className="md:col-span-3">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-brand-gold-400 mb-6">Rute Cepat</h4>
              <ul className="space-y-3 font-sans text-xs">
                {['beranda', 'kamar', 'fasilitas', 'galeri', 'faq'].map((item) => (
                  <li key={item}>
                    <a 
                      href={`#${item}`} 
                      className="text-brand-emerald-200/70 hover:text-white transition-colors capitalize"
                      id={`footer-link-${item}`}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Right: Official coordinates */}
            <div className="md:col-span-4 flex flex-col items-start">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-brand-gold-400 mb-6">Hubungi Admin</h4>
              
              <div className="space-y-4 font-sans text-xs text-brand-emerald-200/70">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-gold-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {OMAH_BARACK_CONTACT.address}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brand-gold-500 shrink-0" />
                  <a href={`https://wa.me/${OMAH_BARACK_CONTACT.whatsappFormatted}`} className="hover:text-white transition-colors font-bold text-brand-gold-300">
                    {OMAH_BARACK_CONTACT.whatsapp}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-brand-gold-500 shrink-0" />
                  <span>Respon Pagi - Malam (07.00 - 21.00 WIB)</span>
                </div>
              </div>

              {/* Instant WhatsApp floating indicator or button */}
              <a 
                href={OMAH_BARACK_CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 text-xs bg-white/5 hover:bg-white/10 text-white py-2.5 px-4 rounded-xl border border-white/10 inline-flex items-center gap-2 transition-all duration-300"
                id="footer-maps-btn"
              >
                <Compass className="w-3.5 h-3.5 text-brand-gold-500" />
                <span>Buka Google Maps</span>
              </a>
            </div>

          </div>

          {/* Copyright row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center sm:justify-between gap-4 font-sans text-[11px] text-brand-emerald-200/40">
            <p>
              © {new Date().getFullYear()} OMAH BARACK Homestay Syariah. Hak Cipta Dilindungi.
            </p>
            <p className="flex items-center gap-1.5">
              <span>Akomodasi Terverifikasi di</span>
              <a 
                href={OMAH_BARACK_CONTACT.mapsUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="text-brand-gold-400 hover:underline"
              >
                Google Maps
              </a>
            </p>
          </div>

        </div>
      </footer>

      {/* Floating Action Bar on Mobile Screen for 100% Touch optimization */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden flex justify-center pointer-events-none">
        <div className="bg-brand-emerald-950/90 backdrop-blur-md rounded-full px-5 py-3 shadow-xl border border-white/10 flex items-center justify-between gap-6 pointer-events-auto max-w-sm w-full">
          <div>
            <span className="block text-[8px] uppercase text-brand-gold-400 font-bold tracking-wider">OMAH BARACK</span>
            <span className="block text-[11px] font-sans font-bold text-white mt-0.5">Booking Instan via WA</span>
          </div>
          
          <a 
            href="#kalkulator"
            className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-emerald-950 font-sans font-extrabold text-xs py-2 px-4 rounded-full flex items-center gap-1.5 shadow-sm transition-colors"
            id="mobile-floating-booking-btn"
          >
            <span>Hitung Biaya</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

    </div>
  );
}
