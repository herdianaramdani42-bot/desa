import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { VillageData, Letter, ArchiveDocument, Complaint } from "./src/types";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc, getDocs, collection, deleteDoc } from "firebase/firestore";

const app = express();
const PORT = process.env.NODE_ENV === "production" ? Number(process.env.PORT) || 3000 : 3000;

// Initialize Firebase App & Firestore if config exists
let db: any = null;
enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

function logFirestoreError(error: unknown, operationType: OperationType, pathName: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path: pathName,
  };
  console.error("[FIREBASE] Firestore Error:", JSON.stringify(errInfo));
}

try {
  const firebaseConfigPath = path.join(process.cwd(), "firebase-applet-config.json");
  if (fs.existsSync(firebaseConfigPath)) {
    const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, "utf-8"));
    const firebaseApp = initializeApp(firebaseConfig);
    db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);
    console.log("[FIREBASE] Connected successfully to Firestore database ID:", firebaseConfig.firestoreDatabaseId);
  } else {
    console.warn("[FIREBASE] Config file firebase-applet-config.json not found.");
  }
} catch (err) {
  console.error("[FIREBASE] Initialization error:", err);
}


// Set high limit for base64 file uploads
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// Data file path
const DATA_FILE = path.join(process.cwd(), "village_data.json");
const UPLOAD_DIR = path.join(process.cwd(), "uploads");

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Default Seed Data based on user HTML
const DEFAULT_DATA: VillageData = {
  kades: {
    name: "Deni Jaelani, S.Ag",
    photo: ""
  },
  statistics: {
    population: 3571,
    families: 1725,
    area: 112.5,
    hamlets: 4,
    rt: 16,
    rw: 8,
    borderNorth: "Desa Cangkuang",
    borderSouth: "Desa Pasirhuni",
    borderWest: "Desa Nagarawangi",
    borderEast: "Desa Sukamukti"
  },
  profilImage: "",
  heroImage: "",
  perangkat: [
    { id: "1", name: "Irma Sukmawati", role: "Sekretaris Desa", photo: "" },
    { id: "2", name: "Nursolihat", role: "Kaur Umum/Tata Usaha", photo: "" },
    { id: "3", name: "Titin Kartini", role: "Kaur Perencanaan", photo: "" },
    { id: "4", name: "Akmal Sudrazat", role: "Kasi Keuangan", photo: "" },
    { id: "5", name: "Ruhiat Ade Yusuf Bahtiar", role: "Kasi Pemerintahan", photo: "" },
    { id: "6", name: "Sandi Susanto", role: "Kasi Kesejahteraan", photo: "" },
    { id: "7", name: "Kiki Jajilatul Fauziah", role: "Kasi Pelayanan", photo: "" }
  ],
  dusun: [
    { id: "d1", name: "Asep Setiawan", role: "Kepala Dusun Singabarong", photo: "" },
    { id: "d2", name: "Maman Budiman", role: "Kepala Dusun Bojong", photo: "" },
    { id: "d3", name: "Yanyan Hermawan", role: "Kepala Dusun Gaok", photo: "" },
    { id: "d4", name: "Deden Shalahuddin", role: "Kepala Dusun Ciawi", photo: "" }
  ],
  galeri: [],
  surat: [
    {
      id: "s1",
      nomor: "140/012/SM-BGK/2026",
      tanggal: "2026-05-15",
      jenis: "masuk",
      perihal: "Undangan Koordinasi Pembangunan RT/RW",
      pengirim: "Kecamatan Jamanis",
      keterangan: "Penting, wajib dihadiri perangkat dusun.",
      files: []
    },
    {
      id: "s2",
      nomor: "140/045/SK-BGK/2026",
      tanggal: "2026-05-18",
      jenis: "keluar",
      perihal: "Surat Pengantar Bantuan Pangan Cadangan beras",
      pengirim: "Pemerintah Desa Bojonggaok",
      keterangan: "Dikirim ke Dinas Sosial Tasikmalaya.",
      files: []
    }
  ],
  arsip: [
    {
      id: "a1",
      kategori: "sk",
      tanggal: "2026-01-02",
      nomor: "141/001/KPTS/2026",
      judul: "SK Penetapan Struktur Organisasi Perangkat Desa Bojonggaok Tahun 2026",
      deskripsi: "Menetapkan jajaran staf pemerintahan desa untuk tahun kerja 2026.",
      files: []
    },
    {
      id: "a2",
      kategori: "peraturan",
      tanggal: "2026-03-10",
      nomor: "Perdes No. 02 Tahun 2026",
      judul: "Peraturan Desa tentang Pengelolaan Sampah Rumah Tangga Mandiri",
      deskripsi: "Mewajibkan bank sampah di tingkat dusun dan pembatasan plastik.",
      files: []
    }
  ],
  address: "Kp Singabarong RT 001 RW 001, Kec. Jamanis, Kab. Tasikmalaya, Jawa Barat 46175",
  phone: "(0265) 4721-395",
  email: "desabojonggaok@gmail.com",
  workHours: "Senin – Jumat: 08.00 – 15.00 WIB",
  facebookUrl: "",
  instagramUrl: "",
  youtubeUrl: "",
  whatsappUrl: "",
  logoUrl: "",
  aboutText1: "Desa Bojonggaok merupakan salah satu desa yang terletak di Kecamatan Jamanis, Kabupaten Tasikmalaya, Provinsi Jawa Barat. Desa ini dikelilingi oleh persawahan subur dan perbukitan asri yang menopang ketahanan pangan lokal.",
  aboutText2: "Masyarakat Desa Bojonggaok sebagian besar bermata pencaharian di bidang pertanian, peternakan, kerajinan lokal dan wirausaha industri rumahan. Semangat gotong royong terwujud tinggi di segenap dusun demi pembangunan bersama yang maju dan humanis.",
  visionText: "Mewujudkan Desa Bojonggaok yang Maju, Pinter Mandiri, dan Sejahtera melalui Pemberdayaan Ekonomi Kreatif Masyarakat dan Pengelolaan Potensi Agraris yang Berkelanjutan.",
  complaints: [
    {
      id: "c1",
      name: "Budi Santoso",
      phone: "081234567890",
      email: "budi@example.com",
      subject: "Penerangan Jalan Umum Mati",
      content: "Lampu penerangan jalan di Kampung Singabarong RT 02 mati sejak 3 hari lalu. Mohon tindak lanjut dari pihak desa agar lingkungan kembali aman saat malam hari.",
      date: "2026-05-19",
      status: "pending",
      files: []
    },
    {
      id: "c2",
      name: "Siti Aminah",
      phone: "089876543210",
      email: "siti.aminah@mail.com",
      subject: "Pengajuan Rutilahu (Rumah Tidak Layak Huni)",
      content: "Saya ingin menanyakan syarat dan prosedur untuk mengajukan bantuan perbaikan rumah tidak layak huni bagi tetangga kami yang kurang mampu di RT 03 RW 01.",
      date: "2026-05-17",
      status: "processed",
      files: []
    }
  ],
  services: [
    {
      id: "ser1",
      title: "Surat Keterangan",
      description: "Pembuatan dan koordinasi surat keterangan domisili, surat keterangan usaha (SKU), tidak mampu (SKTM), serta pengantar catatan sipil.",
      iconName: "FileText"
    },
    {
      id: "ser2",
      title: "Pengurusan KTP & KK",
      description: "Panduan pengurusan kartu keluarga baru, mutasi data kependudukan, pembaharuan status sipil, KTP elektronik secara praktis.",
      iconName: "IdCard"
    },
    {
      id: "ser3",
      title: "Persuratan Pertanahan",
      description: "Pelayanan registrasi Letter C desa, pembuatan surat pernyataan waris, pengukuran batas bidang tanah, dan konsultasi sengketa lahan desa.",
      iconName: "MapIcon"
    },
    {
      id: "ser4",
      title: "Pindah Domisili",
      description: "Fasilitasi pembuatan surat keterangan pindah (SKPWNI) antar desa, kecamatan, maupun lintas provinsi se-Indonesia dengan tertib berkas.",
      iconName: "Home"
    },
    {
      id: "ser5",
      title: "Bantuan Sosial (Bansos)",
      description: "Layanan integrasi data DTKS, verifikasi lapangan calon penerima bantuan pangan beras, PKH, BLT Dana Desa, dan subsidi energi secara transparan.",
      iconName: "HeartHandshake"
    },
    {
      id: "ser6",
      title: "Informasi & Aspirasi",
      description: "Wadah penyampaian masukan kependudukan, transparansi anggaran pendapatan desa (APBDes), koordinasi rapat musyawarah dusun.",
      iconName: "Megaphone"
    }
  ],
  residents: [
    {
      id: "res1",
      nik: "3205011212880001",
      name: "Supriatna",
      gender: "Laki-laki",
      birthPlace: "Tasikmalaya",
      birthDate: "1988-12-12",
      religion: "Islam",
      education: "SLTA / Sederajat",
      occupation: "Wiraswasta",
      maritalStatus: "Kawin",
      address: "Kp Singabarong RT 001 RW 001",
      rt: "01",
      rw: "01",
      dusun: "Dusun Singabarong"
    },
    {
      id: "res2",
      nik: "3205015504920002",
      name: "Lilis Herlina",
      gender: "Perempuan",
      birthPlace: "Tasikmalaya",
      birthDate: "1992-04-15",
      religion: "Islam",
      education: "D3 / Akademi",
      occupation: "Karyawan Swasta",
      maritalStatus: "Kawin",
      address: "Kp Bojong RT 002 RW 003",
      rt: "02",
      rw: "03",
      dusun: "Dusun Bojong"
    },
    {
      id: "res3",
      nik: "3205011003750003",
      name: "Ahmad Hidayat",
      gender: "Laki-laki",
      birthPlace: "Tasikmalaya",
      birthDate: "1975-03-10",
      religion: "Islam",
      education: "D4 / S1",
      occupation: "PNS / Guru",
      maritalStatus: "Kawin",
      address: "Kp Gaok RT 001 RW 004",
      rt: "01",
      rw: "04",
      dusun: "Dusun Gaok"
    }
  ]
};

