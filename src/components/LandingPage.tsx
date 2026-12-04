import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { 
  Landmark, Users, Home, Map as MapIcon, Building2, Eye, FileText, 
  IdCard, HeartHandshake, Megaphone, Briefcase, Image as ImageIcon, 
  MapPin, Compass, Navigation, Phone, Mail, Clock, Facebook, 
  Instagram, Youtube, MessageCircle, Send, ArrowUp, ArrowDown, 
  X, ShieldCheck, Loader2, AlertCircle, ExternalLink, LogIn,
  Paperclip, UploadCloud, Trash2, Award, Calendar, Shield, Heart, School, Layers, Crosshair
} from 'lucide-react';
import { VillageData, FileAttachment } from '../types';

const VILLAGE_COORDS: [number, number] = [-7.196343, 108.165436];
const DEFAULT_ADDRESS = "Kp. Singabarong RT 001 RW 001, Desa Bojonggaok, Kec. Jamanis, Kab. Tasikmalaya, Jawa Barat 46175";

type MapLayerType = 'street' | 'satellite' | 'dark';

const MAP_LAYERS: Record<MapLayerType, { label: string; url: string; fallbackUrl?: string; attribution: string; maxZoom: number }> = {
  street: {
    label: 'Peta Jalan',
    url: 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
    fallbackUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; OpenStreetMap contributors, HOT',
    maxZoom: 19,
  },
  satellite: {
    label: 'Satelit',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    fallbackUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri, Maxar, Earthstar Geographics',
    maxZoom: 18,
  },
  dark: {
    label: 'Mode Gelap',
    url: 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
    fallbackUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; OpenStreetMap contributors, HOT',
    maxZoom: 19,
  },
};

interface LandingPageProps {
  data: VillageData | null;
  loading: boolean;
  onLoginSuccess: () => void;
  onRefreshData: () => void;
}

