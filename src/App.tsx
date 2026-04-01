import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Search, 
  PlusSquare, 
  ShoppingBag, 
  User, 
  MapPin, 
  Bell, 
  Phone, 
  MessageCircle,
  ChevronRight,
  Star,
  AlertCircle,
  Clock,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Library
} from 'lucide-react';
import { BUSINESSES, NEWS, COMMUNITY_POSTS, SERVICES, INSTITUTIONS, COURSES, MASJIDS, SAMPLE_EVIDENCE_POSTS } from './constants';
import { Business, NewsItem, CommunityPost, ServiceProvider, Institution, CourseOffer, EvidencePost } from './types';
import { PostForm } from './components/PostForm';
import { PostList } from './components/PostList';

// --- Components ---

const LocalityMap = ({ onOpenAbout }: { onOpenAbout: () => void }) => {
  const [selectedLandmark, setSelectedLandmark] = useState<null | { name: string, description: string, x: number, y: number }>(null);

  const landmarks = [
    { id: 'big-mosque', name: 'Big Mosque (Periya Palli)', description: 'The historic central mosque of Melapalayam, built in the 17th century.', x: 100, y: 140 },
    { id: 'hidayathul-islam', name: 'Hidayathul Islam Masjid', description: 'A prominent spiritual center located in Hidayath Nagar.', x: 280, y: 80 },
    { id: 'mohideen-masjid', name: 'Mohideen Masjid', description: 'A well-known Thaikka serving the local community in South Street.', x: 150, y: 60 },
    { id: 'masjidul-abrar', name: 'Masjidul Abrar', description: 'A modern mosque located on the Main Road, known for its architecture.', x: 320, y: 200 },
    { id: 'main-palace', name: 'Main Palace', description: 'A heritage site reflecting the traditional architecture of the region.', x: 210, y: 110 }
  ];

  return (
    <section className="space-y-3">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-base font-bold">Locality Map</h2>
          <p className="text-[10px] text-text-secondary">The Heart of Melapalayam</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">5.2 sq. km</span>
        </div>
      </div>
      
      <div className="relative h-64 bg-[#f0f4f0] rounded-3xl border border-black/5 overflow-hidden shadow-inner p-4" onClick={() => setSelectedLandmark(null)}>
        {/* Stylized Sketch Map using SVG */}
        <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-sm">
          {/* River Tamirabarani (stylized) */}
          <path d="M0 250 Q 100 230 200 260 T 400 240" stroke="#a5d8ff" strokeWidth="12" fill="none" strokeOpacity="0.4" />
          
          {/* Main Roads */}
          <path d="M0 150 Q 200 130 400 170" stroke="#d1d5db" strokeWidth="6" fill="none" />
          <path d="M200 0 L 220 300" stroke="#d1d5db" strokeWidth="6" fill="none" />
          
          {/* Grid Lines for "Map" feel */}
          <path d="M0 50 H 400 M0 100 H 400 M0 200 H 400 M0 250 H 400" stroke="#000" strokeOpacity="0.03" strokeWidth="1" />
          <path d="M50 0 V 300 M100 0 V 300 M150 0 V 300 M250 0 V 300 M300 0 V 300 M350 0 V 300" stroke="#000" strokeOpacity="0.03" strokeWidth="1" />

          {/* Greenery / Parks */}
          <circle cx="50" cy="50" r="30" fill="#0E5E4F" fillOpacity="0.05" />
          <circle cx="350" cy="250" r="40" fill="#0E5E4F" fillOpacity="0.05" />
          
          {/* Landmarks - Masjids (Green Domes) */}
          {/* Big Mosque */}
          <g 
            transform="translate(100, 140)"
            className="cursor-pointer group/landmark"
            onClick={(e) => { e.stopPropagation(); setSelectedLandmark(landmarks[0]); }}
          >
            <circle r="15" fill="#0E5E4F" fillOpacity="0" className="animate-pulse group-hover/landmark:fill-opacity-10 transition-all" />
            <path d="M-10 0 L 10 0 L 10 -10 Q 0 -25 -10 -10 Z" fill="#0E5E4F" className="transition-transform group-hover/landmark:scale-110" />
            <rect x="-12" y="0" width="24" height="4" fill="#0E5E4F" fillOpacity="0.2" />
            <text y="15" className="text-[8px] font-bold fill-primary text-center pointer-events-none" textAnchor="middle">Periya Palli</text>
          </g>

          {/* Hidayathul Islam */}
          <g 
            transform="translate(280, 80)"
            className="cursor-pointer group/landmark"
            onClick={(e) => { e.stopPropagation(); setSelectedLandmark(landmarks[1]); }}
          >
            <circle r="12" fill="#0E5E4F" fillOpacity="0" className="animate-pulse group-hover/landmark:fill-opacity-10 transition-all" />
            <path d="M-8 0 L 8 0 L 8 -8 Q 0 -20 -8 -8 Z" fill="#0E5E4F" className="transition-transform group-hover/landmark:scale-110" />
            <text y="12" className="text-[7px] font-medium fill-text-secondary pointer-events-none" textAnchor="middle">Hidayathul Islam</text>
          </g>

          {/* Mohideen Masjid */}
          <g 
            transform="translate(150, 60)"
            className="cursor-pointer group/landmark"
            onClick={(e) => { e.stopPropagation(); setSelectedLandmark(landmarks[2]); }}
          >
            <circle r="10" fill="#0E5E4F" fillOpacity="0" className="animate-pulse group-hover/landmark:fill-opacity-10 transition-all" />
            <path d="M-6 0 L 6 0 L 6 -6 Q 0 -15 -6 -6 Z" fill="#0E5E4F" className="transition-transform group-hover/landmark:scale-110" />
            <text y="10" className="text-[7px] fill-text-secondary pointer-events-none" textAnchor="middle">Mohideen Masjid</text>
          </g>

          {/* Masjidul Abrar */}
          <g 
            transform="translate(320, 200)"
            className="cursor-pointer group/landmark"
            onClick={(e) => { e.stopPropagation(); setSelectedLandmark(landmarks[3]); }}
          >
            <circle r="11" fill="#0E5E4F" fillOpacity="0" className="animate-pulse group-hover/landmark:fill-opacity-10 transition-all" />
            <path d="M-7 0 L 7 0 L 7 -7 Q 0 -18 -7 -7 Z" fill="#0E5E4F" className="transition-transform group-hover/landmark:scale-110" />
            <text y="12" className="text-[7px] fill-text-secondary pointer-events-none" textAnchor="middle">Masjidul Abrar</text>
          </g>
          
          {/* Main Palace */}
          <g 
            transform="translate(210, 110)"
            className="cursor-pointer group/landmark"
            onClick={(e) => { e.stopPropagation(); setSelectedLandmark(landmarks[4]); }}
          >
            <rect x="-18" y="-18" width="36" height="36" rx="18" fill="#F4C430" fillOpacity="0" className="animate-pulse group-hover/landmark:fill-opacity-10 transition-all" />
            <rect x="-15" y="-15" width="30" height="30" rx="4" fill="#F4C430" fillOpacity="0.2" stroke="#F4C430" strokeWidth="1" className="transition-transform group-hover/landmark:scale-105" />
            <rect x="-8" y="-8" width="16" height="16" rx="2" fill="#0E5E4F" />
            <text y="25" className="text-[9px] font-bold fill-primary pointer-events-none" textAnchor="middle">Main Palace</text>
          </g>
          
          {/* Area Boundary */}
          <path d="M30 30 L 370 20 L 390 280 L 10 290 Z" stroke="#0E5E4F" strokeWidth="1" fill="none" strokeDasharray="4,4" strokeOpacity="0.2" />
        </svg>

        {/* Tooltip */}
        <AnimatePresence>
          {selectedLandmark && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="absolute z-20 pointer-events-auto"
              style={{ 
                left: `${(selectedLandmark.x / 400) * 100}%`, 
                top: `${(selectedLandmark.y / 300) * 100}%`,
                transform: 'translate(-50%, -100%)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-primary text-white p-3 rounded-2xl shadow-2xl border border-white/20 w-52 -mt-8 relative">
                <h4 className="text-[11px] font-bold mb-1">{selectedLandmark.name}</h4>
                <p className="text-[9px] text-white/80 leading-tight mb-2">{selectedLandmark.description}</p>
                <button 
                  onClick={() => {
                    setSelectedLandmark(null);
                    onOpenAbout();
                  }}
                  className="w-full py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-[9px] font-bold transition-colors flex items-center justify-center gap-1"
                >
                  Learn More <ChevronRight size={10} />
                </button>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-primary rotate-45"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Discover Button on Map */}
        <button 
          onClick={(e) => { e.stopPropagation(); onOpenAbout(); }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group z-10"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-secondary rounded-full animate-ping opacity-20"></div>
            <div className="relative bg-secondary text-primary p-4 rounded-full shadow-lg border-2 border-white group-hover:scale-110 transition-transform">
              <Star size={24} className="fill-primary text-secondary" />
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 whitespace-nowrap bg-primary text-white text-[11px] px-3 py-1.5 rounded-xl font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
              Explore History
            </div>
          </div>
        </button>
        
        {/* Floating Stats Overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between pointer-events-none">
          <div className="glass px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[9px] font-bold">12k+ Active</span>
          </div>
          <div className="glass px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-sm">
            <MapPin size={10} className="text-primary" />
            <span className="text-[9px] font-bold">Melapalayam Zone</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const tabs = [
    { id: 'home', icon: HomeIcon, label: 'Home', tamil: 'முகப்பு' },
    { id: 'explore', icon: Search, label: 'Explore', tamil: 'தேடல்' },
    { id: 'post', icon: PlusSquare, label: 'Post', tamil: 'பதிவு' },
    { id: 'orders', icon: ShoppingBag, label: 'Orders', tamil: 'ஆர்டர்' },
    { id: 'profile', icon: User, label: 'Profile', tamil: 'சுயவிவரம்' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-white/20 px-4 py-2 flex justify-around items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${
            activeTab === tab.id ? 'text-primary scale-110' : 'text-text-secondary'
          }`}
        >
          <tab.icon size={22} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
          <span className="text-[10px] font-medium">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = () => (
  <header className="sticky top-0 z-40 glass px-4 py-3 flex justify-between items-center">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">M</div>
      <div>
        <h1 className="text-lg font-heading leading-tight">MyArea</h1>
        <p className="text-[10px] text-text-secondary font-tamil">மேலப்பாளையம்</p>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <button className="p-2 rounded-full hover:bg-black/5 transition-colors relative">
        <Bell size={20} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full border-2 border-white"></span>
      </button>
      <div className="w-8 h-8 rounded-full bg-secondary/20 border border-secondary/30 overflow-hidden">
        <img src="https://i.pravatar.cc/100?u=me" alt="User" referrerPolicy="no-referrer" />
      </div>
    </div>
  </header>
);

// --- Screens ---

const HomeScreen = ({ onSelectBusiness, onCategoryClick, onShowToast, onOpenAbout }: { onSelectBusiness: (b: Business) => void, onCategoryClick: (c: string) => void, onShowToast: (m: string) => void, onOpenAbout: () => void }) => {
  const { isInside } = React.useContext(LocationContext);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-24 px-4 pt-4 space-y-6"
    >
      {/* Location Status Card */}
      <div className="glass rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${isInside ? 'bg-primary/10 text-primary' : 'bg-red-100 text-red-500'}`}>
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-text-secondary">Current Location</p>
            <h3 className="text-sm font-semibold">Melapalayam, Tirunelveli</h3>
          </div>
        </div>
        {isInside && (
          <span className="bg-primary text-white text-[10px] px-2 py-1 rounded-full font-bold animate-pulse">
            INSIDE ZONE
          </span>
        )}
      </div>

      {/* Locality Map Section */}
      <LocalityMap onOpenAbout={onOpenAbout} />

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
        <input 
          type="text" 
          placeholder="Search shops, services, news..."
          className="w-full bg-white border border-black/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
        />
      </div>

      {/* Quick Categories */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-base font-bold">Categories</h2>
          <button 
            onClick={() => onCategoryClick('All')}
            className="text-xs text-primary font-semibold flex items-center gap-1"
          >
            See All <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {['Grocery', 'Hotel', 'Meat', 'Medical'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => onCategoryClick(cat)}
              className="flex flex-col items-center gap-2 active:scale-90 transition-transform"
            >
              <div className="w-14 h-14 neumorph-flat rounded-2xl flex items-center justify-center text-primary">
                <ShoppingBag size={24} />
              </div>
              <span className="text-[10px] font-medium">{cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Student Hub - NEW SECTION */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-base font-bold">Student Hub</h2>
          <button 
            onClick={() => onShowToast('Opening Student Portal...')}
            className="text-xs text-primary font-semibold"
          >
            View All
          </button>
        </div>
        
        {/* Institutions Horizontal Scroll */}
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {INSTITUTIONS.map((inst) => (
            <button 
              key={inst.id}
              onClick={() => onShowToast(`Opening ${inst.name}...`)}
              className="min-w-[160px] glass rounded-2xl overflow-hidden text-left active:scale-95 transition-transform"
            >
              <img src={inst.image} alt={inst.name} className="w-full h-24 object-cover" referrerPolicy="no-referrer" />
              <div className="p-3">
                <div className="flex items-center gap-1 text-primary mb-1">
                  {inst.type === 'College' ? <GraduationCap size={12} /> : <BookOpen size={12} />}
                  <span className="text-[8px] font-bold uppercase">{inst.type}</span>
                </div>
                <h3 className="text-xs font-bold leading-tight line-clamp-1">{inst.name}</h3>
                <p className="text-[9px] text-text-secondary mt-1">{inst.address}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Course Finder */}
        <div className="glass rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <BookOpen size={18} />
            <h3 className="text-sm font-bold">Available Courses</h3>
          </div>
          <div className="space-y-2">
            {COURSES.map((course) => (
              <button 
                key={course.id}
                onClick={() => onShowToast(`Inquiry sent for ${course.courseName}`)}
                className="w-full flex items-center justify-between p-2 rounded-xl bg-black/5 hover:bg-black/10 transition-colors text-left"
              >
                <div>
                  <p className="text-xs font-bold">{course.courseName}</p>
                  <p className="text-[10px] text-text-secondary">{course.provider} • {course.duration}</p>
                </div>
                <ArrowRight size={14} className="text-primary" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masjids Section - NEW */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-base font-bold">Masjids (Spiritual Centers)</h2>
          <button 
            onClick={() => onShowToast('Opening Masjid Directory...')}
            className="text-xs text-primary font-semibold"
          >
            View All
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {MASJIDS.map((masjid) => (
            <button 
              key={masjid.id}
              onClick={() => onShowToast(`Navigating to ${masjid.name}...`)}
              className="min-w-[180px] glass rounded-2xl overflow-hidden text-left active:scale-95 transition-transform"
            >
              <img src={masjid.image} alt={masjid.name} className="w-full h-24 object-cover" referrerPolicy="no-referrer" />
              <div className="p-3">
                <div className="flex items-center gap-1 text-primary mb-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span className="text-[8px] font-bold uppercase">{masjid.type}</span>
                </div>
                <h3 className="text-xs font-bold leading-tight line-clamp-1">{masjid.name}</h3>
                <p className="text-[9px] text-text-secondary mt-1">{masjid.location}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Latest News */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-base font-bold">Local Updates</h2>
          <span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded font-bold">LIVE</span>
        </div>
        <div className="space-y-3">
          {NEWS.map((item) => (
            <button 
              key={item.id} 
              onClick={() => onShowToast(`Opening news: ${item.title}`)}
              className="w-full glass rounded-2xl overflow-hidden flex gap-3 p-2 text-left active:scale-[0.98] transition-transform"
            >
              <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-xl" referrerPolicy="no-referrer" />
              <div className="flex-1 py-1 flex flex-col justify-between">
                <div>
                  {item.tag === 'urgent' && (
                    <span className="text-[8px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold uppercase mb-1 inline-block">Urgent</span>
                  )}
                  <h3 className="text-xs font-bold leading-snug line-clamp-2">{item.title}</h3>
                  <p className="text-[10px] font-tamil text-text-secondary mt-0.5">{item.tamilTitle}</p>
                </div>
                <div className="flex items-center gap-1 text-[9px] text-text-secondary">
                  <Clock size={10} /> {item.timestamp}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Businesses */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-base font-bold">Featured Shops</h2>
          <button 
            onClick={() => onCategoryClick('All')}
            className="text-xs text-primary font-semibold"
          >
            View All
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {BUSINESSES.filter(b => b.popular).map((biz) => (
            <div 
              key={biz.id} 
              onClick={() => onSelectBusiness(biz)}
              className="min-w-[200px] glass rounded-2xl overflow-hidden cursor-pointer active:scale-95 transition-transform"
            >
              <div className="relative h-28">
                <img src={biz.image} alt={biz.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-1.5 py-0.5 rounded-lg flex items-center gap-1 shadow-sm">
                  <Star size={10} className="text-secondary fill-secondary" />
                  <span className="text-[10px] font-bold">{biz.rating}</span>
                </div>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-bold">{biz.name}</h3>
                <p className="text-[10px] text-text-secondary mb-2">{biz.category} • {biz.address}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onShowToast('Order feature coming soon!'); }}
                    className="flex-1 bg-primary text-white py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1"
                  >
                    <ShoppingBag size={12} /> Order
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onShowToast('Opening WhatsApp...'); }}
                    className="p-1.5 bg-green-500 text-white rounded-lg"
                  >
                    <MessageCircle size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Shortcut */}
      <section className="bg-primary rounded-3xl p-5 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-lg font-bold mb-1">Need Help?</h2>
          <p className="text-xs text-white/80 mb-4">Find local electricians, plumbers, and more.</p>
          <button 
            onClick={() => onShowToast('Service directory opening...')}
            className="bg-secondary text-primary px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 active:scale-95 transition-transform"
          >
            Find Services <ArrowRight size={14} />
          </button>
        </div>
        <div className="absolute -right-4 -bottom-4 opacity-10">
          <Phone size={120} />
        </div>
      </section>
    </motion.div>
  );
};

const ExploreScreen = ({ onSelectBusiness, selectedCategory, onCategoryChange, onShowToast }: { onSelectBusiness: (b: Business) => void, selectedCategory: string, onCategoryChange: (c: string) => void, onShowToast: (m: string) => void }) => {
  const filteredBusinesses = BUSINESSES.filter(b => selectedCategory === 'All' || b.category === selectedCategory);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24 px-4 pt-4 space-y-4"
    >
      <h2 className="text-xl font-bold">Explore Melapalayam</h2>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Grocery', 'Hotel', 'Medical', 'Meat', 'Fashion'].map((cat) => (
          <button 
            key={cat} 
            onClick={() => onCategoryChange(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat ? 'bg-primary text-white shadow-lg' : 'glass text-text-secondary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4">
        {filteredBusinesses.map((biz) => (
          <div 
            key={biz.id} 
            onClick={() => onSelectBusiness(biz)}
            className="glass rounded-2xl p-3 flex gap-4 cursor-pointer active:scale-95 transition-transform"
          >
            <img src={biz.image} alt={biz.name} className="w-24 h-24 object-cover rounded-xl" referrerPolicy="no-referrer" />
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-sm font-bold">{biz.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-secondary fill-secondary" />
                    <span className="text-xs font-bold">{biz.rating}</span>
                  </div>
                </div>
                <p className="text-[10px] font-tamil text-text-secondary">{biz.tamilName}</p>
                <p className="text-[10px] text-text-secondary mt-1">{biz.address}</p>
              </div>
              <div className="flex gap-2 mt-2">
                <button className="flex-1 bg-primary/10 text-primary py-1.5 rounded-lg text-[10px] font-bold">View Profile</button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onShowToast(`Calling ${biz.name}...`); }}
                  className="px-3 bg-primary text-white py-1.5 rounded-lg text-[10px] font-bold"
                >
                  Call
                </button>
              </div>
            </div>
          </div>
        ))}
        {filteredBusinesses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary text-sm italic">No shops found in this category.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const PostScreen = ({ 
  onShowToast, 
  evidencePosts, 
  onPostCreated, 
  showForm, 
  setShowForm 
}: { 
  onShowToast: (m: string) => void,
  evidencePosts: EvidencePost[],
  onPostCreated: (post: EvidencePost) => void,
  showForm: boolean,
  setShowForm: (v: boolean) => void
}) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="pb-24 px-4 pt-4 space-y-6"
  >
    <AnimatePresence mode="wait">
      {showForm ? (
        <PostForm 
          key="form"
          onPostCreated={(post) => {
            onPostCreated(post);
            setShowForm(false);
            onShowToast('Evidence post created successfully!');
          }}
          onCancel={() => setShowForm(false)}
        />
      ) : (
        <motion.div
          key="feed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold">Evidence Feed</h2>
              <p className="text-xs text-text-secondary">Community reported issues</p>
            </div>
            <button 
              onClick={() => setShowForm(true)}
              className="bg-primary text-white px-4 py-2 rounded-xl text-xs font-bold active:scale-95 transition-transform flex items-center gap-2"
            >
              <PlusSquare size={16} /> New Evidence
            </button>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Recent Reports</h3>
              <PostList posts={evidencePosts} />
            </section>

            <section className="pt-6 border-t border-black/5">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Community Discussions</h3>
              <div className="space-y-6">
                {COMMUNITY_POSTS.map((post) => (
                  <div key={post.id} className="glass rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <img src={post.authorAvatar} alt={post.author} className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
                      <div>
                        <h3 className="text-sm font-bold">{post.author}</h3>
                        <p className="text-[10px] text-text-secondary">{post.timestamp}</p>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{post.content}</p>
                    <p className="text-xs font-tamil text-text-secondary italic">{post.tamilContent}</p>
                    <div className="flex items-center gap-6 pt-2 border-t border-black/5">
                      <button 
                        onClick={() => onShowToast('Liked!')}
                        className="flex items-center gap-1.5 text-text-secondary hover:text-primary transition-colors active:scale-110"
                      >
                        <Star size={18} /> <span className="text-xs font-medium">{post.likes}</span>
                      </button>
                      <button 
                        onClick={() => onShowToast('Opening comments...')}
                        className="flex items-center gap-1.5 text-text-secondary hover:text-primary transition-colors active:scale-110"
                      >
                        <MessageCircle size={18} /> <span className="text-xs font-medium">{post.comments}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const OrdersScreen = ({ setActiveTab }: { setActiveTab: (t: string) => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="pb-24 px-4 pt-4 flex flex-col items-center justify-center min-h-[60vh] text-center"
  >
    <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mb-4">
      <ShoppingBag size={40} className="text-text-secondary" />
    </div>
    <h2 className="text-lg font-bold">No Active Orders</h2>
    <p className="text-sm text-text-secondary mt-2 max-w-[200px]">Looks like you haven't ordered anything yet. Explore shops to start!</p>
    <button 
      onClick={() => setActiveTab('explore')}
      className="mt-6 bg-primary text-white px-8 py-3 rounded-2xl font-bold text-sm active:scale-95 transition-transform"
    >
      Start Shopping
    </button>
  </motion.div>
);

const ProfileScreen = ({ onShowToast }: { onShowToast: (m: string) => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="pb-24 px-4 pt-4 space-y-6"
  >
    <div className="flex flex-col items-center py-6">
      <div className="w-24 h-24 rounded-3xl neumorph-flat overflow-hidden p-1 mb-4">
        <img src="https://i.pravatar.cc/200?u=me" alt="Profile" className="w-full h-full object-cover rounded-2xl" referrerPolicy="no-referrer" />
      </div>
      <h2 className="text-xl font-bold">User Name</h2>
      <p className="text-sm text-text-secondary">Melapalayam, Ward 15</p>
    </div>

    <div className="space-y-3">
      {[
        { icon: User, label: 'My Profile', tamil: 'எனது சுயவிவரம்' },
        { icon: ShoppingBag, label: 'Order History', tamil: 'ஆர்டர் வரலாறு' },
        { icon: MapPin, label: 'Saved Addresses', tamil: 'முகவரிகள்' },
        { icon: Bell, label: 'Notifications', tamil: 'அறிவிப்புகள்' },
        { icon: AlertCircle, label: 'Help & Support', tamil: 'உதவி' },
      ].map((item) => (
        <button 
          key={item.label} 
          onClick={() => onShowToast(`Opening ${item.label}...`)}
          className="w-full glass p-4 rounded-2xl flex items-center justify-between group active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-4">
            <div className="p-2 bg-primary/5 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-all">
              <item.icon size={20} />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold">{item.label}</p>
              <p className="text-[10px] font-tamil text-text-secondary">{item.tamil}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-text-secondary" />
        </button>
      ))}
    </div>

    <button 
      onClick={() => onShowToast('Logging out...')}
      className="w-full py-4 text-red-500 font-bold text-sm active:scale-95 transition-transform"
    >
      Logout
    </button>
  </motion.div>
);

const BusinessDetail = ({ business, onClose, onShowToast }: { business: Business, onClose: () => void, onShowToast: (m: string) => void }) => (
  <motion.div 
    initial={{ y: '100%' }}
    animate={{ y: 0 }}
    exit={{ y: '100%' }}
    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    className="fixed inset-0 z-[60] glass flex flex-col"
  >
    <div className="relative h-64">
      <img src={business.image} alt={business.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      <button 
        onClick={onClose}
        className="absolute top-4 left-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform"
      >
        <ChevronRight size={24} className="rotate-180" />
      </button>
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
        <h2 className="text-2xl font-bold">{business.name}</h2>
        <p className="text-sm font-tamil opacity-90">{business.tamilName}</p>
      </div>
    </div>

    <div className="flex-1 bg-background rounded-t-3xl -mt-6 p-6 space-y-6 overflow-y-auto">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-secondary/20 text-primary px-3 py-1 rounded-full flex items-center gap-1">
            <Star size={14} className="fill-primary" />
            <span className="text-sm font-bold">{business.rating}</span>
          </div>
          <span className="text-xs text-text-secondary">120+ Reviews</span>
        </div>
        <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">{business.category}</span>
      </div>

      <div className="space-y-2">
        <h3 className="font-bold">Popular Products</h3>
        <div className="grid grid-cols-2 gap-3">
          {(business.products || ['Fresh Items', 'Daily Essentials']).map((prod) => (
            <button 
              key={prod} 
              onClick={() => onShowToast(`Added ${prod} to cart!`)}
              className="glass p-3 rounded-xl flex items-center justify-between active:scale-95 transition-transform text-left"
            >
              <span className="text-xs font-medium">{prod}</span>
              <PlusSquare size={16} className="text-primary" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <div className="flex gap-3">
          <button 
            onClick={() => onShowToast('Order placed successfully!')}
            className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            <ShoppingBag size={20} /> Order Now
          </button>
          <button 
            onClick={() => onShowToast('Opening WhatsApp...')}
            className="w-14 h-14 bg-green-500 text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-95 transition-transform"
          >
            <MessageCircle size={24} />
          </button>
        </div>
        <button 
          onClick={() => onShowToast(`Calling ${business.name}...`)}
          className="w-full border border-primary text-primary py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <Phone size={20} /> Call {business.name}
        </button>
      </div>

      <div className="pt-4">
        <h3 className="font-bold mb-2">Location</h3>
        <p className="text-sm text-text-secondary flex items-center gap-2">
          <MapPin size={16} /> {business.address}
        </p>
      </div>
    </div>
  </motion.div>
);

const MelapalayamDetail = ({ onClose }: { onClose: () => void }) => (
  <motion.div 
    initial={{ x: '100%' }}
    animate={{ x: 0 }}
    exit={{ x: '100%' }}
    className="fixed inset-0 z-[70] bg-background flex flex-col"
  >
    <header className="glass px-4 py-4 flex items-center gap-4">
      <button onClick={onClose} className="p-2 bg-primary/5 rounded-full text-primary">
        <ChevronRight size={24} className="rotate-180" />
      </button>
      <h2 className="text-lg font-bold">About Melapalayam</h2>
    </header>

    <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-12">
      <div className="relative h-48 rounded-3xl overflow-hidden shadow-xl">
        <img src="https://picsum.photos/seed/melapalayam/800/600" alt="Melapalayam" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
          <h3 className="text-2xl font-bold text-white">மேலப்பாளையம்</h3>
        </div>
      </div>

      <section className="space-y-3">
        <div className="flex items-center gap-2 text-primary">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <MapPin size={18} />
          </div>
          <h4 className="font-bold">The Name Origin</h4>
        </div>
        <p className="text-sm leading-relaxed text-text-secondary">
          Melapalayam (மேலப்பாளையம்) is derived from two Tamil words: <span className="font-bold text-primary">"Mela"</span> meaning <span className="italic">West</span> and <span className="font-bold text-primary">"Palayam"</span> meaning a <span className="italic">fortified settlement</span> or cantonment.
        </p>
      </section>

      <section className="space-y-3">
        <div className="flex items-center gap-2 text-primary">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Clock size={18} />
          </div>
          <h4 className="font-bold">Reason for Naming</h4>
        </div>
        <p className="text-sm leading-relaxed text-text-secondary">
          Historically, it served as the <span className="font-bold">Western Military Camp</span> or settlement for the Tirunelveli region during the Nayak and Polygar periods. Being situated to the west of the main Tirunelveli town, it naturally earned its name as the "Western Settlement."
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Star size={18} />
          </div>
          <h4 className="font-bold">What it's Famous For</h4>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          {[
            { title: 'Handloom Weaving', desc: 'Renowned globally for high-quality lungis and hand-woven fabrics.' },
            { title: 'Melapalayam Biryani', desc: 'A unique culinary staple famous across South Tamil Nadu.' },
            { title: 'Islamic Heritage', desc: 'Home to historic mosques and a vibrant, peaceful cultural life.' },
            { title: 'Trade Hub', desc: 'A major center for cattle trade and bustling local commerce.' }
          ].map((item) => (
            <div key={item.title} className="glass p-4 rounded-2xl border-l-4 border-secondary">
              <h5 className="text-sm font-bold text-primary mb-1">{item.title}</h5>
              <p className="text-xs text-text-secondary">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-4">
        <button 
          onClick={onClose}
          className="w-full bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg"
        >
          Explore on Map <ArrowRight size={20} />
        </button>
      </div>
    </div>
  </motion.div>
);

// --- Main App ---

const LocationContext = React.createContext({ isInside: true, setIsInside: (v: boolean) => {} });

const Toast = ({ message, onClose }: { message: string, onClose: () => void }) => (
  <motion.div 
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: 50, opacity: 0 }}
    className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-text-primary text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-2xl z-[100] whitespace-nowrap"
  >
    {message}
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isInside, setIsInside] = useState(true);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [toast, setToast] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);
  const [evidencePosts, setEvidencePosts] = useState<EvidencePost[]>(SAMPLE_EVIDENCE_POSTS);
  const [showPostForm, setShowPostForm] = useState(false);

  const handlePostCreated = (post: EvidencePost) => {
    setEvidencePosts([post, ...evidencePosts]);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    setActiveTab('explore');
  };

  return (
    <LocationContext.Provider value={{ isInside, setIsInside }}>
      <div className="min-h-screen bg-background max-w-md mx-auto relative shadow-2xl overflow-x-hidden">
        <Header />
        
        <main className="min-h-screen">
          <AnimatePresence mode="wait">
            {!isInside && activeTab !== 'profile' ? (
              <motion.div 
                key="outside"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center min-h-[80vh] px-8 text-center"
              >
                <div className="w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
                  <MapPin size={40} />
                </div>
                <h2 className="text-xl font-bold mb-2">Outside Melapalayam</h2>
                <p className="text-sm text-text-secondary mb-8">
                  You are currently outside the service zone. Some features like ordering and community posting are disabled.
                </p>
                <button 
                  onClick={() => setIsInside(true)}
                  className="bg-primary text-white px-6 py-3 rounded-2xl font-bold text-sm"
                >
                  Simulate Inside Zone
                </button>
              </motion.div>
            ) : (
              <>
                {activeTab === 'home' && (
                  <motion.div 
                    key="home"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <HomeScreen 
                      onSelectBusiness={setSelectedBusiness} 
                      onCategoryClick={handleCategoryClick}
                      onShowToast={showToast}
                      onOpenAbout={() => setShowAbout(true)}
                    />
                  </motion.div>
                )}
                {activeTab === 'explore' && (
                  <motion.div 
                    key="explore"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <ExploreScreen 
                      onSelectBusiness={setSelectedBusiness} 
                      selectedCategory={selectedCategory}
                      onCategoryChange={setSelectedCategory}
                      onShowToast={showToast}
                    />
                  </motion.div>
                )}
                {activeTab === 'post' && (
                  <motion.div 
                    key="post"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <PostScreen 
                      onShowToast={showToast} 
                      evidencePosts={evidencePosts}
                      onPostCreated={handlePostCreated}
                      showForm={showPostForm}
                      setShowForm={setShowPostForm}
                    />
                  </motion.div>
                )}
                {activeTab === 'orders' && (
                  <motion.div 
                    key="orders"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <OrdersScreen setActiveTab={setActiveTab} />
                  </motion.div>
                )}
                {activeTab === 'profile' && (
                  <motion.div 
                    key="profile"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <ProfileScreen onShowToast={showToast} />
                  </motion.div>
                )}
              </>
            )}
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {selectedBusiness && (
            <BusinessDetail 
              business={selectedBusiness} 
              onClose={() => setSelectedBusiness(null)} 
              onShowToast={showToast}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showAbout && (
            <MelapalayamDetail onClose={() => setShowAbout(false)} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && <Toast message={toast} onClose={() => setToast(null)} />}
        </AnimatePresence>

        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* Floating Action Button for Emergency */}
        <button className="fixed bottom-20 right-4 w-12 h-12 bg-red-500 text-white rounded-full shadow-lg flex items-center justify-center z-40 animate-bounce">
          <AlertCircle size={24} />
        </button>

        {/* Location Toggle for Demo */}
        <div className="fixed top-20 right-4 z-50">
          <button 
            onClick={() => setIsInside(!isInside)}
            className={`p-2 rounded-lg shadow-lg text-[10px] font-bold transition-all ${isInside ? 'bg-primary text-white' : 'bg-white text-primary border border-primary'}`}
          >
            {isInside ? 'Inside' : 'Outside'}
          </button>
        </div>
      </div>
    </LocationContext.Provider>
  );
}