// Helper function for deep merging default data and saved database JSON recursively
function deepMerge<T extends Record<string, any>>(target: T, source: any): T {
  const result = { ...target };
  if (!source || typeof source !== "object") return result;

  for (const key of Object.keys(source)) {
    const value = source[key];
    if (value && typeof value === "object") {
      if (Array.isArray(value)) {
        // Keep the saved array values fully
        result[key as keyof T] = value as any;
      } else {
        // Recursively deep-merge nested objects
        result[key as keyof T] = deepMerge(
          (target[key] && typeof target[key] === "object") ? target[key] : {},
          value
        ) as any;
      }
    } else if (value !== undefined) {
      result[key as keyof T] = value;
    }
  }
  return result;
}

// Global in-memory cache of the database
let cachedData: VillageData = { ...DEFAULT_DATA };

// Helper to load fallback local file database
function getLocalBackupData(): VillageData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(content);
      const merged = deepMerge(DEFAULT_DATA, parsed);
      
      if (!merged.complaints) merged.complaints = [];
      if (!merged.perangkat) merged.perangkat = [];
      if (!merged.dusun) merged.dusun = [];
      if (!merged.galeri) merged.galeri = [];
      if (!merged.surat) merged.surat = [];
      if (!merged.arsip) merged.arsip = [];
      if (!merged.services) merged.services = [];
      if (!merged.residents) merged.residents = [];
      
      return merged;
    }
  } catch (error) {
    console.error("Gagal membaca cadangan database lokal:", error);
  }
  const defaultCopy = { ...DEFAULT_DATA };
  if (!defaultCopy.complaints) defaultCopy.complaints = [];
  if (!defaultCopy.perangkat) defaultCopy.perangkat = [];
  if (!defaultCopy.dusun) defaultCopy.dusun = [];
  if (!defaultCopy.galeri) defaultCopy.galeri = [];
  if (!defaultCopy.surat) defaultCopy.surat = [];
  if (!defaultCopy.arsip) defaultCopy.arsip = [];
  if (!defaultCopy.services) defaultCopy.services = [];
  if (!defaultCopy.residents) defaultCopy.residents = [];
  return defaultCopy;
}