export default function LandingPage({ data, loading, onLoginSuccess, onRefreshData }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  
  // Contact & Complaint form state
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactFiles, setContactFiles] = useState<FileAttachment[]>([]);
  const [contactSending, setContactSending] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState(false);

  // Lightbox state
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  // Back to top button visibility & scroll progress
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Notifications
  const [toasts, setToasts] = useState<Array<{ id: string; type: 'success' | 'error'; title: string; msg: string }>>([]);

  const addToast = (type: 'success' | 'error', title: string, msg: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, title, msg }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Leaflet map setup refs & state
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [mapLayer, setMapLayer] = useState<MapLayerType>('street');

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDataReady = Boolean(!loading && data);

  // Initialize Leaflet Map (React StrictMode safe with full cleanup & ResizeObserver)
  useEffect(() => {
    if (typeof window === 'undefined' || !isDataReady || !mapRef.current) return;

    const container = mapRef.current;
    // Clear any stale Leaflet container id left over by unexpected DOM reuse
    if ((container as unknown as { _leaflet_id?: number })._leaflet_id && !mapInstance.current) {
      delete (container as unknown as { _leaflet_id?: number })._leaflet_id;
    }

    const map = L.map(container, {
      scrollWheelZoom: false,
      zoomControl: true,
      center: VILLAGE_COORDS,
      zoom: 15,
    });
    mapInstance.current = map;

    // Crisp SVG marker pin with emerald glow halo
    const customHtml = `
      <div style="position:relative;width:36px;height:44px;display:flex;align-items:center;justify-content:center;">
        <span class="map-marker-pulse"></span>
        <svg viewBox="0 0 36 44" width="36" height="44" xmlns="http://www.w3.org/2000/svg" style="position:relative;filter:drop-shadow(0 6px 12px rgba(0,0,0,0.55));">
          <path d="M18 1C8.611 1 1 8.611 1 18c0 12.1 17 25 17 25s17-12.9 17-25C35 8.611 27.389 1 18 1z" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
          <circle cx="18" cy="17.5" r="6" fill="#0a0a0a"/>
          <circle cx="18" cy="17.5" r="2.5" fill="#34d399"/>
        </svg>
      </div>
    `;

    const markerIcon = L.divIcon({
      html: customHtml,
      className: 'bg-transparent border-0',
      iconSize: [36, 44],
      iconAnchor: [18, 43],
      popupAnchor: [0, -40],
    });

    const popupNode = document.createElement('div');
    popupNode.className = 'font-sans p-1 min-w-[200px]';
    const titleEl = document.createElement('strong');
    titleEl.className = 'block text-sm text-emerald-400 mb-1';
    titleEl.textContent = 'Balai Desa Bojonggaok';
    const subtitleEl = document.createElement('span');
    subtitleEl.className = 'block text-xs text-neutral-300 leading-relaxed';
    subtitleEl.textContent = data?.address || DEFAULT_ADDRESS;
    const coordsEl = document.createElement('span');
    coordsEl.className = 'block text-[11px] font-mono text-neutral-500 mt-1.5';
    coordsEl.textContent = `${VILLAGE_COORDS[0].toFixed(6)}, ${VILLAGE_COORDS[1].toFixed(6)}`;
    popupNode.appendChild(titleEl);
    popupNode.appendChild(subtitleEl);
    popupNode.appendChild(coordsEl);

    const marker = L.marker(VILLAGE_COORDS, { icon: markerIcon })
      .addTo(map)
      .bindPopup(popupNode);
    markerRef.current = marker;

    // Village territory circle
    L.circle(VILLAGE_COORDS, {
      radius: 1100,
      color: '#10b981',
      fillColor: '#10b981',
      fillOpacity: 0.08,
      weight: 1.5,
      opacity: 0.45,
      dashArray: '6,8',
    }).addTo(map);

    // Ensure proper dimensions on initial render and layout shifts
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(container);

    const invalidateTimer = window.setTimeout(() => {
      map.invalidateSize({ animate: false });
    }, 250);

    return () => {
      window.clearTimeout(invalidateTimer);
      resizeObserver.disconnect();
      map.remove();
      mapInstance.current = null;
      tileLayerRef.current = null;
      markerRef.current = null;
    };
  }, [isDataReady]);

  // Swap tile layer smoothly on map init or when user switches map style
  useEffect(() => {
    const map = mapInstance.current;
    if (!isDataReady || !map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    const cfg = MAP_LAYERS[mapLayer];
    const nextLayer = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    });

    let fallbackTriggered = false;
    nextLayer.on('tileerror', () => {
      if (!fallbackTriggered && cfg.fallbackUrl && mapInstance.current) {
        fallbackTriggered = true;
        if (tileLayerRef.current) {
          mapInstance.current.removeLayer(tileLayerRef.current);
        }
        const fallbackLayer = L.tileLayer(cfg.fallbackUrl, {
          attribution: '&copy; Esri, HERE, Garmin, OpenStreetMap',
          maxZoom: 18,
        }).addTo(mapInstance.current);
        tileLayerRef.current = fallbackLayer;
      }
    });

    nextLayer.addTo(map);
    tileLayerRef.current = nextLayer;
  }, [mapLayer, isDataReady]);

  // Keep marker popup address synced if data updates
  useEffect(() => {
    if (!markerRef.current || !data) return;
    const popupNode = document.createElement('div');
    popupNode.className = 'font-sans p-1 min-w-[200px]';
    const titleEl = document.createElement('strong');
    titleEl.className = 'block text-sm text-emerald-400 mb-1';
    titleEl.textContent = 'Balai Desa Bojonggaok';
    const subtitleEl = document.createElement('span');
    subtitleEl.className = 'block text-xs text-neutral-300 leading-relaxed';
    subtitleEl.textContent = data.address || DEFAULT_ADDRESS;
    const coordsEl = document.createElement('span');
    coordsEl.className = 'block text-[11px] font-mono text-neutral-500 mt-1.5';
    coordsEl.textContent = `${VILLAGE_COORDS[0].toFixed(6)}, ${VILLAGE_COORDS[1].toFixed(6)}`;
    popupNode.appendChild(titleEl);
    popupNode.appendChild(subtitleEl);
    popupNode.appendChild(coordsEl);
    markerRef.current.setPopupContent(popupNode);
  }, [data]);

  const handleRecenterMap = () => {
    if (!mapInstance.current) return;
    mapInstance.current.setView(VILLAGE_COORDS, 15, { animate: true });
    markerRef.current?.openPopup();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(false);
    
    setTimeout(() => {
      if (loginUser === '3206352002' && loginPass === 'Bjgk2002') {
        sessionStorage.setItem('bojonggaok_auth', 'true');
        addToast('success', 'Akses Diterima', 'Selamat datang kembali, Admin Bojonggaok.');
        onLoginSuccess();
        setLoginModalOpen(false);
      } else {
        setLoginError(true);
        addToast('error', 'Login Gagal', 'Kombinasi password dan username tidak valid!');
      }
      setLoginLoading(false);
    }, 1000);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setUploadingFiles(true);
    const filesToUpload = Array.from(e.target.files) as File[];
    
    for (const file of filesToUpload) {
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve) => {
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      
      try {
        const base64Data = await base64Promise;
        const res = await fetch("/api/upload-base64", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, base64Data })
        });
        const uploadResult = await res.json();
        if (uploadResult.success) {
          setContactFiles(prev => [...prev, {
            name: file.name,
            url: uploadResult.url,
            size: uploadResult.size
          }]);
          addToast('success', 'Layanan Berkas', `File ${file.name} berhasil diunggah.`);
        } else {
          addToast('error', 'Gagal Unggah', `Gagal mengunggah ${file.name}: ${uploadResult.error}`);
        }
      } catch (err) {
        console.error("File upload failed:", err);
        addToast('error', 'Gagal Unggah', `Kesalahan mengunggah file ${file.name}`);
      }
    }
    setUploadingFiles(false);
    e.target.value = '';
  };

  const handleRemoveFile = (index: number) => {
    setContactFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone || !contactSubject || !contactMessage) {
      addToast('error', 'Formulir Kurang Lengkap', 'Silakan isi seluruh kolom wajib.');
      return;
    }
    setContactSending(true);
    
    try {
      const res = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          phone: contactPhone,
          email: contactEmail,
          subject: contactSubject,
          content: contactMessage,
          files: contactFiles
        })
      });
      
      const result = await res.json();
      if (res.ok && result.success) {
        addToast('success', 'Aduan Terkirim', 'Terima kasih! Pengaduan/aspirasi warga berhasil dikirim ke sistem desa.');
        setContactName('');
        setContactPhone('');
        setContactEmail('');
        setContactSubject('');
        setContactMessage('');
        setContactFiles([]);
        onRefreshData();
      } else {
        addToast('error', 'Gagal Mengirim', result.error || 'Terjadi kesalahan saat mengirim pengaduan.');
      }
    } catch (err) {
      console.error(err);
      addToast('error', 'Gagal Mengirim', 'Koneksi ke server gagal. Silakan coba kembali.');
    } finally {
      setContactSending(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center z-50">
        <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mb-4" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">Memuat Sistem Desa...</span>
      </div>
    );
  }

  // Set up fallback images if they are dynamic but empty
  const kadesPhoto = data.kades.photo || "https://picsum.photos/seed/kades-bojonggaok-pro/200/200.jpg";
  const villageProfilImg = data.profilImage || "https://picsum.photos/seed/desa-bojong-padi-pro/800/1000.jpg";
  const villageHeroImg = data.heroImage || "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=1920";

  // Dummy gallery if none stored
  const galleryItems = (data.galeri && data.galeri.length > 0) ? data.galeri : [
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1590055531615-f16d36ffd8ec?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=600",
  ];

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden antialiased font-sans">
      
      {/* SCROLL PROGRESS */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-emerald-300 z-[9999] transition-all duration-150" style={{ width: `${scrollProgress}%` }} id="progressBar" />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-neutral-800/20 transition-all">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <a href="#beranda" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all duration-300 overflow-hidden">
              {data.logoUrl ? (
                <img src={data.logoUrl} alt="Logo Desa" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <Landmark className="text-emerald-400 w-5 h-5" />
              )}
            </div>
            <div className="leading-tight">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 block">Pemerintah Desa</span>
              <span className="text-sm font-serif text-emerald-400">Bojonggaok</span>
            </div>
          </a>
          
          <div className="hidden lg:flex items-center gap-1">
            <a href="#beranda" className="px-4 py-2 text-sm text-neutral-300 hover:text-white rounded-md hover:bg-white/[0.03] transition-all">Beranda</a>
            <a href="#profil" className="px-4 py-2 text-sm text-neutral-400 hover:text-white rounded-md hover:bg-white/[0.03] transition-all">Profil</a>
            <a href="#layanan" className="px-4 py-2 text-sm text-neutral-400 hover:text-white rounded-md hover:bg-white/[0.03] transition-all">Layanan</a>
            <a href="#perangkat" className="px-4 py-2 text-sm text-neutral-400 hover:text-white rounded-md hover:bg-white/[0.03] transition-all">Perangkat</a>
            <a href="#galeri" className="px-4 py-2 text-sm text-neutral-400 hover:text-white rounded-md hover:bg-white/[0.03] transition-all">Galeri</a>
            <a href="#peta" className="px-4 py-2 text-sm text-neutral-400 hover:text-white rounded-md hover:bg-white/[0.03] transition-all">Peta</a>
            <a href="#kontak" className="px-4 py-2 text-sm text-neutral-400 hover:text-white rounded-md hover:bg-white/[0.03] transition-all">Kontak</a>
            <div className="w-px h-5 bg-neutral-800 mx-2" />
            <button 
              onClick={() => setLoginModalOpen(true)}
              className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-bold uppercase tracking-[0.15em] rounded-md transition-all flex items-center gap-2 hover:shadow-lg hover:shadow-emerald-500/20"
            >
              <LogIn className="w-3.5 h-3.5" /> Login Admin
            </button>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-neutral-800 hover:border-neutral-600 transition-colors"
          >
            <span className="text-xl">☰</span>
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#121212]/95 border-b border-neutral-800 p-4 space-y-1 mx-4 mb-4 rounded-xl backdrop-blur-md">
            <a href="#beranda" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-neutral-300 hover:text-white rounded-lg hover:bg-white/5">Beranda</a>
            <a href="#profil" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-neutral-400 hover:text-white rounded-lg hover:bg-white/5">Profil</a>
            <a href="#layanan" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-neutral-400 hover:text-white rounded-lg hover:bg-white/5">Layanan</a>
            <a href="#perangkat" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-neutral-400 hover:text-white rounded-lg hover:bg-white/5">Perangkat</a>
            <a href="#galeri" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-neutral-400 hover:text-white rounded-lg hover:bg-white/5">Galeri</a>
            <a href="#peta" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-neutral-400 hover:text-white rounded-lg hover:bg-white/5">Peta</a>
            <a href="#kontak" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-neutral-400 hover:text-white rounded-lg hover:bg-white/5">Kontak</a>
            <hr className="border-neutral-850 my-2" />
            <button 
              onClick={() => { setLoginModalOpen(true); setMobileMenuOpen(false); }}
              className="w-full text-left px-4 py-3 text-sm text-emerald-400 hover:bg-white/5 rounded-lg flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" /> Login Admin
            </button>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="beranda" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={villageHeroImg} 
            alt="Pemandangan Desa Bojonggaok"  
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25 scale-105"
            style={{ filter: 'contrast(110%)' }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]/35" />
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-400 text-[10px] font-semibold uppercase tracking-[0.2em] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Website Resmi Pemerintah Desa
            </span>
          </div>
          <h1 className="font-serif italic tracking-tight text-5xl md:text-7xl lg:text-[6.5rem] leading-[1.05] mb-6">
            Bojong<span className="text-emerald-400 font-sans font-medium not-italic">gaok</span>
          </h1>
          <p className="text-neutral-400 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Kecamatan Jamanis, Kabupaten Tasikmalaya — Desa yang asri dan harmonis dengan semangat gotong royong dan kemajuan digital.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#profil" 
              className="group px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center gap-2 hover:shadow-lg hover:shadow-emerald-500/20"
            >
              Jelajahi Desa <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a 
              href="#peta" 
              className="px-8 py-3.5 border border-neutral-700 hover:border-neutral-500 text-neutral-300 hover:text-white text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center gap-2 hover:bg-white/[0.02]"
            >
              <MapPin className="w-4 h-4 text-emerald-400" /> Lihat Peta Wilayah
            </a>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="relative z-10 -mt-16 md:-mt-20 px-6 md:px-12 mb-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div className="bg-neutral-900/60 backdrop-blur-md border border-neutral-800/60 rounded-xl p-5 md:p-6 text-center hover:border-emerald-500/20 transition-all">
              <Users className="text-emerald-400/50 w-5 h-5 mb-3 mx-auto" />
              <div className="text-2xl md:text-3xl font-serif text-white mb-0.5">
                {Number(data.statistics.population).toLocaleString('id-ID')}
              </div>
              <div className="text-neutral-500 text-[9px] uppercase tracking-[0.2em]">Jiwa Penduduk</div>
            </div>
            
            <div className="bg-neutral-900/60 backdrop-blur-md border border-neutral-800/60 rounded-xl p-5 md:p-6 text-center hover:border-emerald-500/20 transition-all">
              <Home className="text-emerald-400/50 w-5 h-5 mb-3 mx-auto" />
              <div className="text-2xl md:text-3xl font-serif text-white mb-0.5">
                {Number(data.statistics.families).toLocaleString('id-ID')}
              </div>
              <div className="text-neutral-500 text-[9px] uppercase tracking-[0.2em]">Kepala Keluarga</div>
            </div>

            <div className="bg-neutral-900/60 backdrop-blur-md border border-neutral-800/60 rounded-xl p-5 md:p-6 text-center hover:border-emerald-500/20 transition-all">
              <MapIcon className="text-emerald-400/50 w-5 h-5 mb-3 mx-auto" />
              <div className="text-2xl md:text-3xl font-serif text-white mb-0.5">
                {data.statistics.area} <span className="text-xs text-neutral-500">Ha</span>
              </div>
              <div className="text-neutral-500 text-[9px] uppercase tracking-[0.2em]">Luas Wilayah</div>
            </div>

            <div className="bg-neutral-900/60 backdrop-blur-md border border-neutral-800/60 rounded-xl p-5 md:p-6 text-center hover:border-emerald-500/20 transition-all">
              <Building2 className="text-emerald-400/50 w-5 h-5 mb-3 mx-auto" />
              <div className="text-2xl md:text-3xl font-serif text-white mb-0.5">
                {data.statistics.hamlets} <span className="text-xs text-neutral-500">Dusun</span>
              </div>
              <div className="text-neutral-500 text-[9px] uppercase tracking-[0.2em]">Wilayah Admin</div>
            </div>
          </div>
        </div>
      </section>

      {/* PROFIL SECTION */}
      <section id="profil" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-2xl shadow-emerald-500/5">
                <div className="aspect-[4/5]">
                  <img 
                    src={villageProfilImg} 
                    alt="Suasana Desa Bojonggaok" 
                    className="w-full h-full object-cover transition-all duration-750" 
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 -right-3 md:-right-5 bg-neutral-900/90 border border-neutral-800 backdrop-blur-md rounded-xl p-5 shadow-2xl">
                <div className="text-emerald-400 text-3xl font-serif font-medium mb-0.5">
                  {Number(data.statistics.population).toLocaleString('id-ID')}
                </div>
                <div className="text-neutral-500 text-[9px] uppercase tracking-[0.2em]">Terhubung Online</div>
              </div>
            </div>

            <div>
              <span className="text-emerald-400 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 block">Profil Desa</span>
              <h2 className="font-serif tracking-tight text-3xl md:text-4xl mb-3">Tentang Desa <span className="italic text-emerald-400">Bojonggaok</span></h2>
              <div className="w-16 h-px bg-gradient-to-r from-emerald-500 to-transparent mb-7" />
              <p className="text-neutral-300 text-sm leading-[1.9] mb-5">
                {data.aboutText1 || `Desa Bojonggaok merupakan salah satu desa yang terletak di Kecamatan Jamanis, Kabupaten Tasikmalaya, Provinsi Jawa Barat. Dengan luas wilayah sekitar ${data.statistics.area} hektar, desa ini dikelilingi oleh persawahan subur dan perbukitan asri yang menopang ketahanan pangan lokal.`}
              </p>
              <p className="text-neutral-500 text-sm leading-[1.9] mb-8">
                {data.aboutText2 || "Masyarakat Desa Bojonggaok sebagian besar bermata pencaharian di bidang pertanian, peternakan, kerajinan lokal dan wirausaha industri rumahan. Semangat gotong royong terwujud tinggi di segenap dusun demi pembangunan bersama yang maju dan humanis."}
              </p>
              
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="border border-neutral-850 rounded-xl p-5 hover:border-emerald-500/20 transition-all">
                  <Users className="text-emerald-400/50 mb-3 w-5 h-5" />
                  <div className="text-2xl font-serif text-white mb-0.5">
                    {Number(data.statistics.population).toLocaleString('id-ID')}
                  </div>
                  <div className="text-neutral-600 text-[9px] uppercase tracking-[0.2em]">Jiwa Penduduk</div>
                </div>
                <div className="border border-neutral-850 rounded-xl p-5 hover:border-emerald-500/20 transition-all">
                  <Home className="text-emerald-400/50 mb-3 w-5 h-5" />
                  <div className="text-2xl font-serif text-white mb-0.5">
                    {Number(data.statistics.families).toLocaleString('id-ID')}
                  </div>
                  <div className="text-neutral-600 text-[9px] uppercase tracking-[0.2em]">Kepala Keluarga</div>
                </div>
                <div className="border border-neutral-850 rounded-xl p-5 hover:border-emerald-500/20 transition-all">
                  <MapIcon className="text-emerald-400/50 mb-3 w-5 h-5" />
                  <div className="text-2xl font-serif text-white mb-0.5">
                    {data.statistics.area} <span className="text-xs text-neutral-600">Ha</span>
                  </div>
                  <div className="text-neutral-600 text-[9px] uppercase tracking-[0.2em]">Luas Wilayah</div>
                </div>
                <div className="border border-neutral-850 rounded-xl p-5 hover:border-emerald-500/20 transition-all">
                  <Building2 className="text-emerald-400/50 mb-3 w-5 h-5" />
                  <div className="text-2xl font-serif text-white mb-0.5">
                    {data.statistics.rt}/{data.statistics.rw}
                  </div>
                  <div className="text-neutral-600 text-[9px] uppercase tracking-[0.2em]">RT / RW Wilayah</div>
                </div>
              </div>

              <div className="border-l-2 border-emerald-500/30 pl-6">
                <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                  <Eye className="text-emerald-400 w-4 h-4" /> Visi Desa
                </h4>
                <p className="text-neutral-450 text-sm leading-relaxed italic">
                  "{data.visionText || "Mewujudkan Desa Bojonggaok yang Maju, Pinter Mandiri, dan Sejahtera melalui Pemberdayaan Ekonomi Kreatif Masyarakat dan Pengelolaan Potensi Agraris yang Berkelanjutan."}"
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICE SECTION */}
      <section id="layanan" className="py-24 md:py-32 px-6 md:px-12 border-t border-neutral-900/50 bg-[#070707]/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-emerald-400 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 block">Layanan Publik</span>
            <h2 className="font-serif tracking-tight text-3xl md:text-4xl mb-4">Layanan Terpadu <span className="italic text-emerald-400">Pemerintahan</span></h2>
            <div className="w-16 h-px bg-emerald-500/40 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(!data || !data.services || data.services.length === 0) ? (
              <div className="col-span-full text-center py-12 text-neutral-500 text-sm border border-dashed border-neutral-850 rounded-xl">
                Belum ada layanan publik yang dikonfigurasi.
              </div>
            ) : (
              data.services.map((s) => {
                const renderIcon = () => {
                  switch (s.iconName) {
                    case 'FileText': return <FileText className="text-emerald-400 w-6 h-6" />;
                    case 'IdCard': return <IdCard className="text-emerald-400 w-6 h-6" />;
                    case 'MapIcon': return <MapIcon className="text-emerald-400 w-6 h-6" />;
                    case 'Home': return <Home className="text-emerald-400 w-6 h-6" />;
                    case 'HeartHandshake': return <HeartHandshake className="text-emerald-400 w-6 h-6" />;
                    case 'Megaphone': return <Megaphone className="text-emerald-400 w-6 h-6" />;
                    case 'Award': return <Award className="text-emerald-400 w-6 h-6" />;
                    case 'Calendar': return <Calendar className="text-emerald-400 w-6 h-6" />;
                    case 'Shield': return <Shield className="text-emerald-400 w-6 h-6" />;
                    case 'Heart': return <Heart className="text-emerald-400 w-6 h-6" />;
                    case 'School': return <School className="text-emerald-400 w-6 h-6" />;
                    case 'Briefcase': return <Briefcase className="text-emerald-400 w-6 h-6" />;
                    case 'Users': return <Users className="text-emerald-400 w-6 h-6" />;
                    case 'Landmark': return <Landmark className="text-emerald-400 w-6 h-6" />;
                    default: return <FileText className="text-emerald-400 w-6 h-6" />;
                  }
                };

                return (
                  <div key={s.id} className="border border-neutral-850 rounded-xl p-7 hover:border-emerald-500/20 hover:-translate-y-1 hover:bg-neutral-900/20 transition-all group duration-300">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 transition-colors">
                      {renderIcon()}
                    </div>
                    <h4 className="font-serif text-lg mb-2 group-hover:text-emerald-400 transition-colors">{s.title}</h4>
                    <p className="text-neutral-600 text-sm leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* STAFF & PERANGKAT SECTION */}
      <section id="perangkat" className="py-24 md:py-32 px-6 md:px-12 border-t border-neutral-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-emerald-400 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 block">Perangkat Desa</span>
            <h2 className="font-serif tracking-tight text-3xl md:text-4xl mb-4">Kepala Desa & <span className="italic text-emerald-400">Staf Staf Inti</span></h2>
            <div className="w-16 h-px bg-emerald-500/40 mx-auto mt-6" />
          </div>

          {/* KEPALA DESA CARD */}
          <div className="flex justify-center mb-16">
            <div className="border border-emerald-500/15 rounded-2xl p-8 md:p-10 max-w-sm w-full text-center hover:border-emerald-500/35 hover:-translate-y-1 bg-gradient-to-b from-emerald-500/[0.03] to-transparent transition-all relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
              <div className="w-28 h-28 rounded-full mx-auto mb-5 overflow-hidden border-2 border-emerald-500/25 p-0.5 relative">
                <img 
                  src={kadesPhoto} 
                  alt={data.kades.name} 
                  className="w-full h-full rounded-full object-cover transition-all duration-300" 
                  style={{ objectPosition: data.kades.photoPosition || "center" }}
                />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[9px] font-bold uppercase tracking-[0.2em] mb-3">
                Kepala Desa Bojonggaok
              </span>
              <h3 className="font-serif text-xl mb-1">{data.kades.name}</h3>
              <p className="text-neutral-500 text-[10px] uppercase tracking-[0.2em]">Pimpinan Wilayah Resmi</p>
            </div>
          </div>

          {/* STAF INTI LIST */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                <Briefcase className="text-emerald-400 w-4 h-4" />
              </div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Staf Inti Kantor Desa</h4>
              <div className="flex-1 h-px bg-neutral-800/20" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {(data.perangkat || []).map((p, idx) => {
              const staffImg = p.photo || `https://picsum.photos/seed/staf-${idx}/200/200.jpg`;
              return (
                <div key={p.id} className="border border-neutral-850 rounded-xl p-6 text-center hover:border-emerald-500/20 transition-all group">
                  <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden border border-neutral-800 group-hover:border-emerald-500/25 transition-colors p-0.5">
                    <img 
                      src={staffImg} 
                      alt={p.name} 
                      className="w-full h-full rounded-full object-cover transition-all duration-300" 
                      style={{ objectPosition: p.photoPosition || "center" }}
                    />
                  </div>
                  <h4 className="font-serif text-lg mb-1">{p.name}</h4>
                  <p className="text-neutral-500 text-[10px] uppercase tracking-[0.2em]">{p.role}</p>
                </div>
              );
            })}
          </div>

          {/* DUSUN LIST */}
          {(data.dusun || []).length > 0 && (
            <>
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                    <Home className="text-emerald-400 w-4 h-4" />
                  </div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Kepala Dusun Wilayah</h4>
                  <div className="flex-1 h-px bg-neutral-800/20" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {(data.dusun || []).map((d, idx) => {
                  const chiefImg = d.photo || `https://picsum.photos/seed/dusun-${idx}/200/200.jpg`;
                  return (
                    <div key={d.id} className="border border-neutral-850 rounded-xl p-6 text-center hover:border-emerald-500/20 transition-all group">
                      <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden border border-neutral-800 group-hover:border-emerald-500/25 transition-colors p-0.5">
                        <img 
                          src={chiefImg} 
                          alt={d.name} 
                          className="w-full h-full rounded-full object-cover transition-all duration-300" 
                          style={{ objectPosition: d.photoPosition || "center" }}
                        />
                      </div>
                      <h4 className="font-serif text-base mb-1">{d.name}</h4>
                      <p className="text-neutral-500 text-[10px] uppercase tracking-[0.2em]">{d.role}</p>
                    </div>
                  );
                })}
              </div>
            </>
          )}

        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="galeri" className="py-24 md:py-32 px-6 md:px-12 border-t border-neutral-900/50 bg-[#070707]/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-emerald-400 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 block">Dokumentasi Desa</span>
            <h2 className="font-serif tracking-tight text-3xl md:text-4xl mb-4">Galeri Dokumentasi <span className="italic text-emerald-400">Kegiatan</span></h2>
            <div className="w-16 h-px bg-emerald-500/40 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {galleryItems.map((img, idx) => (
              <div 
                key={idx} 
                className="overflow-hidden rounded-xl aspect-[4/3] cursor-pointer group hover:bg-[#000] border border-neutral-850/40"
                onClick={() => setLightboxImg(img)}
              >
                <img 
                  src={img} 
                  alt={`Kegiatan Desa ${idx + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-115 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button 
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white hover:text-emerald-400 transition-colors z-10"
            onClick={() => setLightboxImg(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <img 
            src={lightboxImg} 
            alt="Detil foto" 
            className="max-w-full max-h-[85vh] object-contain rounded-md border border-neutral-800"
          />
        </div>
      )}

      {/* MAP SECTION */}
      <section id="peta" className="py-24 md:py-32 px-6 md:px-12 border-t border-neutral-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-emerald-400 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 block">Lokasi Geografis</span>
            <h2 className="font-serif tracking-tight text-3xl md:text-4xl mb-3">Peta Daerah <span className="italic text-emerald-400">Bojonggaok</span></h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 border border-neutral-800/80 rounded-xl overflow-hidden shadow-2xl relative z-0 isolate h-[420px] md:h-[480px] lg:h-full min-h-[450px] bg-[#0d0d0d]">
              <div id="map" ref={mapRef} className={`w-full h-full ${mapLayer === 'dark' ? 'leaflet-dark-mode' : ''}`} />

              {/* Map Layer & Recenter Controls */}
              <div className="absolute top-3 right-3 z-[401] flex flex-wrap items-center gap-1.5 bg-[#0a0a0a]/90 backdrop-blur-md border border-neutral-800 rounded-lg p-1 shadow-xl">
                <Layers className="w-3.5 h-3.5 text-emerald-400 ml-1.5 mr-0.5 hidden sm:block" />
                {(Object.keys(MAP_LAYERS) as MapLayerType[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMapLayer(key)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-all cursor-pointer ${
                      mapLayer === key
                        ? 'bg-emerald-500 text-black font-semibold'
                        : 'text-neutral-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {MAP_LAYERS[key].label}
                  </button>
                ))}
                <div className="w-px h-4 bg-neutral-800 mx-0.5" />
                <button
                  type="button"
                  onClick={handleRecenterMap}
                  title="Pusatkan ke Balai Desa"
                  className="px-2 py-1 text-[11px] font-medium text-emerald-400 hover:bg-emerald-500/15 rounded-md transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Pusatkan</span>
                </button>
              </div>

              {/* Bottom-left Quick Google Maps Link */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${VILLAGE_COORDS[0]},${VILLAGE_COORDS[1]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 z-[401] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0a0a0a]/90 hover:bg-[#141414] backdrop-blur-md border border-neutral-800 hover:border-emerald-500/40 rounded-lg text-[11px] font-medium text-neutral-200 hover:text-emerald-300 transition-all shadow-xl"
              >
                <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                Buka di Google Maps
              </a>
            </div>
            
            <div className="space-y-4">
              <div className="border border-neutral-850 rounded-xl p-6 hover:border-emerald-500/10 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="text-emerald-400 w-4 h-4" />
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Kantor Balai Desa</h4>
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {data.address || DEFAULT_ADDRESS}
                </p>
              </div>

              <div className="border border-neutral-850 rounded-xl p-6 hover:border-emerald-500/10 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <Compass className="text-emerald-400 w-4 h-4" />
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Garis Koordinat</h4>
                </div>
                <p className="text-sm font-mono text-emerald-300">
                  {VILLAGE_COORDS[0].toFixed(6)}° S, {VILLAGE_COORDS[1].toFixed(6)}° E
                </p>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${VILLAGE_COORDS[0]},${VILLAGE_COORDS[1]}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 text-xs text-neutral-400 hover:text-emerald-400 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Petunjuk Arah via Google Maps
                </a>
              </div>

              <div className="border border-neutral-850 rounded-xl p-6 hover:border-emerald-500/10 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Navigation className="text-emerald-400 w-4 h-4" />
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Batas Teritorial</h4>
                </div>
                {(() => {
                  const formatBorder = (val: string | undefined, fallback: string) => {
                    const trimmed = (val || '').trim();
                    return !trimmed || trimmed.toLowerCase() === 'desa' ? fallback : trimmed;
                  };
                  return (
                    <ul className="space-y-3 text-sm">
                      <li className="flex justify-between items-center">
                        <span className="text-neutral-600">Utara</span><span className="text-neutral-300">{formatBorder(data.statistics.borderNorth, "Desa Cangkuang")}</span>
                      </li>
                      <li className="border-t border-neutral-800/30" />
                      <li className="flex justify-between items-center">
                        <span className="text-neutral-600">Selatan</span><span className="text-neutral-300">{formatBorder(data.statistics.borderSouth, "Desa Pasirhuni")}</span>
                      </li>
                      <li className="border-t border-neutral-800/30" />
                      <li className="flex justify-between items-center">
                        <span className="text-neutral-600">Barat</span><span className="text-neutral-300">{formatBorder(data.statistics.borderWest, "Desa Nagarawangi")}</span>
                      </li>
                      <li className="border-t border-neutral-800/30" />
                      <li className="flex justify-between items-center">
                        <span className="text-neutral-600">Timur</span><span className="text-neutral-300">{formatBorder(data.statistics.borderEast, "Desa Sukamukti")}</span>
                      </li>
                    </ul>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="kontak" className="py-24 md:py-32 px-6 md:px-12 border-t border-neutral-900/50 bg-[#070707]/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            <div>
              <span className="text-emerald-400 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 block">Hubungi Kami</span>
              <h2 className="font-serif tracking-tight text-3xl md:text-4xl mb-3">Kantor Balai Desa <span className="italic text-emerald-400">Bojonggaok</span></h2>
              <div className="w-16 h-px bg-gradient-to-r from-emerald-500 to-transparent mb-8" />
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center shrink-0 group-hover:border-emerald-500/20 transition-colors">
                    <MapPin className="text-emerald-400 w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium mb-1">Alamat Balai Desa</h5>
                    <p className="text-neutral-500 text-sm leading-relaxed">
                      {data.address || "Kp Singabarong RT 001 RW 001, Kec. Jamanis, Kab. Tasikmalaya, Jawa Barat 46175"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center shrink-0 group-hover:border-emerald-500/20 transition-colors">
                    <Phone className="text-emerald-400 w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium mb-1">Telepon Hubungan</h5>
                    <p className="text-neutral-500 text-sm">{data.phone || "(0265) 4721-395 (Jam Kerja)"}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center shrink-0 group-hover:border-emerald-500/20 transition-colors">
                    <Mail className="text-emerald-400 w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium mb-1">Surat Elektronik (Email)</h5>
                    <p className="text-neutral-500 text-sm">{data.email || "desabojonggaok@gmail.com"}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center shrink-0 group-hover:border-emerald-500/20 transition-colors">
                    <Clock className="text-emerald-400 w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium mb-1">Jam Layanan Terbuka</h5>
                    <p className="text-neutral-500 text-sm">{data.workHours || "Senin – Jumat: 08.00 – 15.00 WIB"}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-850">
                <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-600 mb-4">Saluran Media Sosial</h5>
                <div className="flex items-center gap-3">
                  <a href={data.facebookUrl || "#"} target={data.facebookUrl ? "_blank" : undefined} rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-850 hover:border-emerald-500/25 flex items-center justify-center transition-all group hover:bg-emerald-500/5">
                    <Facebook className="text-neutral-500 group-hover:text-white w-4 h-4" />
                  </a>
                  <a href={data.instagramUrl || "#"} target={data.instagramUrl ? "_blank" : undefined} rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-850 hover:border-emerald-500/25 flex items-center justify-center transition-all group hover:bg-emerald-500/5">
                    <Instagram className="text-neutral-500 group-hover:text-white w-4 h-4" />
                  </a>
                  <a href={data.youtubeUrl || "#"} target={data.youtubeUrl ? "_blank" : undefined} rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-850 hover:border-emerald-500/25 flex items-center justify-center transition-all group hover:bg-emerald-500/5">
                    <Youtube className="text-neutral-500 group-hover:text-white w-4 h-4" />
                  </a>
                  <a href={data.whatsappUrl || "#"} target={data.whatsappUrl ? "_blank" : undefined} rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-850 hover:border-emerald-500/25 flex items-center justify-center transition-all group hover:bg-emerald-500/5">
                    <MessageCircle className="text-neutral-500 group-hover:text-white w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-neutral-850 rounded-2xl p-8 md:p-10 bg-gradient-to-b from-neutral-900/50 to-transparent relative shadow-xl">
              <h3 className="font-serif text-xl mb-2">Kirim Pesan Layanan & Pengaduan</h3>
              <p className="text-neutral-600 text-sm mb-7">Sampaikan pertanyaan, aduan, atau aspirasi warga Anda secara aman, lengkap dengan lampiran berkas atau foto jika ada.</p>
              
              <form onSubmit={handleSendMessage} className="space-y-5">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">Nama Lengkap Warga <span className="text-emerald-400 font-bold">*</span></label>
                  <input 
                    type="text" 
                    required 
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-700 focus:border-emerald-500/30 focus:outline-none transition-all" 
                    placeholder="Masukkan nama Anda" 
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">Nomor Telepon (WhatsApp) <span className="text-emerald-400 font-bold">*</span></label>
                    <input 
                      type="tel" 
                      required 
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-700 focus:border-emerald-500/30 focus:outline-none transition-all" 
                      placeholder="Contoh: 0812xxxxxxxx" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">Surat Elektronik (Email)</label>
                    <input 
                      type="email" 
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-700 focus:border-emerald-500/30 focus:outline-none transition-all" 
                      placeholder="nama@email.com (Opsional)" 
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">Perihal / Subjek <span className="text-emerald-400 font-bold">*</span></label>
                  <input 
                    type="text" 
                    required 
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-700 focus:border-emerald-500/30 focus:outline-none transition-all" 
                    placeholder="Contoh: Lampu Jalan Padam, Laporan Sampah, dll" 
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">Detail Pesan Pengaduan / Aspirasi <span className="text-emerald-400 font-bold">*</span></label>
                  <textarea 
                    rows={4} 
                    required 
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-700 focus:border-emerald-500/30 focus:outline-none transition-all resize-none" 
                    placeholder="Tuliskan secara lengkap detail aspirasi atau laporan pengaduan Anda..."
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">Sertakan File / Foto Lampiran</label>
                  <div className="border border-dashed border-neutral-800 rounded-xl p-5 hover:border-emerald-500/30 transition-all bg-neutral-950/40 relative">
                    <input 
                      type="file" 
                      multiple 
                      onChange={handleFileChange} 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                      disabled={uploadingFiles}
                    />
                    <div className="flex flex-col items-center justify-center text-center gap-2">
                      <UploadCloud className="w-8 h-8 text-neutral-500" />
                      <span className="text-xs text-neutral-400 font-medium">
                        {uploadingFiles ? "Sedang mengunggah berkas..." : "Pilih atau Seret Foto/Berkas ke Sini"}
                      </span>
                      <span className="text-[10px] text-neutral-600">Mendukung Gambar, PDF, Dokumen (Maks. 15MB)</span>
                    </div>
                  </div>

                  {contactFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Berkas Terlampir ({contactFiles.length}):</span>
                      <div className="grid grid-cols-1 gap-2">
                        {contactFiles.map((file, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs bg-neutral-900/60 border border-neutral-850 rounded-lg p-3">
                            <div className="flex items-center gap-2 truncate pr-4">
                              <Paperclip className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span className="truncate text-neutral-300">{file.name}</span>
                              {file.size && <span className="text-[10px] text-neutral-600">({(file.size / 1024).toFixed(1)} KB)</span>}
                            </div>
                            <button 
                              type="button" 
                              onClick={() => handleRemoveFile(idx)}
                              className="w-7 h-7 flex items-center justify-center rounded bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors z-20"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button 
                  type="submit" 
                  disabled={contactSending || uploadingFiles}
                  className="w-full px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-500/20 disabled:opacity-50"
                >
                  {contactSending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" /> Kirim Laporan Pengaduan
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-900 bg-neutral-950 py-12 px-6 md:px-12 text-center text-neutral-600 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>&copy; 2026 Pemerintah Desa Bojonggaok. Hak cipta dilindungi undang-undang.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-emerald-400 transition-colors">Persyaratan</a>
            <span className="text-neutral-800">|</span>
            <a href="#" className="hover:text-emerald-400 transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </footer>

      {/* BACK TO TOP */}
      {showBackToTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black flex items-center justify-center shadow-lg shadow-emerald-500/20 transition-all border border-emerald-400/20"
        >
          <ArrowUp className="w-5 h-5 font-bold" />
        </button>
      )}

      {/* LOGIN MODAL */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setLoginModalOpen(false)} />
          <div className="relative w-full max-w-md bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-8 md:p-10 shadow-2xl">
            <button 
              onClick={() => setLoginModalOpen(false)} 
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/5 text-neutral-550 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="text-emerald-400 w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl mb-1 text-white">Administrasi Desa</h3>
              <p className="text-neutral-500 text-xs">Otentiifikasi Kunci Dashboard</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">Nama Pengguna (Username)</label>
                <input 
                  type="text" 
                  required 
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm text-white focus:border-emerald-500/30 focus:outline-none transition-all" 
                  placeholder="admin" 
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">Kata Sandi (Password)</label>
                <input 
                  type="password" 
                  required 
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm text-white focus:border-emerald-500/30 focus:outline-none transition-all" 
                  placeholder="Password" 
                />
              </div>
              
              {loginError && (
                <div className="px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/25 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Username atau password salah! (Coba 3206352002 / Bjgk2002)</span>
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={loginLoading}
                className="w-full px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center justify-center gap-2"
              >
                {loginLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Memvalidasi...
                  </>
                ) : (
                  <>
                    <LogIn className="w-3.5 h-3.5" /> Masuk ke Dashboard
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TOAST SYSTEM */}
      <div className="fixed top-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none">
        {toasts.map(toast => (
          <div 
            key={toast.id} 
            className="pointer-events-auto bg-neutral-900 border border-neutral-800 rounded-xl p-4 min-w-[300px] max-w-[400px] shadow-2xl transition-all"
          >
            <div className="flex items-start gap-3">
              {toast.type === 'success' ? (
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">✓</div>
              ) : (
                <div className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">!</div>
              )}
              <div className="flex-1 min-w-0">
                <h5 className="text-sm font-medium text-white">{toast.title}</h5>
                <p className="text-xs text-neutral-400 mt-0.5">{toast.msg}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
