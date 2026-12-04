export interface KadesData {
  name: string;
  photo: string;
  photoPosition?: string;
}

export interface VillageStatistics {
  population: number;
  families: number;
  area: number;
  hamlets: number;
  rt: number;
  rw: number;
  borderNorth?: string;
  borderSouth?: string;
  borderWest?: string;
  borderEast?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  photoPosition?: string;
}

export interface HamletChief {
  id: string;
  name: string;
  role: string;
  photo: string;
  photoPosition?: string;
}

export interface FileAttachment {
  name: string;
  url: string;
  size?: number;
}

export interface Letter {
  id: string;
  nomor: string;
  tanggal: string;
  jenis: 'masuk' | 'keluar';
  perihal: string;
  pengirim: string;
  keterangan: string;
  files: FileAttachment[];
  residentId?: string;
}

export interface ArchiveDocument {
  id: string;
  kategori: 'sk' | 'peraturan' | 'laporan' | 'undangan' | 'lainnya';
  tanggal: string;
  nomor: string;
  judul: string;
  deskripsi: string;
  files: FileAttachment[];
}

export interface Complaint {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  content: string;
  date: string;
  status: 'pending' | 'processed' | 'resolved';
  files?: FileAttachment[];
}

export interface GovernmentService {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Resident {
  id: string;
  nik: string;
  name: string;
  gender: 'Laki-laki' | 'Perempuan';
  birthPlace: string;
  birthDate: string;
  religion: string;
  education: string;
  occupation: string;
  maritalStatus: 'Belum Kawin' | 'Kawin' | 'Cerai Hidup' | 'Cerai Mati';
  address: string;
  rt: string;
  rw: string;
  dusun: string;
}

export interface VillageData {
  kades: KadesData;
  statistics: VillageStatistics;
  profilImage: string;
  heroImage?: string;
  perangkat: StaffMember[];
  dusun: HamletChief[];
  galeri: string[];
  surat: Letter[];
  arsip: ArchiveDocument[];
  address?: string;
  phone?: string;
  email?: string;
  workHours?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  whatsappUrl?: string;
  complaints?: Complaint[];
  logoUrl?: string;
  aboutText1?: string;
  aboutText2?: string;
  visionText?: string;
  isCustomized?: boolean;
  lastUpdated?: string;
  services?: GovernmentService[];
  residents?: Resident[];
}