// Helper function to recursively sanitize undefined fields so that Firestore is happy
function cleanUndefined(obj: any): any {
  if (obj === null || obj === undefined) {
    return null; // Return null instead of undefined to satisfy Firestore
  }
  if (Array.isArray(obj)) {
    return obj.map(cleanUndefined);
  }
  if (typeof obj === "object") {
    const result: any = {};
    for (const key of Object.keys(obj)) {
      const val = obj[key];
      if (val !== undefined) {
        result[key] = cleanUndefined(val);
      }
    }
    return result;
  }
  return obj;
}

// Complete hulu-ke-hilir data loader from Firestore or local file fallback
async function loadDataFromFirestoreAndLocalFallback(): Promise<VillageData> {
  if (db) {
    try {
      console.log("[FIREBASE] Memuat data dari Firestore...");
      const [
        profileSnap,
        perangkatSnap,
        dusunSnap,
        galeriSnap,
        suratSnap,
        arsipSnap,
        complaintsSnap,
        servicesSnap,
        residentsSnap
      ] = await Promise.all([
        getDoc(doc(db, "village", "profile")),
        getDocs(collection(db, "perangkat")),
        getDocs(collection(db, "dusun")),
        getDocs(collection(db, "galeri")),
        getDocs(collection(db, "surat")),
        getDocs(collection(db, "arsip")),
        getDocs(collection(db, "complaints")),
        getDocs(collection(db, "services")),
        getDocs(collection(db, "residents")),
      ]);

      let hasFirestoreData = false;
      let servicesInitialized = false;
      let residentsInitialized = false;
      let result: VillageData = deepMerge(DEFAULT_DATA, {});

      if (profileSnap.exists()) {
        const profileData = profileSnap.data();
        if (profileData && profileData.isCustomized === true) {
          hasFirestoreData = true;
          servicesInitialized = Boolean(profileData.servicesInitialized);
          residentsInitialized = Boolean(profileData.residentsInitialized);
          result = deepMerge(DEFAULT_DATA, profileData);
        }
      }

      if (hasFirestoreData) {
        const tempPerangkat: any[] = [];
        perangkatSnap.forEach((doc) => {
          tempPerangkat.push(doc.data());
        });
        tempPerangkat.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
        result.perangkat = tempPerangkat;

        const tempDusun: any[] = [];
        dusunSnap.forEach((doc) => {
          tempDusun.push(doc.data());
        });
        tempDusun.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
        result.dusun = tempDusun;

        const tempGaleri: any[] = [];
        galeriSnap.forEach((doc) => {
          tempGaleri.push(doc.data());
        });
        tempGaleri.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
        result.galeri = tempGaleri.map(item => item.url);

        const tempSurat: any[] = [];
        suratSnap.forEach((doc) => {
          tempSurat.push(doc.data());
        });
        tempSurat.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
        result.surat = tempSurat;

        const tempArsip: any[] = [];
        arsipSnap.forEach((doc) => {
          tempArsip.push(doc.data());
        });
        tempArsip.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
        result.arsip = tempArsip;

        const tempComplaints: any[] = [];
        complaintsSnap.forEach((doc) => {
          tempComplaints.push(doc.data());
        });
        tempComplaints.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
        result.complaints = tempComplaints;

        const tempServices: any[] = [];
        servicesSnap.forEach((doc) => {
          tempServices.push(doc.data());
        });
        tempServices.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
        result.services = (tempServices.length > 0 || servicesInitialized) ? tempServices : DEFAULT_DATA.services;

        const tempResidents: any[] = [];
        residentsSnap.forEach((doc) => {
          tempResidents.push(doc.data());
        });
        tempResidents.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
        result.residents = (tempResidents.length > 0 || residentsInitialized) ? tempResidents : DEFAULT_DATA.residents;

        console.log("[FIREBASE] Sukses memuat dari Firestore!");
        
        // Update local cache file
        try {
          fs.writeFileSync(DATA_FILE, JSON.stringify(result, null, 2), "utf-8");
        } catch (e) {}
        
        return result;
      } else {
        console.log("[FIREBASE] Firestore kosong atau belum disesuaikan, memuat cadangan lokal...");
        const localData = getLocalBackupData();
        if (localData && localData.isCustomized === true) {
          console.log("[FIREBASE] Menyinkronkan cadangan lokal yang telah disesuaikan ke Firestore...");
          saveDataToFirestore(localData).catch((err) => {
            logFirestoreError(err, OperationType.WRITE, "village/profile");
          });
        }
        return localData;
      }
    } catch (err) {
      logFirestoreError(err, OperationType.GET, "village/profile");
      console.error("[FIREBASE] Gagal query Firestore, menggunakan cadangan lokal:", err);
    }
  }
  return getLocalBackupData();
}

// Save complete village state synchronously & asynchronously synchronized to Firestore
async function saveDataToFirestore(data: VillageData) {
  if (!db) return;
  try {
    console.log("[FIREBASE] Menyinkronkan perubahan ke Firestore...");
    data.isCustomized = true;
    data.lastUpdated = new Date().toISOString();

    const {
      address,
      phone,
      email,
      workHours,
      logoUrl,
      aboutText1,
      aboutText2,
      visionText,
      profilImage,
      heroImage,
      isCustomized,
      lastUpdated,
      kades,
      statistics,
      facebookUrl,
      instagramUrl,
      youtubeUrl,
      whatsappUrl
    } = data;

    // Save profile doc
    await setDoc(doc(db, "village", "profile"), cleanUndefined({
      address,
      phone,
      email,
      workHours,
      logoUrl,
      aboutText1,
      aboutText2,
      visionText,
      profilImage,
      heroImage,
      facebookUrl,
      instagramUrl,
      youtubeUrl,
      whatsappUrl,
      isCustomized,
      servicesInitialized: true,
      residentsInitialized: true,
      lastUpdated,
      kades,
      statistics
    }));

    // Synchronize arrays by overwriting / pruning
    
    // Sync Perangkat list
    const perangkatCol = collection(db, "perangkat");
    const perangkatSnap = await getDocs(perangkatCol);
    const existingPerangkatIds = new Set<string>();
    perangkatSnap.forEach(d => existingPerangkatIds.add(d.id));
    for (let i = 0; i < data.perangkat.length; i++) {
      const p = data.perangkat[i];
      await setDoc(doc(db, "perangkat", p.id), cleanUndefined({ ...p, orderIndex: i }));
      existingPerangkatIds.delete(p.id);
    }
    for (const deletedId of existingPerangkatIds) {
      await deleteDoc(doc(db, "perangkat", deletedId));
    }

    // Sync Dusun list
    const dusunCol = collection(db, "dusun");
    const dusunSnap = await getDocs(dusunCol);
    const existingDusunIds = new Set<string>();
    dusunSnap.forEach(d => existingDusunIds.add(d.id));
    for (let i = 0; i < data.dusun.length; i++) {
      const d = data.dusun[i];
      await setDoc(doc(db, "dusun", d.id), cleanUndefined({ ...d, orderIndex: i }));
      existingDusunIds.delete(d.id);
    }
    for (const deletedId of existingDusunIds) {
      await deleteDoc(doc(db, "dusun", deletedId));
    }

    // Sync Galeri items
    const galeriCol = collection(db, "galeri");
    const galeriSnap = await getDocs(galeriCol);
    const existingGaleriIds = new Set<string>();
    galeriSnap.forEach(d => existingGaleriIds.add(d.id));
    for (let i = 0; i < data.galeri.length; i++) {
      const url = data.galeri[i];
      const id = "g_" + Buffer.from(url.substring(Math.max(0, url.length - 20))).toString("hex").replace(/[^a-zA-Z0-9_\-]/g, "");
      await setDoc(doc(db, "galeri", id), cleanUndefined({ id, url, orderIndex: i }));
      existingGaleriIds.delete(id);
    }
    for (const deletedId of existingGaleriIds) {
      await deleteDoc(doc(db, "galeri", deletedId));
    }

    // Sync Surat
    const suratCol = collection(db, "surat");
    const suratSnap = await getDocs(suratCol);
    const existingSuratIds = new Set<string>();
    suratSnap.forEach(d => existingSuratIds.add(d.id));
    for (let i = 0; i < data.surat.length; i++) {
      const s = data.surat[i];
      await setDoc(doc(db, "surat", s.id), cleanUndefined({ ...s, orderIndex: i }));
      existingSuratIds.delete(s.id);
    }
    for (const deletedId of existingSuratIds) {
      await deleteDoc(doc(db, "surat", deletedId));
    }

    // Sync Arsip
    const arsipCol = collection(db, "arsip");
    const arsipSnap = await getDocs(arsipCol);
    const existingArsipIds = new Set<string>();
    arsipSnap.forEach(d => existingArsipIds.add(d.id));
    for (let i = 0; i < data.arsip.length; i++) {
      const a = data.arsip[i];
      await setDoc(doc(db, "arsip", a.id), cleanUndefined({ ...a, orderIndex: i }));
      existingArsipIds.delete(a.id);
    }
    for (const deletedId of existingArsipIds) {
      await deleteDoc(doc(db, "arsip", deletedId));
    }

    // Sync Complaints
    const complaintsCol = collection(db, "complaints");
    const complaintsSnap = await getDocs(complaintsCol);
    const existingComplaintIds = new Set<string>();
    complaintsSnap.forEach(d => existingComplaintIds.add(d.id));
    for (let i = 0; i < data.complaints.length; i++) {
      const c = data.complaints[i];
      await setDoc(doc(db, "complaints", c.id), cleanUndefined({ ...c, orderIndex: i }));
      existingComplaintIds.delete(c.id);
    }
    for (const deletedId of existingComplaintIds) {
      await deleteDoc(doc(db, "complaints", deletedId));
    }

    // Sync Services
    const servicesCol = collection(db, "services");
    const servicesSnap = await getDocs(servicesCol);
    const existingServicesIds = new Set<string>();
    servicesSnap.forEach(d => existingServicesIds.add(d.id));
    const servicesList = data.services || [];
    for (let i = 0; i < servicesList.length; i++) {
      const s = servicesList[i];
      await setDoc(doc(db, "services", s.id), cleanUndefined({ ...s, orderIndex: i }));
      existingServicesIds.delete(s.id);
    }
    for (const deletedId of existingServicesIds) {
      await deleteDoc(doc(db, "services", deletedId));
    }

    // Sync Residents
    const residentsCol = collection(db, "residents");
    const residentsSnap = await getDocs(residentsCol);
    const existingResidentsIds = new Set<string>();
    residentsSnap.forEach(d => existingResidentsIds.add(d.id));
    const residentsList = data.residents || [];
    for (let i = 0; i < residentsList.length; i++) {
      const r = residentsList[i];
      await setDoc(doc(db, "residents", r.id), cleanUndefined({ ...r, orderIndex: i }));
      existingResidentsIds.delete(r.id);
    }
    for (const deletedId of existingResidentsIds) {
      await deleteDoc(doc(db, "residents", deletedId));
    }

    console.log("[FIREBASE] Sinkronisasi Firestore selesai dengan sukses!");
  } catch (err) {
    logFirestoreError(err, OperationType.WRITE, "village/sync");
    console.error("[FIREBASE] Gagal sinkronisasi data ke Firestore:", err);
  }
}

// Queue Firestore writes sequentially so concurrent saves never race
let firestoreWriteQueue: Promise<void> = Promise.resolve();
function enqueueFirestoreSave(snapshot: VillageData) {
  firestoreWriteQueue = firestoreWriteQueue
    .then(() => saveDataToFirestore(snapshot))
    .catch((err) => {
      logFirestoreError(err, OperationType.WRITE, "village/queue");
    });
}

// Load data returns cachedData synchronously
function loadData(): VillageData {
  return cachedData;
}

// saveData updates memory and synchronously saves to filesystem + schedules Firestore save in background
async function saveData(data: VillageData) {
  try {
    data.isCustomized = true;
    data.lastUpdated = new Date().toISOString();
    
    // Update local cache
    cachedData = data;
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
    
    // Sync sequentially to Firestore
    const snapshot = JSON.parse(JSON.stringify(data));
    enqueueFirestoreSave(snapshot);
  } catch (error) {
    console.error("Gagal melakukan penulisan database lokal secara sinkron:", error);
  }
}

// Recreate files on disk from Firestore collection
async function restoreUploadedFiles() {
  if (!db) return;
  try {
    console.log("[FIREBASE] Memulihkan file unggahan dari Firestore...");
    const uploadedFilesCol = collection(db, "uploaded_files");
    const snap = await getDocs(uploadedFilesCol);
    
    // Ensure dir exists
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }
    
    let restoredCount = 0;
    snap.forEach((doc) => {
      const data = doc.data();
      if (data && data.filename && data.base64Data) {
        const destPath = path.join(UPLOAD_DIR, data.filename);
        if (!fs.existsSync(destPath)) {
          const cleanBase64 = data.base64Data.replace(/^data:.*;base64,/, "");
          fs.writeFileSync(destPath, Buffer.from(cleanBase64, "base64"));
          restoredCount++;
        }
      }
    });
    console.log(`[FIREBASE] Berhasil memulihkan ${restoredCount} file unggahan ke disk!`);
  } catch (err) {
    logFirestoreError(err, OperationType.LIST, "uploaded_files");
    console.error("[FIREBASE] Gagal memulihkan file unggahan dari Firestore:", err);
  }
}

// Bootstrap database on server startup
const bootstrapPromise = (async function bootstrap() {
  cachedData = await loadDataFromFirestoreAndLocalFallback();
  await restoreUploadedFiles();
})();


// Serve uploaded files statically
app.use("/uploads", express.static(UPLOAD_DIR));

// ---------------- API ENDPOINTS ----------------

// Get all village data
app.get("/api/village-data", async (req, res) => {
  await bootstrapPromise;
  res.json(cachedData);
});

// Update global statistics
app.post("/api/statistics", (req, res) => {
  const data = loadData();
  const { population, families, area, hamlets, rt, rw, borderNorth, borderSouth, borderWest, borderEast } = req.body;
  
  data.statistics = {
    population: Number(population) || data.statistics.population,
    families: Number(families) || data.statistics.families,
    area: Number(area) || data.statistics.area,
    hamlets: Number(hamlets) || data.statistics.hamlets,
    rt: Number(rt) || data.statistics.rt,
    rw: Number(rw) || data.statistics.rw,
    borderNorth: borderNorth !== undefined ? borderNorth : (data.statistics.borderNorth ?? "Desa Cangkuang"),
    borderSouth: borderSouth !== undefined ? borderSouth : (data.statistics.borderSouth ?? "Desa Pasirhuni"),
    borderWest: borderWest !== undefined ? borderWest : (data.statistics.borderWest ?? "Desa Nagarawangi"),
    borderEast: borderEast !== undefined ? borderEast : (data.statistics.borderEast ?? "Desa Sukamukti")
  };
  
  saveData(data);
  res.json({ success: true, statistics: data.statistics });
});

// Update Village head (Kades)
app.post("/api/kades", (req, res) => {
  const data = loadData();
  const { name, photo, photoPosition } = req.body;
  
  data.kades.name = name || data.kades.name;
  if (photo !== undefined) {
    data.kades.photo = photo;
  }
  if (photoPosition !== undefined) {
    data.kades.photoPosition = photoPosition;
  }
  
  saveData(data);
  res.json({ success: true, kades: data.kades });
});

// Update Village profile page image
app.post("/api/profil-image", (req, res) => {
  const data = loadData();
  const { photo } = req.body;
  if (photo !== undefined) {
    data.profilImage = photo;
  }
  saveData(data);
  res.json({ success: true, profilImage: data.profilImage });
});

// Update Village top hero background image
app.post("/api/hero-image", (req, res) => {
  const data = loadData();
  const { photo } = req.body;
  if (photo !== undefined) {
    data.heroImage = photo;
  }
  saveData(data);
  res.json({ success: true, heroImage: data.heroImage });
});

// Update Contact Details & Social Media Channels
app.post("/api/contact-socials", (req, res) => {
  const data = loadData();
  const { address, phone, email, workHours, facebookUrl, instagramUrl, youtubeUrl, whatsappUrl } = req.body;
  
  if (address !== undefined) data.address = address;
  if (phone !== undefined) data.phone = phone;
  if (email !== undefined) data.email = email;
  if (workHours !== undefined) data.workHours = workHours;
  if (facebookUrl !== undefined) data.facebookUrl = facebookUrl;
  if (instagramUrl !== undefined) data.instagramUrl = instagramUrl;
  if (youtubeUrl !== undefined) data.youtubeUrl = youtubeUrl;
  if (whatsappUrl !== undefined) data.whatsappUrl = whatsappUrl;
  
  saveData(data);
  res.json({
    success: true,
    contactInfo: {
      address: data.address,
      phone: data.phone,
      email: data.email,
      workHours: data.workHours,
      facebookUrl: data.facebookUrl,
      instagramUrl: data.instagramUrl,
      youtubeUrl: data.youtubeUrl,
      whatsappUrl: data.whatsappUrl
    }
  });
});

// Update Village Profile & Vision & Logo info
app.post("/api/village-profile", (req, res) => {
  const data = loadData();
  const { logoUrl, aboutText1, aboutText2, visionText } = req.body;
  
  if (logoUrl !== undefined) data.logoUrl = logoUrl;
  if (aboutText1 !== undefined) data.aboutText1 = aboutText1;
  if (aboutText2 !== undefined) data.aboutText2 = aboutText2;
  if (visionText !== undefined) data.visionText = visionText;
  
  saveData(data);
  res.json({
    success: true,
    villageProfile: {
      logoUrl: data.logoUrl,
      aboutText1: data.aboutText1,
      aboutText2: data.aboutText2,
      visionText: data.visionText
    }
  });
});

// Perangkat (Staff) Endpoints
app.post("/api/perangkat", (req, res) => {
  const data = loadData();
  const { id, name, role, photo, photoPosition } = req.body;
  
  if (id) {
    // Edit existing
    data.perangkat = data.perangkat.map(p => 
      p.id === id ? { ...p, name, role, photo: photo !== undefined ? photo : p.photo, photoPosition: photoPosition !== undefined ? photoPosition : p.photoPosition } : p
    );
  } else {
    // Add new
    const newStaff = {
      id: "p_" + Date.now(),
      name,
      role,
      photo: photo || "",
      photoPosition: photoPosition || "center"
    };
    data.perangkat.push(newStaff);
  }
  
  saveData(data);
  res.json({ success: true, perangkat: data.perangkat });
});

app.delete("/api/perangkat/:id", (req, res) => {
  const data = loadData();
  const { id } = req.params;
  
  data.perangkat = data.perangkat.filter(p => p.id !== id);
  saveData(data);
  res.json({ success: true, perangkat: data.perangkat });
});

// Dusun (Hamlet Chiefs) Endpoints
app.post("/api/dusun", (req, res) => {
  const data = loadData();
  const { id, name, role, photo, photoPosition } = req.body;
  
  if (id) {
    data.dusun = data.dusun.map(d => 
      d.id === id ? { ...d, name, role, photo: photo !== undefined ? photo : d.photo, photoPosition: photoPosition !== undefined ? photoPosition : d.photoPosition } : d
    );
  } else {
    const newChief = {
      id: "d_" + Date.now(),
      name,
      role,
      photo: photo || "",
      photoPosition: photoPosition || "center"
    };
    data.dusun.push(newChief);
  }
  
  saveData(data);
  res.json({ success: true, dusun: data.dusun });
});

app.delete("/api/dusun/:id", (req, res) => {
  const data = loadData();
  const { id } = req.params;
  
  data.dusun = data.dusun.filter(d => d.id !== id);
  saveData(data);
  res.json({ success: true, dusun: data.dusun });
});

// Services (Layanan Terpadu) Endpoints
app.post("/api/services", (req, res) => {
  const data = loadData();
  const { id, title, description, iconName } = req.body;
  if (!data.services) data.services = [];

  if (id) {
    data.services = data.services.map(s =>
      s.id === id ? { ...s, title, description, iconName } : s
    );
  } else {
    const newService = {
      id: "ser_" + Date.now(),
      title,
      description,
      iconName: iconName || "FileText"
    };
    data.services.push(newService);
  }

  saveData(data);
  res.json({ success: true, services: data.services });
});

app.delete("/api/services/:id", (req, res) => {
  const data = loadData();
  const { id } = req.params;
  if (!data.services) data.services = [];

  data.services = data.services.filter(s => s.id !== id);
  saveData(data);
  res.json({ success: true, services: data.services });
});

// Residents (Data Penduduk) Endpoints
app.post("/api/residents", (req, res) => {
  const data = loadData();
  const { id, nik, name, gender, birthPlace, birthDate, religion, education, occupation, maritalStatus, address, rt, rw, dusun } = req.body;
  if (!data.residents) data.residents = [];

  const residentData = {
    nik,
    name,
    gender,
    birthPlace,
    birthDate,
    religion,
    education,
    occupation,
    maritalStatus,
    address,
    rt,
    rw,
    dusun
  };

  if (id) {
    data.residents = data.residents.map(r =>
      r.id === id ? { ...r, ...residentData } : r
    );
  } else {
    const newResident = {
      id: "res_" + Date.now(),
      ...residentData
    };
    data.residents.push(newResident);
  }

  saveData(data);
  res.json({ success: true, residents: data.residents });
});

app.delete("/api/residents/:id", (req, res) => {
  const data = loadData();
  const { id } = req.params;
  if (!data.residents) data.residents = [];

  data.residents = data.residents.filter(r => r.id !== id);
  saveData(data);
  res.json({ success: true, residents: data.residents });
});

// Letters (Surat) Endpoints
app.post("/api/surat", (req, res) => {
  const data = loadData();
  const { id, nomor, tanggal, jenis, perihal, pengirim, keterangan, files, residentId } = req.body;
  
  const letterData: Omit<Letter, "id"> = {
    nomor,
    tanggal,
    jenis,
    perihal,
    pengirim,
    keterangan: keterangan || "",
    files: files || [],
    residentId: residentId || undefined
  };
  
  if (id) {
    data.surat = data.surat.map(s => 
      s.id === id ? { ...s, ...letterData } : s
    );
  } else {
    const newLetter: Letter = {
      id: "s_" + Date.now(),
      ...letterData
    };
    data.surat.push(newLetter);
  }
  
  saveData(data);
  res.json({ success: true, surat: data.surat });
});

app.delete("/api/surat/:id", (req, res) => {
  const data = loadData();
  const { id } = req.params;
  
  data.surat = data.surat.filter(s => s.id !== id);
  saveData(data);
  res.json({ success: true, surat: data.surat });
});

// Archives (Arsip) Endpoints
app.post("/api/arsip", (req, res) => {
  const data = loadData();
  const { id, kategori, tanggal, nomor, judul, deskripsi, files } = req.body;
  
  const archiveData: Omit<ArchiveDocument, "id"> = {
    kategori,
    tanggal,
    nomor,
    judul,
    deskripsi: deskripsi || "",
    files: files || []
  };
  
  if (id) {
    data.arsip = data.arsip.map(a => 
      a.id === id ? { ...a, ...archiveData } : a
    );
  } else {
    const newArchive: ArchiveDocument = {
      id: "a_" + Date.now(),
      ...archiveData
    };
    data.arsip.push(newArchive);
  }
  
  saveData(data);
  res.json({ success: true, arsip: data.arsip });
});

app.delete("/api/arsip/:id", (req, res) => {
  const data = loadData();
  const { id } = req.params;
  
  data.arsip = data.arsip.filter(a => a.id !== id);
  saveData(data);
  res.json({ success: true, arsip: data.arsip });
});

// Gallery Endpoints
app.post("/api/galeri", (req, res) => {
  const data = loadData();
  const { url } = req.body;
  if (url && !data.galeri.includes(url)) {
    data.galeri.push(url);
    saveData(data);
  }
  res.json({ success: true, galeri: data.galeri });
});

app.delete("/api/galeri", (req, res) => {
  const data = loadData();
  const { url } = req.body;
  data.galeri = data.galeri.filter(g => g !== url);
  saveData(data);
  res.json({ success: true, galeri: data.galeri });
});

// File uplaod via base64
app.post("/api/upload-base64", (req, res) => {
  try {
    const { filename, base64Data } = req.body;
    if (!filename || !base64Data) {
      return res.status(400).json({ error: "Filename and base64Data are required" });
    }
    
    // Clean string formatting if client included schema tags
    const cleanBase64 = base64Data.replace(/^data:.*;base64,/, "");
    const fileBuffer = Buffer.from(cleanBase64, "base64");
    
    // Create unique sanitized filename on server
    const uniqueSuffix = Date.now() + "_" + Math.round(Math.random() * 1E9);
    const parsedPath = path.parse(filename);
    const safeName = parsedPath.name.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80) || "file";
    const safeExt = parsedPath.ext.replace(/[^a-zA-Z0-9.]/g, "").slice(0, 16);
    const finalFilename = `${safeName}_${uniqueSuffix}${safeExt}`;
    
    const destPath = path.join(UPLOAD_DIR, finalFilename);
    fs.writeFileSync(destPath, fileBuffer);
    
    const fileUrl = `/uploads/${finalFilename}`;
    
    // Asynchronously back up file data to Firestore (respecting 1MB Firestore doc limit)
    if (db && Buffer.byteLength(base64Data, "utf8") < 900000) {
      setDoc(doc(db, "uploaded_files", finalFilename), {
        filename: finalFilename,
        base64Data: base64Data
      }).catch((firebaseErr) => {
        logFirestoreError(firebaseErr, OperationType.WRITE, `uploaded_files/${finalFilename}`);
      });
    }
    
    res.json({ success: true, url: fileUrl, filename: finalFilename, size: fileBuffer.length });
  } catch (error: any) {
    console.error("Base64 upload error:", error);
    res.status(500).json({ error: error.message || "Fail to upload file" });
  }
});

// Complaints / Messages Endpoints
app.get("/api/complaints", (req, res) => {
  const data = loadData();
  res.json({ success: true, complaints: data.complaints || [] });
});

app.post("/api/complaints", (req, res) => {
  const data = loadData();
  const { name, phone, email, subject, content, files } = req.body;
  
  if (!name || !phone || !subject || !content) {
    return res.status(400).json({ error: "Nama, nomor telepon, perihal, dan pesan wajib diisi." });
  }
  
  const newComplaint: Complaint = {
    id: "c_" + Date.now(),
    name,
    phone,
    email: email || "",
    subject,
    content,
    date: new Date().toISOString().split("T")[0],
    status: "pending",
    files: files || []
  };
  
  if (!data.complaints) {
    data.complaints = [];
  }
  
  data.complaints.push(newComplaint);
  saveData(data);
  res.json({ success: true, complaints: data.complaints });
});

app.post("/api/complaints/:id/status", (req, res) => {
  const data = loadData();
  const { id } = req.params;
  const { status } = req.body;
  
  if (!["pending", "processed", "resolved"].includes(status)) {
    return res.status(400).json({ error: "Status tidak valid. Harus pending, processed, atau resolved." });
  }
  
  if (!data.complaints) {
    data.complaints = [];
  }
  
  data.complaints = data.complaints.map(c => 
    c.id === id ? { ...c, status: status as 'pending' | 'processed' | 'resolved' } : c
  );
  
  saveData(data);
  res.json({ success: true, complaints: data.complaints });
});

app.delete("/api/complaints/:id", (req, res) => {
  const data = loadData();
  const { id } = req.params;
  
  if (!data.complaints) {
    data.complaints = [];
  }
  
  data.complaints = data.complaints.filter(c => c.id !== id);
  saveData(data);
  res.json({ success: true, complaints: data.complaints });
});

// Restore whole database from client backup (prevents Cloud Run ephemeral state resets)
app.post("/api/restore-backup", (req, res) => {
  try {
    const backupData = req.body;
    if (!backupData || typeof backupData !== "object") {
      return res.status(400).json({ error: "Data backup tidak valid." });
    }
    
    // Merge or overwrite carefully
    saveData(backupData);
    console.log("[BACKUP] Database restored successfully from client-side admin backup.");
    res.json({ success: true, message: "Restoration successful" });
  } catch (err: any) {
    console.error("Gagal memulihkan backup data:", err);
    res.status(500).json({ error: err.message || "Failed to restore backup" });
  }
});


// ---------------- VITE INTERGRATION ----------------

async function startServer() {
  // Vite dev mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[OK] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
