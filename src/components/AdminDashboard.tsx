import React, { useState, useEffect } from "react";
import { 
  Users, BarChart3, Mail, Archive, Image as ImageIcon, LogOut, 
  ExternalLink, Save, Plus, Trash2, Edit3, Eye, FileText, 
  Search, Calendar, FolderClock, Paperclip, UploadCloud, X, HelpCircle, AlertCircle, Phone,
  Inbox, MessageSquare, CheckCircle2, Landmark, Award, Heart, Shield, School, Home, HeartHandshake, Megaphone,
  IdCard, Map as MapIcon, Briefcase, Sparkles, Printer
} from "lucide-react";
import { VillageData, StaffMember, HamletChief, Letter, ArchiveDocument, FileAttachment, Complaint, GovernmentService } from "../types";

interface LetterTemplate {
  id: string;
  name: string;
  perihal: string;
  generate: (resident: any, nomor: string, tanggal: string) => string;
}

const LETTER_TEMPLATES: LetterTemplate[] = [
  {
    id: "domisili",
    name: "Surat Keterangan Domisili (SKD)",
    perihal: "Surat Keterangan Domisili",
    generate: (resident, nomor, tanggal) => `PEMERINTAH KABUPATEN TASIKMALAYA
KECAMATAN JAMANIS
KANTOR KEPALA DESA BOJONGGAOK
Alamat: Jl. Sentral Bojonggaok No. 1, Jamanis, Tasikmalaya
--------------------------------------------------

SURAT KETERANGAN DOMISILI
Nomor: ${nomor || "140/___/SKD/BGK/" + new Date().getFullYear()}

Yang bertanda tangan di bawah ini, Kepala Desa Bojonggaok, Kecamatan Jamanis, Kabupaten Tasikmalaya, dengan ini menerangkan bahwa:

Nama Lengkap     : ${resident.name}
NIK              : ${resident.nik}
Jenis Kelamin    : ${resident.gender}
Tempat/Tgl Lahir : ${resident.birthPlace}, ${resident.birthDate}
Agama            : ${resident.religion || "Islam"}
Pendidikan       : ${resident.education || "SLTA / Sederajat"}
Pekerjaan        : ${resident.occupation || "Wiraswasta"}
Alamat           : ${resident.address || "RT " + (resident.rt || "01") + "/RW " + (resident.rw || "01") + " " + resident.dusun}

Adalah benar-benar warga yang berdomisili di wilayah Desa Bojonggaok, Kecamatan Jamanis, Kabupaten Tasikmalaya.

Demikian surat keterangan domisili ini dibuat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.

Bojonggaok, ${tanggal || new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
Kepala Desa Bojonggaok`
  },
  {
    id: "sku",
    name: "Surat Keterangan Usaha (SKU)",
    perihal: "Surat Keterangan Usaha (SKU)",
    generate: (resident, nomor, tanggal) => `PEMERINTAH KABUPATEN TASIKMALAYA
KECAMATAN JAMANIS
KANTOR KEPALA DESA BOJONGGAOK
Alamat: Jl. Sentral Bojonggaok No. 1, Jamanis, Tasikmalaya
--------------------------------------------------

SURAT KETERANGAN USAHA (SKU)
Nomor: ${nomor || "140/___/SKU/BGK/" + new Date().getFullYear()}

Yang bertanda tangan di bawah ini, Kepala Desa Bojonggaok, Kecamatan Jamanis, Kabupaten Tasikmalaya, menerangkan bahwa:

Nama Lengkap     : ${resident.name}
NIK              : ${resident.nik}
Jenis Kelamin    : ${resident.gender}
Tempat/Tgl Lahir : ${resident.birthPlace}, ${resident.birthDate}
Pekerjaan        : ${resident.occupation || "Wiraswasta"}
Alamat           : ${resident.address || "RT " + (resident.rt || "01") + "/RW " + (resident.rw || "01") + " " + resident.dusun}

Berdasarkan keterangan yang bersangkutan, nama tersebut di atas benar memiliki usaha sebagai berikut:
Nama/Jenis Usaha : ____________________ (Isi jenis usaha di sini)
Lokasi Usaha     : Desa Bojonggaok, Kec. Jamanis

Surat keterangan ini diberikan untuk persyaratan pengajuan berkas / administrasi keuangan usaha.

Demikian surat keterangan usaha ini dibuat untuk dapat digunakan sebagaimana mestinya.

Bojonggaok, ${tanggal || new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
Kepala Desa Bojonggaok`
  },
  {
    id: "sktm",
    name: "Surat Keterangan Tidak Mampu (SKTM)",
    perihal: "Surat Keterangan Tidak Mampu",
    generate: (resident, nomor, tanggal) => `PEMERINTAH KABUPATEN TASIKMALAYA
KECAMATAN JAMANIS
KANTOR KEPALA DESA BOJONGGAOK
Alamat: Jl. Sentral Bojonggaok No. 1, Jamanis, Tasikmalaya
--------------------------------------------------

SURAT KETERANGAN TIDAK MAMPU (SKTM)
Nomor: ${nomor || "140/___/SKTM/BGK/" + new Date().getFullYear()}

Yang bertanda tangan di bawah ini, Kepala Desa Bojonggaok, Kecamatan Jamanis, Kabupaten Tasikmalaya, menerangkan bahwa:

Nama Lengkap     : ${resident.name}
NIK              : ${resident.nik}
Jenis Kelamin    : ${resident.gender}
Tempat/Tgl Lahir : ${resident.birthPlace}, ${resident.birthDate}
Pekerjaan        : ${resident.occupation || "Wiraswasta"}
Alamat           : ${resident.address || "RT " + (resident.rt || "01") + "/RW " + (resident.rw || "01") + " " + resident.dusun}

Berdasarkan keterangan RT/RW dan data kependudukan kami, keluarga yang bersangkutan benar tergolong dalam keluarga kurang mampu/ekonomi lemah.

Surat keterangan ini dibuat untuk keperluan: Pengajuan Bantuan / Pelayanan Pendidikan.

Demikian surat keterangan ini dibuat agar dapat dipergunakan dengan baik.

Bojonggaok, ${tanggal || new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
Kepala Desa Bojonggaok`
  },
  {
    id: "skkb",
    name: "Surat Pengantar Kelakuan Baik (SKKB)",
    perihal: "Surat Pengantar Kelakuan Baik (SKCK)",
    generate: (resident, nomor, tanggal) => `PEMERINTAH KABUPATEN TASIKMALAYA
KECAMATAN JAMANIS
KANTOR KEPALA DESA BOJONGGAOK
Alamat: Jl. Sentral Bojonggaok No. 1, Jamanis, Tasikmalaya
--------------------------------------------------

SURAT PENGANTAR KELAKUAN BAIK
Nomor: ${nomor || "140/___/SKKB/BGK/" + new Date().getFullYear()}

Yang bertanda tangan di bawah ini, Kepala Desa Bojonggaok, Kecamatan Jamanis, Kabupaten Tasikmalaya, menerangkan bahwa:

Nama Lengkap     : ${resident.name}
NIK              : ${resident.nik}
Jenis Kelamin    : ${resident.gender}
Tempat/Tgl Lahir : ${resident.birthPlace}, ${resident.birthDate}
Agama            : ${resident.religion || "Islam"}
Pekerjaan        : ${resident.occupation || "Wiraswasta"}
Alamat           : ${resident.address || "RT " + (resident.rt || "01") + "/RW " + (resident.rw || "01") + " " + resident.dusun}

Berdasarkan pengamatan kami, warga tersebut di atas adalah berkelakuan baik, belum pernah tersangkut perkara pidana, serta aktif dalam kegiatan kemasyarakatan.

Surat pengantar ini diberikan untuk keperluan: Pengurusan Surat Keterangan Catatan Kepolisian (SKCK).

Demikian surat pengantar ini dibuat untuk digunakan sebagaimana mestinya.

Bojonggaok, ${tanggal || new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
Kepala Desa Bojonggaok`
  },
  {
    id: "pengantar",
    name: "Surat Pengantar Umum",
    perihal: "Surat Pengantar Kependudukan",
    generate: (resident, nomor, tanggal) => `PEMERINTAH KABUPATEN TASIKMALAYA
KECAMATAN JAMANIS
KANTOR KEPALA DESA BOJONGGAOK
Alamat: Jl. Sentral Bojonggaok No. 1, Jamanis, Tasikmalaya
--------------------------------------------------

SURAT KETERANGAN PENGANTAR
Nomor: ${nomor || "140/___/SKP/BGK/" + new Date().getFullYear()}

Yang bertanda tangan di bawah ini, Kepala Desa Bojonggaok, Kecamatan Jamanis, Kabupaten Tasikmalaya, menerangkan bahwa:

Nama Lengkap     : ${resident.name}
NIK              : ${resident.nik}
Jenis Kelamin    : ${resident.gender}
Tempat/Tgl Lahir : ${resident.birthPlace}, ${resident.birthDate}
Alamat           : ${resident.address || "RT " + (resident.rt || "01") + "/RW " + (resident.rw || "01") + " " + resident.dusun}

Menyatakan bahwa orang tersebut di atas adalah warga resmi kami yang bermaksud untuk mengurus administrasi kependudukan di tingkat Kecamatan.

Maka dengan ini kami berikan pengantar dan mohon bantuan kepada instansi terkait untuk proses selanjutnya.

Demikian untuk menjadikan maklum.

Bojonggaok, ${tanggal || new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
Kepala Desa Bojonggaok`
  }
];

interface AdminDashboardProps {
  data: VillageData;
  onLogout: () => void;
  onRefreshData: () => void;
}

export default function AdminDashboard({ data, onLogout, onRefreshData }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"perangkat" | "data" | "surat" | "arsip" | "galeri" | "complaints" | "services" | "residents">("perangkat");
  
  // Dialog / Modal states
  const [suratModalOpen, setSuratModalOpen] = useState(false);
  const [arsipModalOpen, setArsipModalOpen] = useState(false);
  const [detailSurat, setDetailSurat] = useState<Letter | null>(null);
  const [printSurat, setPrintSurat] = useState<Letter | null>(null);
  const [detailArsip, setDetailArsip] = useState<ArchiveDocument | null>(null);

  // Kades state
  const [kadesName, setKadesName] = useState(data.kades.name);
  const [kadesPhoto, setKadesPhoto] = useState(data.kades.photo);
  const [kadesPhotoPosition, setKadesPhotoPosition] = useState(data.kades.photoPosition || "center");
  const [savingKades, setSavingKades] = useState(false);

  // Profile image preview
  const [profileImage, setProfileImage] = useState(data.profilImage);
  const [savingProfileImg, setSavingProfileImg] = useState(false);

  // Top hero background image preview
  const [heroImage, setHeroImage] = useState(data.heroImage || "");
  const [savingHeroImg, setSavingHeroImg] = useState(false);

  // Stats form state
  const [population, setPopulation] = useState(data.statistics.population);
  const [families, setFamilies] = useState(data.statistics.families);
  const [area, setArea] = useState(data.statistics.area);
  const [hamlets, setHamlets] = useState(data.statistics.hamlets);
  const [rt, setRt] = useState(data.statistics.rt);
  const [rw, setRw] = useState(data.statistics.rw);
  const [borderNorth, setBorderNorth] = useState(data.statistics.borderNorth ?? "Desa Cangkuang");
  const [borderSouth, setBorderSouth] = useState(data.statistics.borderSouth ?? "Desa Pasirhuni");
  const [borderWest, setBorderWest] = useState(data.statistics.borderWest ?? "Desa Nagarawangi");
  const [borderEast, setBorderEast] = useState(data.statistics.borderEast ?? "Desa Sukamukti");
  const [savingStats, setSavingStats] = useState(false);

  // Contact info and socials state
  const [address, setAddress] = useState(data.address || "Kp Singabarong RT 001 RW 001, Kec. Jamanis, Kab. Tasikmalaya, Jawa Barat 46175");
  const [phone, setPhone] = useState(data.phone || "(0265) 4721-395");
  const [email, setEmail] = useState(data.email || "desabojonggaok@gmail.com");
  const [workHours, setWorkHours] = useState(data.workHours || "Senin – Jumat: 08.00 – 15.00 WIB");
  const [facebookUrl, setFacebookUrl] = useState(data.facebookUrl || "");
  const [instagramUrl, setInstagramUrl] = useState(data.instagramUrl || "");
  const [youtubeUrl, setYoutubeUrl] = useState(data.youtubeUrl || "");
  const [whatsappUrl, setWhatsappUrl] = useState(data.whatsappUrl || "");
  const [savingContactSocials, setSavingContactSocials] = useState(false);

  // Logo, Profile, and Vision state variables
  const [logoUrl, setLogoUrl] = useState(data.logoUrl || "");
  const [aboutText1, setAboutText1] = useState(data.aboutText1 || "");
  const [aboutText2, setAboutText2] = useState(data.aboutText2 || "");
  const [visionText, setVisionText] = useState(data.visionText || "");
  const [savingVillageProfile, setSavingVillageProfile] = useState(false);

  // Perangkat / Dusun form state matching
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [staffName, setStaffName] = useState("");
  const [staffRole, setStaffRole] = useState("");
  const [staffPhoto, setStaffPhoto] = useState("");
  const [staffPhotoPosition, setStaffPhotoPosition] = useState("center");
  const [showStaffForm, setShowStaffForm] = useState(false);
  const [isDusunGroup, setIsDusunGroup] = useState(false); // true if adding to 'dusun' rather than 'perangkat'

  // Letters (Surat) form & filter states
  const [suratFilter, setSuratFilter] = useState<"semua" | "masuk" | "keluar">("semua");
  const [suratSearch, setSuratSearch] = useState("");
  const [editingSuratId, setEditingSuratId] = useState<string | null>(null);
  const [suratNomor, setSuratNomor] = useState("");
  const [suratTanggal, setSuratTanggal] = useState("");
  const [suratJenis, setSuratJenis] = useState<"masuk" | "keluar">("masuk");
  const [suratPerihal, setSuratPerihal] = useState("");
  const [suratPengirim, setSuratPengirim] = useState("");
  const [suratKeterangan, setSuratKeterangan] = useState("");
  const [suratAttachments, setSuratAttachments] = useState<FileAttachment[]>([]);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [suratResidentId, setSuratResidentId] = useState("");
  const [selectedTemplateId, setSelectedTemplateId] = useState("");

  // Archives (Arsip) form & filter states
  const [arsipFilter, setArsipFilter] = useState<string>("semua");
  const [arsipSearch, setArsipSearch] = useState("");
  const [editingArsipId, setEditingArsipId] = useState<string | null>(null);
  const [arsipKategori, setArsipKategori] = useState<"sk" | "peraturan" | "laporan" | "undangan" | "lainnya">("sk");
  const [arsipTanggal, setArsipTanggal] = useState("");
  const [arsipNomor, setArsipNomor] = useState("");
  const [arsipJudul, setArsipJudul] = useState("");
  const [arsipDeskripsi, setArsipDeskripsi] = useState("");
  const [arsipAttachments, setArsipAttachments] = useState<FileAttachment[]>([]);

  // Services form & list states
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceTitle, setServiceTitle] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [serviceIconName, setServiceIconName] = useState("FileText");
  const [savingService, setSavingService] = useState(false);
  const [serviceSearch, setServiceSearch] = useState("");

  // Toast / Status state
  const [toastMessage, setToastMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // In-app confirmation dialog (avoids window.confirm being blocked in iframes)
  const [confirmDialog, setConfirmDialog] = useState<{ message: string; onConfirm: () => void } | null>(null);

  const requestConfirm = (message: string, onConfirm: () => void) => {
    setConfirmDialog({ message, onConfirm });
  };

  const showToast = (type: "success" | "error", text: string) => {
    setToastMessage({ type, text });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Residents (Data Penduduk) form & search states
  const [residentModalOpen, setResidentModalOpen] = useState(false);
  const [detailResident, setDetailResident] = useState<any | null>(null);
  const [editingResidentId, setEditingResidentId] = useState<string | null>(null);
  const [residentNik, setResidentNik] = useState("");
  const [residentName, setResidentName] = useState("");
  const [residentGender, setResidentGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [residentBirthPlace, setResidentBirthPlace] = useState("");
  const [residentBirthDate, setResidentBirthDate] = useState("");
  const [residentReligion, setResidentReligion] = useState("Islam");
  const [residentEducation, setResidentEducation] = useState("SLTA / Sederajat");
  const [residentOccupation, setResidentOccupation] = useState("");
  const [residentMaritalStatus, setResidentMaritalStatus] = useState<'Belum Kawin' | 'Kawin' | 'Cerai Hidup' | 'Cerai Mati'>('Belum Kawin');
  const [residentAddress, setResidentAddress] = useState("");
  const [residentRt, setResidentRt] = useState("01");
  const [residentRw, setResidentRw] = useState("01");
  const [residentDusun, setResidentDusun] = useState("Dusun Singabarong");
  const [savingResident, setSavingResident] = useState(false);
  const [residentSearch, setResidentSearch] = useState("");
  const [residentGenderFilter, setResidentGenderFilter] = useState("semua");
  const [residentDusunFilter, setResidentDusunFilter] = useState("semua");

  // Complaints / public messages states
  const [complaintSearch, setComplaintSearch] = useState("");
  const [complaintFilter, setComplaintFilter] = useState<"semua" | "pending" | "processed" | "resolved">("semua");
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [updatingComplaintStatus, setUpdatingComplaintStatus] = useState<string | null>(null);

  const handleUpdateComplaintStatus = async (id: string, status: 'pending' | 'processed' | 'resolved') => {
    setUpdatingComplaintStatus(id);
    try {
      const res = await fetch(`/api/complaints/${id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      const result = await res.json();
      if (res.ok && result.success) {
        showToast("success", "Status pengaduan berhasil diperbarui.");
        onRefreshData();
        if (selectedComplaint && selectedComplaint.id === id) {
          setSelectedComplaint(prev => prev ? { ...prev, status } : null);
        }
      } else {
        showToast("error", "Gagal memperbarui status: " + (result.error || "Kesalahan server"));
      }
    } catch (err) {
      console.error(err);
      showToast("error", "Koneksi ke server gagal.");
    } finally {
      setUpdatingComplaintStatus(null);
    }
  };

  const handleDeleteComplaint = (id: string) => {
    requestConfirm("Apakah Anda yakin ingin menghapus aduan ini?", async () => {
      try {
        const res = await fetch(`/api/complaints/${id}`, {
          method: "DELETE"
        });
        const result = await res.json();
        if (res.ok && result.success) {
          showToast("success", "Aduan berhasil dihapus.");
          onRefreshData();
          if (selectedComplaint && selectedComplaint.id === id) {
            setSelectedComplaint(null);
          }
        } else {
          showToast("error", "Gagal menghapus aduan: " + (result.error || "Kesalahan server"));
        }
      } catch (err) {
        console.error(err);
        showToast("error", "Koneksi ke server gagal.");
      }
    });
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceTitle || !serviceDescription) {
      showToast("error", "Judul dan deskripsi layanan wajib diisi.");
      return;
    }
    setSavingService(true);
    try {
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingServiceId,
          title: serviceTitle,
          description: serviceDescription,
          iconName: serviceIconName
        })
      });
      const result = await res.json();
      if (res.ok && result.success) {
        showToast("success", editingServiceId ? "Layanan berhasil diperbarui." : "Layanan baru berhasil ditambahkan.");
        onRefreshData();
        // Reset form
        setEditingServiceId(null);
        setServiceTitle("");
        setServiceDescription("");
        setServiceIconName("FileText");
      } else {
        showToast("error", "Gagal menyimpan layanan: " + (result.error || "Kesalahan server"));
      }
    } catch (err) {
      console.error(err);
      showToast("error", "Koneksi ke server gagal.");
    } finally {
      setSavingService(false);
    }
  };

  const handleDeleteService = (id: string) => {
    requestConfirm("Apakah Anda yakin ingin menghapus layanan kependudukan ini?", async () => {
      try {
        const res = await fetch(`/api/services/${id}`, {
          method: "DELETE"
        });
        const result = await res.json();
        if (res.ok && result.success) {
          showToast("success", "Layanan telah berhasil dihapus.");
          onRefreshData();
        } else {
          showToast("error", "Gagal menghapus layanan: " + (result.error || "Kesalahan server"));
        }
      } catch (err) {
        console.error(err);
        showToast("error", "Koneksi ke server gagal.");
      }
    });
  };

  const startEditService = (s: GovernmentService) => {
    setEditingServiceId(s.id);
    setServiceTitle(s.title);
    setServiceDescription(s.description);
    setServiceIconName(s.iconName || "FileText");
  };

  const cancelEditService = () => {
    setEditingServiceId(null);
    setServiceTitle("");
    setServiceDescription("");
    setServiceIconName("FileText");
  };

  const handleSaveResident = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!residentNik || !residentName || !residentBirthPlace || !residentBirthDate || !residentAddress) {
      showToast("error", "NIK, Nama Lengkap, Tempat Lahir, Tanggal Lahir, dan Alamat wajib diisi.");
      return;
    }
    if (residentNik.length !== 16 || isNaN(Number(residentNik))) {
      showToast("error", "NIK harus berupa 16 digit angka.");
      return;
    }
    setSavingResident(true);
    try {
      const res = await fetch("/api/residents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingResidentId,
          nik: residentNik,
          name: residentName,
          gender: residentGender,
          birthPlace: residentBirthPlace,
          birthDate: residentBirthDate,
          religion: residentReligion,
          education: residentEducation,
          occupation: residentOccupation,
          maritalStatus: residentMaritalStatus,
          address: residentAddress,
          rt: residentRt,
          rw: residentRw,
          dusun: residentDusun
        })
      });
      const result = await res.json();
      if (res.ok && result.success) {
        showToast("success", editingResidentId ? "Data penduduk berhasil diperbarui." : "Penduduk baru berhasil ditambahkan.");
        onRefreshData();
        setResidentModalOpen(false);
        resetResidentForm();
      } else {
        showToast("error", "Gagal menyimpan data penduduk: " + (result.error || "Kesalahan server"));
      }
    } catch (err) {
      console.error(err);
      showToast("error", "Koneksi ke server gagal.");
    } finally {
      setSavingResident(false);
    }
  };

  const handleDeleteResident = (id: string) => {
    requestConfirm("Apakah Anda yakin ingin menghapus data penduduk ini?", async () => {
      try {
        const res = await fetch(`/api/residents/${id}`, {
          method: "DELETE"
        });
        const result = await res.json();
        if (res.ok && result.success) {
          showToast("success", "Data penduduk berhasil dihapus.");
          onRefreshData();
        } else {
          showToast("error", "Gagal menghapus data penduduk: " + (result.error || "Kesalahan server"));
        }
      } catch (err) {
        console.error(err);
        showToast("error", "Koneksi ke server gagal.");
      }
    });
  };

  const startEditResident = (r: any) => {
    setEditingResidentId(r.id);
    setResidentNik(r.nik);
    setResidentName(r.name);
    setResidentGender(r.gender);
    setResidentBirthPlace(r.birthPlace);
    setResidentBirthDate(r.birthDate);
    setResidentReligion(r.religion || "Islam");
    setResidentEducation(r.education || "SLTA / Sederajat");
    setResidentOccupation(r.occupation || "");
    setResidentMaritalStatus(r.maritalStatus || "Belum Kawin");
    setResidentAddress(r.address || "");
    setResidentRt(r.rt || "01");
    setResidentRw(r.rw || "01");
    setResidentDusun(r.dusun || "Dusun Singabarong");
    setResidentModalOpen(true);
  };

  const resetResidentForm = () => {
    setEditingResidentId(null);
    setResidentNik("");
    setResidentName("");
    setResidentGender("Laki-laki");
    setResidentBirthPlace("");
    setResidentBirthDate("");
    setResidentReligion("Islam");
    setResidentEducation("SLTA / Sederajat");
    setResidentOccupation("");
    setResidentMaritalStatus("Belum Kawin");
    setResidentAddress("");
    setResidentRt("01");
    setResidentRw("01");
    setResidentDusun("Dusun Singabarong");
  };

  useEffect(() => {
    // Reset inputs when data changes (e.g., after save refresh)
    setKadesName(data.kades.name);
    setKadesPhoto(data.kades.photo);
    setKadesPhotoPosition(data.kades.photoPosition || "center");
    setProfileImage(data.profilImage);
    setHeroImage(data.heroImage || "");
    setPopulation(data.statistics.population);
    setFamilies(data.statistics.families);
    setArea(data.statistics.area);
    setHamlets(data.statistics.hamlets);
    setRt(data.statistics.rt);
    setRw(data.statistics.rw);
    setBorderNorth(data.statistics.borderNorth ?? "Desa Cangkuang");
    setBorderSouth(data.statistics.borderSouth ?? "Desa Pasirhuni");
    setBorderWest(data.statistics.borderWest ?? "Desa Nagarawangi");
    setBorderEast(data.statistics.borderEast ?? "Desa Sukamukti");
    setAddress(data.address || "Kp Singabarong RT 001 RW 001, Kec. Jamanis, Kab. Tasikmalaya, Jawa Barat 46175");
    setPhone(data.phone || "(0265) 4721-395");
    setEmail(data.email || "desabojonggaok@gmail.com");
    setWorkHours(data.workHours || "Senin – Jumat: 08.00 – 15.00 WIB");
    setFacebookUrl(data.facebookUrl || "");
    setInstagramUrl(data.instagramUrl || "");
    setYoutubeUrl(data.youtubeUrl || "");
    setWhatsappUrl(data.whatsappUrl || "");
    setLogoUrl(data.logoUrl || "");
    setAboutText1(data.aboutText1 || "");
    setAboutText2(data.aboutText2 || "");
    setVisionText(data.visionText || "");
  }, [data]);

  // Handle generalized Base64 image upload
  const handlePhotoUpload = async (file: File, callback: (url: string) => void) => {
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Data = reader.result as string;
      try {
        setUploadingFiles(true);
        const res = await fetch("/api/upload-base64", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, base64Data })
        });
        const uploadResult = await res.json();
        if (uploadResult.success) {
          callback(uploadResult.url);
          showToast("success", `File ${file.name} berhasil diunggah.`);
        } else {
          showToast("error", "Gagal mengunggah berkas: " + uploadResult.error);
        }
      } catch (err) {
        console.error(err);
        showToast("error", "Terjadi kesalahan saat mengunggah foto.");
      } finally {
        setUploadingFiles(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle generic document file uploads for letters and archives
  const handleMultipleFilesUpload = async (e: React.ChangeEvent<HTMLInputElement>, isSurat: boolean) => {
    if (!e.target.files) return;
    setUploadingFiles(true);
    const filesToUpload = Array.from(e.target.files) as File[];
    
    const uploadedAttachments: FileAttachment[] = [];
    
    for (const file of filesToUpload) {
      try {
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve) => {
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
        
        const base64Data = await base64Promise;

        const res = await fetch("/api/upload-base64", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, base64Data })
        });
        const uploadResult = await res.json();
        if (uploadResult.success) {
          uploadedAttachments.push({
            name: file.name,
            url: uploadResult.url,
            size: uploadResult.size
          });
        }
      } catch (err) {
        console.error("File upload error", err);
      }
    }

    if (isSurat) {
      setSuratAttachments(prev => [...prev, ...uploadedAttachments]);
    } else {
      setArsipAttachments(prev => [...prev, ...uploadedAttachments]);
    }
    setUploadingFiles(false);
    showToast("success", `${uploadedAttachments.length} lampiran berhasil diunggah.`);
  };

  // Save Kades Name & Photo
  const handleSaveKades = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingKades(true);
    try {
      const res = await fetch("/api/kades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: kadesName, photo: kadesPhoto, photoPosition: kadesPhotoPosition })
      });
      if (res.ok) {
        showToast("success", "Profil Kepala Desa berhasil diperbarui.");
        onRefreshData();
      } else {
        showToast("error", "Gagal menyimpan data Kepala Desa.");
      }
    } catch (err) {
      showToast("error", "Gagal menyimpan data Kepala Desa.");
    } finally {
      setSavingKades(false);
    }
  };

  // Save Profil Banner Image
  const handleSaveProfileImage = async () => {
    setSavingProfileImg(true);
    try {
      const res = await fetch("/api/profil-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photo: profileImage })
      });
      if (res.ok) {
        showToast("success", "Gambar Tampilan Profil Desa berhasil diperbarui.");
        onRefreshData();
      } else {
        showToast("error", "Gagal menyimpan tampilan profil.");
      }
    } catch (err) {
      showToast("error", "Gagal menyimpan tampilan profil.");
    } finally {
      setSavingProfileImg(false);
    }
  };

  // Save Top Hero Background Image
  const handleSaveHeroImage = async () => {
    setSavingHeroImg(true);
    try {
      const res = await fetch("/api/hero-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photo: heroImage })
      });
      if (res.ok) {
        showToast("success", "Gambar Latar Belakang Hero (Paling Atas) berhasil diperbarui.");
        onRefreshData();
      } else {
        showToast("error", "Gagal menyimpan gambar latar belakang hero.");
      }
    } catch (err) {
      showToast("error", "Gagal menyimpan gambar latar belakang hero.");
    } finally {
      setSavingHeroImg(false);
    }
  };

  // Save Contact Details & Social Media Links
  const handleSaveContactSocials = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingContactSocials(true);
    try {
      const res = await fetch("/api/contact-socials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address,
          phone,
          email,
          workHours,
          facebookUrl,
          instagramUrl,
          youtubeUrl,
          whatsappUrl
        })
      });
      if (res.ok) {
        showToast("success", "Informasi Hubungi Kami & Saluran Sosial berhasil disimpan.");
        onRefreshData();
      } else {
        showToast("error", "Gagal menyimpan informasi Hubungi Kami & Saluran Sosial.");
      }
    } catch (err) {
      showToast("error", "Gagal menyimpan informasi Hubungi Kami & Saluran Sosial.");
    } finally {
      setSavingContactSocials(false);
    }
  };

  // Save Village Profile (Logo, About us, and Vision)
  const handleSaveVillageProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingVillageProfile(true);
    try {
      const res = await fetch("/api/village-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          logoUrl,
          aboutText1,
          aboutText2,
          visionText
        })
      });
      if (res.ok) {
        showToast("success", "Logo, Profil & Visi/Misi Desa berhasil diperbarui.");
        onRefreshData();
      } else {
        showToast("error", "Gagal menyimpan detail profil desa.");
      }
    } catch (err) {
      showToast("error", "Koneksi ke server gagal.");
    } finally {
      setSavingVillageProfile(false);
    }
  };

  // Save Data Statistik
  const handleSaveStats = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingStats(true);
    try {
      const res = await fetch("/api/statistics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          population,
          families,
          area,
          hamlets,
          rt,
          rw,
          borderNorth,
          borderSouth,
          borderWest,
          borderEast
        })
      });
      if (res.ok) {
        showToast("success", "Statistik & Batas Wilayah Desa berhasil disimpan.");
        onRefreshData();
      } else {
        showToast("error", "Gagal memperbarui data statistik.");
      }
    } catch (err) {
      showToast("error", "Gagal memperbarui data statistik.");
    } finally {
      setSavingStats(false);
    }
  };

  // Perangkat / Staff operations
  const handleOpenStaffForm = (member?: StaffMember | HamletChief, isDusunGroupInput = false) => {
    setIsDusunGroup(isDusunGroupInput);
    if (member) {
      setEditingStaffId(member.id);
      setStaffName(member.name);
      setStaffRole(member.role);
      setStaffPhoto(member.photo);
      setStaffPhotoPosition(member.photoPosition || "center");
    } else {
      setEditingStaffId(null);
      setStaffName("");
      setStaffRole(isDusunGroupInput ? "Kepala Dusun" : "");
      setStaffPhoto("");
      setStaffPhotoPosition("center");
    }
    setShowStaffForm(true);
  };

  const handleSaveStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = isDusunGroup ? "/api/dusun" : "/api/perangkat";
    try {
      const payload: any = {
        name: staffName,
        role: staffRole,
        photo: staffPhoto,
        photoPosition: staffPhotoPosition
      };
      if (editingStaffId) payload.id = editingStaffId;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showToast("success", `Data ${isDusunGroup ? "Kepala Dusun" : "Perangkat"} berhasil disimpan.`);
        setShowStaffForm(false);
        onRefreshData();
      } else {
        showToast("error", "Terjadi kesalahan saat menyimpan perangkat.");
      }
    } catch (err) {
      showToast("error", "Terjadi kesalahan saat menyimpan perangkat.");
    }
  };

  const handleDeleteStaff = (id: string, isDusun: boolean) => {
    requestConfirm("Apakah Anda yakin ingin menghapus perangkat ini?", async () => {
      const endpoint = isDusun ? `/api/dusun/${id}` : `/api/perangkat/${id}`;
      try {
        const res = await fetch(endpoint, { method: "DELETE" });
        if (res.ok) {
          showToast("success", "Perangkat berhasil dihapus.");
          onRefreshData();
        } else {
          showToast("error", "Gagal menghapus perangkat.");
        }
      } catch (err) {
        showToast("error", "Gagal menghapus perangkat.");
      }
    });
  };

  // Surat Menyurat (Letters) Save and Delete
  const handleOpenSuratModal = (letter?: Letter) => {
    setSelectedTemplateId("");
    if (letter) {
      setEditingSuratId(letter.id);
      setSuratNomor(letter.nomor);
      setSuratTanggal(letter.tanggal);
      setSuratJenis(letter.jenis);
      setSuratPerihal(letter.perihal);
      setSuratPengirim(letter.pengirim);
      setSuratKeterangan(letter.keterangan);
      setSuratAttachments(letter.files || []);
      setSuratResidentId(letter.residentId || "");
    } else {
      setEditingSuratId(null);
      setSuratNomor("");
      const today = new Date().toISOString().split("T")[0];
      setSuratTanggal(today);
      setSuratJenis("masuk");
      setSuratPerihal("");
      setSuratPengirim("");
      setSuratKeterangan("");
      setSuratAttachments([]);
      setSuratResidentId("");
    }
    setSuratModalOpen(true);
  };

  const handleSaveSurat = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: any = {
        nomor: suratNomor,
        tanggal: suratTanggal,
        jenis: suratJenis,
        perihal: suratPerihal,
        pengirim: suratPengirim,
        keterangan: suratKeterangan,
        files: suratAttachments,
        residentId: suratResidentId || undefined
      };
      if (editingSuratId) payload.id = editingSuratId;

      const res = await fetch("/api/surat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showToast("success", "Data surat berhasil disimpan.");
        setSuratModalOpen(false);
        onRefreshData();
      } else {
        showToast("error", "Gagal menyimpan surat.");
      }
    } catch (err) {
      showToast("error", "Gagal menyimpan surat.");
    }
  };

  const handleDeleteSurat = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    requestConfirm("Apakah Anda yakin ingin menghapus arsip surat ini?", async () => {
      try {
        const res = await fetch(`/api/surat/${id}`, { method: "DELETE" });
        if (res.ok) {
          showToast("success", "Surat berhasil dihapus.");
          onRefreshData();
        } else {
          showToast("error", "Gagal menghapus surat.");
        }
      } catch (err) {
        showToast("error", "Gagal menghapus surat.");
      }
    });
  };

  // Arsip Dokumen (Archives) Save and Delete
  const handleOpenArsipModal = (docItem?: ArchiveDocument) => {
    if (docItem) {
      setEditingArsipId(docItem.id);
      setArsipKategori(docItem.kategori);
      setArsipTanggal(docItem.tanggal);
      setArsipNomor(docItem.nomor);
      setArsipJudul(docItem.judul);
      setArsipDeskripsi(docItem.deskripsi);
      setArsipAttachments(docItem.files || []);
    } else {
      setEditingArsipId(null);
      setArsipKategori("sk");
      const today = new Date().toISOString().split("T")[0];
      setArsipTanggal(today);
      setArsipNomor("");
      setArsipJudul("");
      setArsipDeskripsi("");
      setArsipAttachments([]);
    }
    setArsipModalOpen(true);
  };

  const handleSaveArsip = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: any = {
        kategori: arsipKategori,
        tanggal: arsipTanggal,
        nomor: arsipNomor,
        judul: arsipJudul,
        deskripsi: arsipDeskripsi,
        files: arsipAttachments
      };
      if (editingArsipId) payload.id = editingArsipId;

      const res = await fetch("/api/arsip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showToast("success", "Dokumen arsip berhasil disimpan.");
        setArsipModalOpen(false);
        onRefreshData();
      } else {
        showToast("error", "Gagal menyimpan arsip.");
      }
    } catch (err) {
      showToast("error", "Gagal menyimpan arsip.");
    }
  };

  const handleDeleteArsip = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    requestConfirm("Apakah Anda yakin ingin menghapus dokumen arsip ini?", async () => {
      try {
        const res = await fetch(`/api/arsip/${id}`, { method: "DELETE" });
        if (res.ok) {
          showToast("success", "Dokumen arsip berhasil dihapus.");
          onRefreshData();
        } else {
          showToast("error", "Gagal menghapus dokumen arsip.");
        }
      } catch (err) {
        showToast("error", "Gagal menghapus dokumen arsip.");
      }
    });
  };

  // Galeri Desa Image operations
  const handleUploadGaleriFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    
    await handlePhotoUpload(file, async (url) => {
      try {
        const res = await fetch("/api/galeri", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url })
        });
        if (res.ok) {
          showToast("success", "Gambar galeri baru berhasil ditambahkan.");
          onRefreshData();
        } else {
          showToast("error", "Gagal melampirkan ke database galeri.");
        }
      } catch (err) {
        showToast("error", "Gagal melampirkan ke database galeri.");
      }
    });

    // Reset files form input
    e.target.value = "";
  };

  const handleDeleteGaleriFile = (url: string) => {
    requestConfirm("Apakah Anda yakin ingin menghapus gambar dokumentasi ini?", async () => {
      try {
        const res = await fetch("/api/galeri", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url })
        });
        if (res.ok) {
          showToast("success", "Gambar dokumentasi dihapus dari galeri.");
          onRefreshData();
        } else {
          showToast("error", "Gagal menghapus gambar galeri.");
        }
      } catch (err) {
        showToast("error", "Gagal menghapus gambar galeri.");
      }
    });
  };

  // Filter & Search Logic
  const filteredLetters = (data.surat || []).filter(s => {
    if (suratFilter !== "semua" && s.jenis !== suratFilter) return false;
    const keywords = suratSearch.toLowerCase();
    return (
      (s.nomor || "").toLowerCase().includes(keywords) ||
      (s.perihal || "").toLowerCase().includes(keywords) ||
      (s.pengirim || "").toLowerCase().includes(keywords) ||
      (s.keterangan || "").toLowerCase().includes(keywords)
    );
  });

  const filteredArchives = (data.arsip || []).filter(a => {
    if (arsipFilter !== "semua" && a.kategori !== arsipFilter) return false;
    const keywords = arsipSearch.toLowerCase();
    return (
      (a.nomor || "").toLowerCase().includes(keywords) ||
      (a.judul || "").toLowerCase().includes(keywords) ||
      (a.deskripsi || "").toLowerCase().includes(keywords)
    );
  });

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans">
      
      {/* TOAST SYSTEM */}
      {toastMessage && (
        <div className={`fixed top-6 right-6 z-[999] p-4 rounded-xl shadow-lg flex items-center gap-3 border ${
          toastMessage.type === "success" 
            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
            : "bg-red-500/10 border-red-500/30 text-red-500"
        }`} style={{ animation: "slideIn 0.3s ease-out" }}>
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">{toastMessage.text}</span>
        </div>
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-[#050505] border-r border-neutral-800/40 flex flex-col shrink-0">
        <div className="p-6 border-b border-neutral-800/40 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
            <Users className="text-emerald-400 w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 block">&Sigma; Desa Portal</span>
            <span className="text-sm font-serif text-emerald-400">Panel Admin</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => setActiveTab("perangkat")} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeTab === "perangkat" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" /> Kades & Perangkat
          </button>
          
          <button 
            onClick={() => setActiveTab("data")} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeTab === "data" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <BarChart3 className="w-4 h-4" /> Kelola Halaman Depan
          </button>

          <button 
            onClick={() => setActiveTab("surat")} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeTab === "surat" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Mail className="w-4 h-4" /> Surat Menyurat
          </button>

          <button 
            onClick={() => setActiveTab("arsip")} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeTab === "arsip" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Archive className="w-4 h-4" /> Arsip Desa
          </button>

          <button 
            onClick={() => setActiveTab("galeri")} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeTab === "galeri" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <ImageIcon className="w-4 h-4" /> Galeri Desa
          </button>

          <button 
            onClick={() => setActiveTab("services")} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeTab === "services" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Landmark className="w-4 h-4" /> Layanan Pemerintahan
          </button>

          <button 
            onClick={() => setActiveTab("residents")} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeTab === "residents" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <IdCard className="w-4 h-4" /> Data Penduduk
          </button>

          <button 
            onClick={() => setActiveTab("complaints")} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
              activeTab === "complaints" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-neutral-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Inbox className="w-4 h-4" /> Pesan Pengaduan
            {(data.complaints?.filter(c => c.status === "pending").length || 0) > 0 && (
              <span className="ml-auto bg-emerald-500 text-black text-[9px] font-bold px-2 py-0.5 rounded-full">
                {data.complaints?.filter(c => c.status === "pending").length} baru
              </span>
            )}
          </button>
        </nav>

        <div className="p-4 border-t border-neutral-800/40">
          <button 
            onClick={onLogout}
            className="w-full text-left px-4 py-3 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-3 border border-transparent"
          >
            <LogOut className="w-4 h-4" /> Keluar (Logout)
          </button>
        </div>
      </aside>

      {/* DETAILED CONTENT WORKSPACE */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 border-b border-neutral-800/40 flex items-center justify-between px-8 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-10">
          <h1 className="text-lg font-semibold capitalize font-serif text-emerald-400 flex items-center gap-2">
            ADMIN &raquo; {
              activeTab === "perangkat" ? "Kades & Perangkat" : 
              activeTab === "data" ? "Kelola Halaman Depan" : 
              activeTab === "surat" ? "Surat Menyurat" : 
              activeTab === "arsip" ? "Arsip Dokumen" : 
              activeTab === "galeri" ? "Galeri & Kegiatan" : 
              activeTab === "services" ? "Kelola Layanan" :
              activeTab === "residents" ? "Kelola Data Penduduk" :
              "Aduan & Pesan Warga"
            }
          </h1>
          <a href="#beranda" target="_blank" className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-2">
            Lihat Website Utama <ExternalLink className="w-4 h-4" />
          </a>
        </header>

        <div className="p-8 max-w-6xl mx-auto space-y-8">
          
          {/* TAB 1: KADES & PERANGKAT DUSUN */}
          {activeTab === "perangkat" && (
            <div className="space-y-8 animate-fadeIn">
              {/* Kepala desa form card */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl relative">
                <h3 className="font-semibold text-lg text-white font-serif mb-6 flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">★</span> Kepala Desa (Kades)
                </h3>
                <form onSubmit={handleSaveKades} className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <img 
                      src={kadesPhoto || "https://picsum.photos/seed/kades-default/200/200.jpg"} 
                      alt="Kades preview" 
                      className="w-24 h-24 rounded-full object-cover border border-neutral-800"
                      style={{ objectPosition: kadesPhotoPosition || "center" }}
                    />
                    <label className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-[10px] font-bold uppercase tracking-widest rounded cursor-pointer transition-colors">
                      PILIH FOTO
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            handlePhotoUpload(e.target.files[0], async (url) => {
                              setKadesPhoto(url);
                              try {
                                await fetch("/api/kades", {
                                  method: "POST",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ name: kadesName, photo: url, photoPosition: kadesPhotoPosition })
                                });
                                onRefreshData();
                              } catch (err) {
                                console.error("Gagal melakukan auto-save foto kades:", err);
                              }
                            });
                          }
                        }} 
                      />
                    </label>
                  </div>
                  
                  <div className="flex-1 w-full space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">NAMA KEPALA DESA BESERTA GELAR</label>
                        <input 
                          type="text" 
                          required
                          value={kadesName} 
                          onChange={(e) => setKadesName(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">POSISI / RATAKAN FOTO (RE-CENTER)</label>
                        <select 
                          value={kadesPhotoPosition} 
                          onChange={(e) => setKadesPhotoPosition(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none text-white transition-all"
                        >
                          <option value="center">Tengah (Default)</option>
                          <option value="top">Atas (Fokus Atas - Full)</option>
                          <option value="center 10%">Atas - Penyesuaian 10% (Tinggi)</option>
                          <option value="center 15%">Atas - Penyesuaian 15%</option>
                          <option value="center 20%">Atas - Penyesuaian 20% (Sedang)</option>
                          <option value="center 25%">Atas - Penyesuaian 25%</option>
                          <option value="center 30%">Atas - Penyesuaian 30%</option>
                          <option value="center 35%">Atas - Penyesuaian 35%</option>
                          <option value="center 40%">Atas - Penyesuaian 40% (Sedikit)</option>
                          <option value="center 45%">Atas - Penyesuaian 45% (Dekat Tengah)</option>
                          <option value="bottom">Bawah (Fokus Bawah - Full)</option>
                          <option value="center 60%">Bawah - Penyesuaian 60%</option>
                          <option value="center 70%">Bawah - Penyesuaian 70%</option>
                          <option value="left">Sisi Kiri</option>
                          <option value="right">Sisi Kanan</option>
                        </select>
                      </div>
                    </div>
                    <button 
                      type="submit" 
                      disabled={savingKades}
                      className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" /> {savingKades ? "Menyimpan..." : "Simpan Info Kades"}
                    </button>
                  </div>
                </form>
              </div>

              {/* Staf perangkat desa section list */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-lg font-serif">Staf Inti Perangkat Desa</h3>
                  <button 
                    onClick={() => handleOpenStaffForm(undefined, false)}
                    className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold uppercase tracking-[0.15em] rounded-lg hover:bg-emerald-500/20 transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> TAMBAH STAF INTI
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.perangkat.map((p, idx) => (
                    <div key={p.id} className="border border-neutral-850 rounded-xl p-4 flex items-center justify-between hover:bg-neutral-900/20 transition-all group">
                      <div className="flex items-center gap-4">
                        <img 
                          src={p.photo || `https://picsum.photos/seed/staf-${idx}/200/200.jpg`} 
                          className="w-12 h-12 rounded-full object-cover border border-neutral-850 shrink-0" 
                          style={{ objectPosition: p.photoPosition || "center" }}
                          alt={p.name}
                        />
                        <div>
                          <h4 className="font-medium text-white">{p.name}</h4>
                          <span className="text-[10px] uppercase tracking-[0.1em] text-neutral-500 block">{p.role}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleOpenStaffForm(p, false)}
                          className="p-2 border border-neutral-800 rounded-lg text-emerald-400 hover:bg-emerald-400/10"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteStaff(p.id, false)}
                          className="p-2 border border-neutral-800 rounded-lg text-red-400 hover:bg-red-400/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kepala Dusun (Hamlet chiefs) list */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-lg font-serif">Kepala Dusun (Kadus)</h3>
                  <button 
                    onClick={() => handleOpenStaffForm(undefined, true)}
                    className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold uppercase tracking-[0.15em] rounded-lg hover:bg-emerald-500/20 transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> TAMBAH KADUS
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.dusun.map((d, idx) => (
                    <div key={d.id} className="border border-neutral-850 rounded-xl p-4 flex items-center justify-between hover:bg-neutral-900/20 transition-all group">
                      <div className="flex items-center gap-4">
                        <img 
                          src={d.photo || `https://picsum.photos/seed/dusun-${idx}/200/200.jpg`} 
                          className="w-12 h-12 rounded-full object-cover border border-neutral-850 shrink-0" 
                          style={{ objectPosition: d.photoPosition || "center" }}
                          alt={d.name}
                        />
                        <div>
                          <h4 className="font-medium text-white">{d.name}</h4>
                          <span className="text-[10px] uppercase tracking-[0.1em] text-neutral-500 block">{d.role}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleOpenStaffForm(d, true)}
                          className="p-2 border border-neutral-800 rounded-lg text-emerald-400 hover:bg-emerald-400/10"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteStaff(d.id, true)}
                          className="p-2 border border-neutral-800 rounded-lg text-red-400 hover:bg-red-400/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DATA PENDUDUK & BANNER IMAGE */}
          {activeTab === "data" && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Profile image edit banner */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl relative">
                <h3 className="font-semibold text-lg font-serif mb-4 flex items-center gap-2">
                  <ImageIcon className="text-emerald-400 w-5 h-5" /> Tampilan Foto Profil Desa
                </h3>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="w-full md:w-1/2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">PREVIEW GAMBAR AKTIF</label>
                    <img 
                      src={profileImage || "https://picsum.photos/seed/desa-bojong-padi-pro/800/1000.jpg"} 
                      alt="Profil Desa" 
                      className="w-full h-48 object-cover rounded-lg border border-neutral-800" 
                    />
                  </div>
                  
                  <div className="flex-1 w-full space-y-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">GANTI FOTO PROFIL DESA DAN TENTANG KAMI</label>
                      <label className="w-full border border-dashed border-neutral-800 hover:border-emerald-500/40 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.01] transition-all">
                        <UploadCloud className="w-8 h-8 text-neutral-500 mb-2" />
                        <span className="text-sm text-neutral-400 mb-1">Klik untuk upload foto baru</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              handlePhotoUpload(e.target.files[0], async (url) => {
                                setProfileImage(url);
                                try {
                                  await fetch("/api/profil-image", {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ photo: url })
                                  });
                                  onRefreshData();
                                } catch (err) {
                                  console.error("Gagal melakukan auto-save profil-image:", err);
                                }
                              });
                            }
                          }} 
                        />
                      </label>
                    </div>

                    <button 
                      onClick={handleSaveProfileImage}
                      disabled={savingProfileImg}
                      className="w-full px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" /> {savingProfileImg ? "Menyimpan..." : "Simpan Banner Profil"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Hero background image edit banner */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl relative">
                <h3 className="font-semibold text-lg font-serif mb-4 flex items-center gap-2">
                  <ImageIcon className="text-emerald-400 w-5 h-5" /> Tampilan Foto Latar Belakang Hero (Paling Atas)
                </h3>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="w-full md:w-1/2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">PREVIEW GAMBAR AKTIF</label>
                    <img 
                      src={heroImage || "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=1920"} 
                      alt="Latar Belakang Hero" 
                      className="w-full h-48 object-cover rounded-lg border border-neutral-800" 
                    />
                  </div>
                  
                  <div className="flex-1 w-full space-y-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">GANTI FOTO LATAR BELAKANG HERO UTAMA</label>
                      <label className="w-full border border-dashed border-neutral-800 hover:border-emerald-500/40 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.01] transition-all">
                        <UploadCloud className="w-8 h-8 text-neutral-500 mb-2" />
                        <span className="text-sm text-neutral-400 mb-1">Klik untuk upload foto baru</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              handlePhotoUpload(e.target.files[0], async (url) => {
                                setHeroImage(url);
                                try {
                                  await fetch("/api/hero-image", {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ photo: url })
                                  });
                                  onRefreshData();
                                } catch (err) {
                                  console.error("Gagal melakukan auto-save hero-image:", err);
                                }
                              });
                            }
                          }} 
                        />
                      </label>
                    </div>

                    <button 
                      onClick={handleSaveHeroImage}
                      disabled={savingHeroImg}
                      className="w-full px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" /> {savingHeroImg ? "Menyimpan..." : "Simpan Gambar Hero"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Identitas, Logo, & Profil / Visi Desa edit panel */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl relative">
                <h3 className="font-semibold text-lg font-serif mb-4 flex items-center gap-2">
                  <Landmark className="text-emerald-400 w-5 h-5" /> Identitas, Logo & Profil Visi Desa
                </h3>
                <p className="text-neutral-400 text-xs mb-6">Sesuaikan logo kecil di navbar kiri, uraian deskripsi sejarah/tentang desa, serta kalimat visi pembangunan desa.</p>

                <form onSubmit={handleSaveVillageProfile} className="space-y-6">
                  {/* Logo Upload Section */}
                  <div className="border border-neutral-850 bg-[#070707]/60 p-5 rounded-xl">
                    <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">Logo / Foto Kecil Navbar Kiri</h4>
                    <div className="flex flex-col md:flex-row gap-6 items-center">
                      <div className="w-20 h-20 rounded-full border border-neutral-850 bg-neutral-950 flex items-center justify-center overflow-hidden shrink-0">
                        {logoUrl ? (
                          <img src={logoUrl} alt="Logo Preview" className="w-full h-full object-cover" />
                        ) : (
                          <Landmark className="text-neutral-600 w-8 h-8" />
                        )}
                      </div>
                      <div className="flex-1 w-full space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 block">UPLOAD LOGO BARU (FORMAT BULAT/KOTAK KECIL)</label>
                        <div className="flex items-center gap-3">
                          <label className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors shrink-0">
                            PILIH LOGO
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={(e) => {
                                if (e.target.files?.[0]) {
                                  handlePhotoUpload(e.target.files[0], async (url) => {
                                    setLogoUrl(url);
                                    try {
                                      await fetch("/api/village-profile", {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({ logoUrl: url, aboutText1, aboutText2, visionText })
                                      });
                                      onRefreshData();
                                    } catch (err) {
                                      console.error("Gagal melakukan auto-save logoUrl:", err);
                                    }
                                  });
                                }
                              }} 
                            />
                          </label>
                          {logoUrl && (
                            <button
                              type="button"
                              onClick={() => setLogoUrl("")}
                              className="px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors"
                            >
                              Hapus
                            </button>
                          )}
                        </div>
                        <span className="text-[10px] text-neutral-600 block">Format gambar persegi/lingkaran (JPG, PNG) disarankan agar pas di navbar kiri hulu.</span>
                      </div>
                    </div>
                  </div>

                  {/* About/Profil Textarea section */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Tentang & Uraian Profil Desa</h4>
                    
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">PROFIL PARAGRAF 1 (UMUM & GEOGRAFIS)</label>
                      <textarea 
                        rows={4}
                        value={aboutText1}
                        onChange={(e) => setAboutText1(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all placeholder:text-neutral-800"
                        placeholder="Uraian paragraf pertama tentang lokasi, luas dan kondisi geografis desa Anda..."
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">PROFIL PARAGRAF 2 (MATA PENCAHARIAN & BUDAYA)</label>
                      <textarea 
                        rows={4}
                        value={aboutText2}
                        onChange={(e) => setAboutText2(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all placeholder:text-neutral-800"
                        placeholder="Uraian paragraf kedua mengenai adat, kerajinan, mata pencaharian, maupun gotong-royong..."
                      />
                    </div>
                  </div>

                  {/* Vision Section */}
                  <div>
                    <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-3">Visi Pembangunan Desa</h4>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">KALIMAT VISI UTAMA</label>
                    <textarea 
                      rows={3}
                      value={visionText}
                      onChange={(e) => setVisionText(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all placeholder:text-neutral-800 italic"
                      placeholder="Mewujudkan desa yang maju, mandiri, sejahtera..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={savingVillageProfile}
                    className="w-full px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" /> {savingVillageProfile ? "Menyimpan..." : "Simpan Identitas & Profil Visi"}
                  </button>
                </form>
              </div>

              {/* Contact and Social media edit panel */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl relative">
                <h3 className="font-semibold text-lg font-serif mb-4 flex items-center gap-2">
                  <Phone className="text-emerald-400 w-5 h-5" /> Informasi Hubungi Kami & Saluran Sosial
                </h3>
                
                <form onSubmit={handleSaveContactSocials} className="space-y-6">
                  <div>
                    <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">Informasi Kontak Kantor Desa</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">ALAMAT BALAI DESA</label>
                        <input 
                          type="text" 
                          required
                          value={address} 
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="Contoh: Kp Singabarong RT 001 RW 001, Kec. Jamanis, Kab. Tasikmalaya..."
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">TELEPON HUBUNGAN</label>
                        <input 
                          type="text" 
                          required
                          value={phone} 
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="Contoh: (0265) 4721-395"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">SURAT ELEKTRONIK (EMAIL)</label>
                        <input 
                          type="email" 
                          required
                          value={email} 
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="Contoh: desabojonggaok@gmail.com"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">JAM LAYANAN TERBUKA</label>
                        <input 
                          type="text" 
                          required
                          value={workHours} 
                          onChange={(e) => setWorkHours(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="Contoh: Senin – Jumat: 08.00 – 15.00 WIB"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-neutral-800/40 pt-6">
                    <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">Tautan Saluran Sosial (Opsional)</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">FACEBOOK (URL)</label>
                        <input 
                          type="text" 
                          value={facebookUrl} 
                          onChange={(e) => setFacebookUrl(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="https://facebook.com/..."
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">INSTAGRAM (URL)</label>
                        <input 
                          type="text" 
                          value={instagramUrl} 
                          onChange={(e) => setInstagramUrl(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="https://instagram.com/..."
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">YOUTUBE (URL)</label>
                        <input 
                          type="text" 
                          value={youtubeUrl} 
                          onChange={(e) => setYoutubeUrl(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="https://youtube.com/..."
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">WHATSAPP / CHAT LINK (URL)</label>
                        <input 
                          type="text" 
                          value={whatsappUrl} 
                          onChange={(e) => setWhatsappUrl(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="https://wa.me/..."
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={savingContactSocials}
                    className="w-full px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" /> {savingContactSocials ? "Menyimpan..." : "Simpan Kontak & Saluran Sosial"}
                  </button>
                </form>
              </div>

              {/* Statistical variables edit */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl relative">
                <h3 className="font-semibold text-lg font-serif mb-6">Statistik & Kependudukan</h3>
                
                <form onSubmit={handleSaveStats} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">JUMLAH PENDUDUK (JIWA)</label>
                      <input 
                        type="number" 
                        required
                        value={population} 
                        onChange={(e) => setPopulation(Number(e.target.value))}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">KEPALA KELUARGA (KK)</label>
                      <input 
                        type="number" 
                        required
                        value={families} 
                        onChange={(e) => setFamilies(Number(e.target.value))}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">LUAS WILAYAH (HEKTAR)</label>
                      <input 
                        type="number" 
                        step="0.01"
                        required
                        value={area} 
                        onChange={(e) => setArea(Number(e.target.value))}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">JUMLAH DUSUN</label>
                      <input 
                        type="number" 
                        required
                        value={hamlets} 
                        onChange={(e) => setHamlets(Number(e.target.value))}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">RT WILAYAH</label>
                      <input 
                        type="number" 
                        required
                        value={rt} 
                        onChange={(e) => setRt(Number(e.target.value))}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">RW WILAYAH</label>
                      <input 
                        type="number" 
                        required
                        value={rw} 
                        onChange={(e) => setRw(Number(e.target.value))}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                      />
                    </div>
                  </div>

                  <div className="border-t border-neutral-800/40 pt-6">
                    <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">Batas Territorial Desa</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">BATAS UTARA</label>
                        <input 
                          type="text" 
                          required
                          value={borderNorth} 
                          onChange={(e) => setBorderNorth(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="Contoh: Desa Cangkuang"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">BATAS SELATAN</label>
                        <input 
                          type="text" 
                          required
                          value={borderSouth} 
                          onChange={(e) => setBorderSouth(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="Contoh: Desa Pasirhuni"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">BATAS BARAT</label>
                        <input 
                          type="text" 
                          required
                          value={borderWest} 
                          onChange={(e) => setBorderWest(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="Contoh: Desa Nagarawangi"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">BATAS TIMUR</label>
                        <input 
                          type="text" 
                          required
                          value={borderEast} 
                          onChange={(e) => setBorderEast(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                          placeholder="Contoh: Desa Sukamukti"
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={savingStats}
                    className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" /> {savingStats ? "Menyimpan..." : "Simpan Statistik Penduduk"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 3: SURAT MENYURAT */}
          {activeTab === "surat" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                  <h3 className="font-semibold text-lg font-serif">Arsip Surat Menyurat Desa</h3>
                  
                  <button 
                    onClick={() => handleOpenSuratModal()}
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> TAMBAH ARSIP SURAT
                  </button>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <div className="flex gap-1.5 shrink-0">
                    {(["semua", "masuk", "keluar"] as const).map((opt) => (
                      <button 
                        key={opt}
                        onClick={() => setSuratFilter(opt)}
                        className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] border transition-all ${
                          suratFilter === opt 
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                            : "border-neutral-800 text-neutral-400 hover:text-white"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-neutral-600 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      value={suratSearch}
                      onChange={(e) => setSuratSearch(e.target.value)}
                      placeholder="Cari perihal, nomor surat, instansi..." 
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-lg pl-11 pr-4 py-2.5 text-sm placeholder-neutral-600 focus:outline-none focus:border-emerald-500/30 transition-all"
                    />
                  </div>
                </div>

                {/* Letters table list */}
                {filteredLetters.length === 0 ? (
                  <div className="text-center py-12 text-neutral-600">
                    <FolderClock className="w-12 h-12 mb-3 mx-auto text-neutral-700" />
                    <span>Belum ada data surat kependudukan yang cocok.</span>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="border-b border-neutral-850 text-neutral-500 text-[10px] uppercase font-bold tracking-wider">
                          <th className="py-3 px-4">No. Surat</th>
                          <th className="py-3 px-4">Tanggal</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 max-w-xs">Perihal</th>
                          <th className="py-3 px-4">Pengirim / Tujuan</th>
                          <th className="py-3 px-4 text-center">Lampiran</th>
                          <th className="py-3 px-4 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredLetters.map((s) => (
                          <tr 
                            key={s.id} 
                            onClick={() => setDetailSurat(s)}
                            className="border-b border-neutral-850 hover:bg-white/[0.01] cursor-pointer transition-all"
                          >
                            <td className="py-4 px-4 font-mono text-emerald-300 text-xs">{s.nomor}</td>
                            <td className="py-4 px-4 text-neutral-400 font-mono text-xs">{s.tanggal}</td>
                            <td className="py-4 px-4">
                              <span className={`inline-block px-2.5 py-1 rounded text-[9px] uppercase font-bold text-center tracking-wider shrink-0 ${
                                s.jenis === "masuk" 
                                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" 
                                  : "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                              }`}>
                                {s.jenis === "masuk" ? "Masuk" : "Keluar"}
                              </span>
                            </td>
                            <td className="py-4 px-4 font-semibold text-white max-w-xs truncate">
                              <div>{s.perihal}</div>
                              {s.residentId && (() => {
                                const resident = (data.residents || []).find(r => r.id === s.residentId);
                                if (!resident) return null;
                                return (
                                  <div className="mt-1" onClick={(e) => e.stopPropagation()}>
                                    <button
                                      type="button"
                                      onClick={() => setDetailResident(resident)}
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all cursor-pointer"
                                    >
                                      <IdCard className="w-2.5 h-2.5" /> {resident.name}
                                    </button>
                                  </div>
                                );
                              })()}
                            </td>
                            <td className="py-4 px-4 text-neutral-400">{s.pengirim}</td>
                            <td className="py-4 px-4 text-center">
                              {s.files && s.files.length > 0 ? (
                                <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-mono">
                                  <Paperclip className="w-3.5 h-3.5" /> {s.files.length} File
                                </span>
                              ) : (
                                <span className="text-neutral-700 text-xs font-mono">-</span>
                              )}
                            </td>
                            <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                              <div className="inline-flex items-center gap-2">
                                <button 
                                  onClick={() => handleOpenSuratModal(s)}
                                  className="p-1 px-2 border border-neutral-800 rounded text-emerald-400 hover:bg-emerald-400/10 transition-colors"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button 
                                  onClick={(e) => handleDeleteSurat(s.id, e)}
                                  className="p-1 px-2 border border-neutral-800 rounded text-red-500 hover:bg-red-500/10 transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: ARSIP DESA */}
          {activeTab === "arsip" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                  <h3 className="font-semibold text-lg font-serif">Arsip Dokumen Negara & Desa</h3>
                  
                  <button 
                    onClick={() => handleOpenArsipModal()}
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> TAMBAH ARSIP BARU
                  </button>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <div className="flex flex-wrap gap-1.5 min-w-0">
                    {["semua", "sk", "peraturan", "laporan", "undangan", "lainnya"].map((cat) => (
                      <button 
                        key={cat}
                        onClick={() => setArsipFilter(cat)}
                        className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-[0.1em] border transition-all ${
                          arsipFilter === cat 
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                            : "border-neutral-800 text-neutral-400 hover:text-white"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-neutral-600 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      value={arsipSearch}
                      onChange={(e) => setArsipSearch(e.target.value)}
                      placeholder="Cari berkas laporan, nomor keputusan..." 
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-lg pl-11 pr-4 py-2 text-sm placeholder-neutral-600 focus:outline-none focus:border-emerald-500/30 transition-all"
                    />
                  </div>
                </div>

                {/* Documents Grid */}
                {filteredArchives.length === 0 ? (
                  <div className="text-center py-12 text-neutral-600">
                    <FolderClock className="w-12 h-12 mb-3 mx-auto text-neutral-700" />
                    <span>Belum ada berkas arsip yang cocok atau tersimpan.</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredArchives.map((a) => (
                      <div 
                        key={a.id} 
                        onClick={() => setDetailArsip(a)}
                        className="bg-neutral-950/60 border border-neutral-850 rounded-xl p-5 hover:border-emerald-500/20 cursor-pointer hover:bg-neutral-905 transition-all relative flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                              {a.kategori}
                            </span>
                            <span className="text-neutral-500 font-mono text-[10px]">{a.tanggal}</span>
                          </div>
                          
                          <h4 className="font-serif text-white text-base leading-snug mb-1 font-semibold">{a.judul}</h4>
                          <span className="text-neutral-500 font-mono text-xs">{a.nomor}</span>
                          <p className="text-neutral-400 text-xs leading-relaxed mt-2 line-clamp-2">{a.deskripsi}</p>
                        </div>

                        <div className="flex items-center justify-between border-t border-neutral-850/40 mt-4 pt-3">
                          <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-mono">
                            <Paperclip className="w-3.5 h-3.5" /> {a.files.length} Lampiran
                          </span>

                          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            <button 
                              onClick={() => handleOpenArsipModal(a)}
                              className="p-1 px-2 border border-neutral-850 rounded text-emerald-400 hover:bg-emerald-400/10 transition-colors"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={(e) => handleDeleteArsip(a.id, e)}
                              className="p-1 px-2 border border-neutral-850 rounded text-red-500 hover:bg-red-500/10 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: GALERI KEGIATAN */}
          {activeTab === "galeri" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl">
                <h3 className="font-semibold text-lg font-serif mb-2">Galeri Foto Kegiatan & Pembangunan</h3>
                <p className="text-neutral-400 text-xs mb-6">Upload dokumentasi baru yang akan otomatis ditayangkan di galeri depan balai desa.</p>
                
                <div className="mb-8">
                  <label className="w-full border-2 border-dashed border-neutral-800 hover:border-emerald-500/40 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.01] transition-all">
                    <UploadCloud className="w-10 h-10 text-neutral-500 mb-2" />
                    <span className="text-sm text-neutral-400 mb-1 font-semibold">KLIK SAMPAIKAN FOTO DOKUMENTASI</span>
                    <span className="text-[10px] text-neutral-600 block">Mendukung format JPG, PNG</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleUploadGaleriFile} 
                    />
                  </label>
                </div>

                {/* Gallery List */}
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 mb-4">GAMBAR YANG DITAYANGKAN</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {data.galeri.map((img, idx) => (
                    <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden group border border-neutral-850">
                      <img 
                        src={img} 
                        alt="Galeri item" 
                        className="w-full h-full object-cover transition-all duration-300" 
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <button 
                          onClick={() => handleDeleteGaleriFile(img)}
                          className="p-3 bg-red-500/20 text-red-500 border border-red-500/30 hover:bg-red-500 text-white rounded-full transition-all flex items-center justify-center"
                        >
                          <Trash2 className="w-5 h-5 focus:outline-none" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: PESAN PENGADUAN WARGA */}
          {activeTab === "complaints" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-lg font-serif mb-1 text-white">Layanan Pengaduan & Aspirasi Warga</h3>
                    <p className="text-neutral-400 text-xs text-neutral-500">Kelola pesan masuk, laporan pengaduan, dan berkas lampiran dari warga desa.</p>
                  </div>
                </div>

                {/* Filters and Search */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3.5 top-3.5 text-neutral-500 w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="Cari nama pengirim, perihal, atau isi aduan..."
                      value={complaintSearch}
                      onChange={(e) => setComplaintSearch(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:border-emerald-500/30 focus:outline-none transition-all placeholder:text-neutral-700" 
                    />
                  </div>
                  
                  <div className="flex items-center gap-1.5 bg-neutral-950 border border-neutral-850 rounded-lg p-1 shrink-0">
                    {(["semua", "pending", "processed", "resolved"] as const).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setComplaintFilter(filter)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-all ${
                          complaintFilter === filter 
                            ? "bg-emerald-500 text-black shadow" 
                            : "text-neutral-400 hover:bg-white/5"
                        }`}
                      >
                        {filter === "semua" ? "Semua" : filter === "pending" ? "Menunggu" : filter === "processed" ? "Diproses" : "Selesai"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* List of complaints */}
                {(() => {
                  const filtered = (data.complaints || []).filter(c => {
                    const matchesSearch = 
                      c.name.toLowerCase().includes(complaintSearch.toLowerCase()) ||
                      c.subject.toLowerCase().includes(complaintSearch.toLowerCase()) ||
                      c.content.toLowerCase().includes(complaintSearch.toLowerCase());
                    const matchesFilter = complaintFilter === "semua" || c.status === complaintFilter;
                    return matchesSearch && matchesFilter;
                  });

                  if (filtered.length === 0) {
                    return (
                      <div className="border border-dashed border-neutral-850 rounded-xl p-12 text-center text-neutral-500">
                        <MessageSquare className="w-10 h-10 mx-auto text-neutral-600 mb-2" />
                        <p className="text-sm font-medium">Tidak ada pesan pengaduan ditemukan</p>
                        <p className="text-[10px] text-neutral-600 mt-1">Sesuaikan filter pencarian atau tunggu pengaduan baru dari warga.</p>
                      </div>
                    );
                  }

                  return (
                    <div className="grid grid-cols-1 gap-4">
                      {filtered.map((c) => (
                        <div 
                          key={c.id} 
                          className="border border-neutral-850 bg-[#0d0d0d]/40 rounded-xl p-5 hover:border-neutral-800 transition-all cursor-pointer flex flex-col md:flex-row md:items-start justify-between gap-4"
                          onClick={() => setSelectedComplaint(c)}
                        >
                          <div className="space-y-2 flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              {c.status === "pending" && (
                                <span className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                                  Menunggu
                                </span>
                              )}
                              {c.status === "processed" && (
                                <span className="bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                                  Diproses
                                </span>
                              )}
                              {c.status === "resolved" && (
                                <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                                  Selesai
                                </span>
                              )}
                              <span className="text-neutral-500 font-mono text-[10.5px]">{c.date}</span>
                            </div>

                            <h4 className="font-semibold text-white text-base font-serif truncate">{c.subject}</h4>
                            <p className="text-neutral-400 text-xs line-clamp-2 leading-relaxed">{c.content}</p>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500 pt-1">
                              <span className="truncate">Pengirim: <strong className="text-neutral-300 font-medium">{c.name}</strong></span>
                              <span className="hidden sm:inline text-neutral-700">•</span>
                              <span className="truncate">Telp: <strong className="text-neutral-400 font-mono">{c.phone}</strong></span>
                              {c.files && c.files.length > 0 && (
                                <>
                                  <span className="hidden sm:inline text-neutral-700">•</span>
                                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                                    <Paperclip className="w-3.5 h-3.5" /> {c.files.length} Lampiran
                                  </span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 self-end md:self-start" onClick={(e) => e.stopPropagation()}>
                            <button
                              type="button"
                              onClick={() => setSelectedComplaint(c)}
                              className="px-3 py-1.5 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 rounded text-neutral-300 text-xs font-semibold flex items-center gap-1 transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" /> Detail
                            </button>

                            <div className="relative group">
                              <button
                                type="button"
                                className="px-3 py-1.5 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 rounded text-neutral-300 text-xs font-semibold flex items-center gap-1 transition-colors"
                              >
                                Status
                              </button>
                              <div className="absolute right-0 bottom-full md:bottom-auto md:top-full mt-1 w-32 bg-[#090909] border border-neutral-850 rounded-lg shadow-xl py-1 hidden group-focus-within:block group-hover:block z-30">
                                <button 
                                  key="status-pending"
                                  type="button"
                                  onClick={() => handleUpdateComplaintStatus(c.id, 'pending')}
                                  className="w-full text-left px-3 py-2 text-xs text-amber-500 hover:bg-neutral-900 transition-colors font-medium"
                                >
                                  Menunggu
                                </button>
                                <button 
                                  key="status-processed"
                                  type="button"
                                  onClick={() => handleUpdateComplaintStatus(c.id, 'processed')}
                                  className="w-full text-left px-3 py-2 text-xs text-blue-400 hover:bg-neutral-900 transition-colors font-medium"
                                >
                                  Diproses
                                </button>
                                <button 
                                  key="status-resolved"
                                  type="button"
                                  onClick={() => handleUpdateComplaintStatus(c.id, 'resolved')}
                                  className="w-full text-left px-3 py-2 text-xs text-emerald-400 hover:bg-neutral-900 transition-colors font-medium"
                                >
                                  Selesai
                                </button>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDeleteComplaint(c.id)}
                              className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/10 hover:border-red-500/25 rounded transition-all"
                              title="Hapus Aduan"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}

              </div>
            </div>
          )}

          {/* TAB 7: KELOLA LAYANAN TERPADU PEMERINTAHAN */}
          {activeTab === "services" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* COLUMN 1: FORM TAMBAH / EDIT LAYANAN */}
                <div className="lg:col-span-1 bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl self-start">
                  <h3 className="font-semibold text-lg text-white font-serif mb-4 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">★</span> 
                    {editingServiceId ? "Edit Layanan Pemerintahan" : "Tambah Layanan Baru"}
                  </h3>
                  <p className="text-xs text-neutral-500 mb-6">
                    Layanan terpadu yang didaftarkan di sini akan tampil secara interaktif pada bagian halaman depan kependudukan.
                  </p>

                  <form onSubmit={handleSaveService} className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">NAMA LAYANAN</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Contoh: Pengurusan KTP & KK"
                        value={serviceTitle}
                        onChange={(e) => setServiceTitle(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-2.5 text-sm focus:border-emerald-500/30 focus:outline-none transition-all placeholder:text-neutral-700 text-white" 
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">DESKRIPSI INTEGRAL</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Berikan panduan singkat mengenai tata cara pembuatannya..."
                        value={serviceDescription}
                        onChange={(e) => setServiceDescription(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-2.5 text-sm focus:border-emerald-500/30 focus:outline-none transition-all placeholder:text-neutral-700 text-white leading-relaxed resize-none" 
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">LOGO / ICON DEKORATIF</label>
                      <select 
                        value={serviceIconName}
                        onChange={(e) => setServiceIconName(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-3 py-2.5 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white border-none cursor-pointer"
                      >
                        <option value="FileText">📄 Surat Keterangan / Dokumen</option>
                        <option value="IdCard">🪪 Kependudukan / KTP & KK</option>
                        <option value="MapIcon">🗺 Pertanahan / Batas Wilayah</option>
                        <option value="Home">🏠 Hunian / Pindah Domisili</option>
                        <option value="HeartHandshake">🤝 Sosial / Bansos & Hibah</option>
                        <option value="Megaphone">📢 Aspirasi / Papan Pengumuman</option>
                        <option value="Award">🏆 Prestasi / Penghargaan Desa</option>
                        <option value="Calendar">📅 Agenda / Musyawarah Desa</option>
                        <option value="Shield">🛡 Keamanan & Hukum</option>
                        <option value="Heart">❤️ Kesehatan / Posyandu & PKK</option>
                        <option value="School">🏫 Pendidikan / PAUD & Sekolah</option>
                        <option value="Briefcase">💼 Ketenagakerjaan / Karir</option>
                        <option value="Users">👥 Kelembagaan / Karang Taruna</option>
                        <option value="Landmark">🏛 Balai Desa / Pemerintahan</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-3 pt-4">
                      <button
                        type="submit"
                        disabled={savingService}
                        className="flex-1 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Save className="w-4 h-4" /> 
                        {savingService ? "Menyimpan..." : editingServiceId ? "Simpan Perubahan" : "Simpan Layanan"}
                      </button>
                      
                      {editingServiceId && (
                        <button
                          type="button"
                          onClick={cancelEditService}
                          className="px-4 py-2.5 bg-neutral-950 border border-neutral-850 hover:bg-neutral-900 text-neutral-300 font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                        >
                          Batal
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* COLUMN 2-3: DAFTAR LAYANAN PUBLIC */}
                <div className="lg:col-span-2 bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-semibold text-lg text-white font-serif mb-1">Daftar Layanan Pemerintahan</h3>
                      <p className="text-neutral-500 text-xs">Semua layanan publik yang dapat diakses oleh warga dan pembaca portal.</p>
                    </div>
                    
                    <div className="relative w-full md:w-64">
                      <Search className="absolute left-3 top-3 text-neutral-600 w-4 h-4" />
                      <input 
                        type="text" 
                        placeholder="Cari layanan..."
                        value={serviceSearch}
                        onChange={(e) => setServiceSearch(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg pl-9 pr-4 py-2 text-xs focus:border-emerald-500/30 focus:outline-none transition-all placeholder:text-neutral-700 text-white" 
                      />
                    </div>
                  </div>

                  {(() => {
                    const filtered = (data.services || []).filter(s => 
                      s.title.toLowerCase().includes(serviceSearch.toLowerCase()) || 
                      s.description.toLowerCase().includes(serviceSearch.toLowerCase())
                    );

                    if (filtered.length === 0) {
                      return (
                        <div className="border border-dashed border-neutral-850 rounded-xl p-12 text-center text-neutral-500">
                          <Landmark className="w-10 h-10 mx-auto text-neutral-600 mb-2" />
                          <p className="text-sm font-medium">Tidak ada layanan kependudukan ditemukan</p>
                          <p className="text-[10px] text-neutral-600 mt-1">Gunakan formulir di samping untuk menambahkan layanan administratif baru.</p>
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filtered.map((s) => {
                          const renderIcon = () => {
                            switch (s.iconName) {
                              case 'FileText': return <FileText className="text-emerald-400 w-5 h-5" />;
                              case 'IdCard': return <IdCard className="text-emerald-400 w-5 h-5" />;
                              case 'MapIcon': return <MapIcon className="text-emerald-400 w-5 h-5" />;
                              case 'Home': return <Home className="text-emerald-400 w-5 h-5" />;
                              case 'HeartHandshake': return <HeartHandshake className="text-emerald-400 w-5 h-5" />;
                              case 'Megaphone': return <Megaphone className="text-emerald-400 w-5 h-5" />;
                              case 'Award': return <Award className="text-emerald-400 w-5 h-5" />;
                              case 'Calendar': return <Calendar className="text-emerald-400 w-5 h-5" />;
                              case 'Shield': return <Shield className="text-emerald-400 w-5 h-5" />;
                              case 'Heart': return <Heart className="text-emerald-400 w-5 h-5" />;
                              case 'School': return <School className="text-emerald-400 w-5 h-5" />;
                              case 'Briefcase': return <Briefcase className="text-emerald-400 w-5 h-5" />;
                              case 'Users': return <Users className="text-emerald-400 w-5 h-5" />;
                              case 'Landmark': return <Landmark className="text-emerald-400 w-5 h-5" />;
                              default: return <FileText className="text-emerald-400 w-5 h-5" />;
                            }
                          };

                          return (
                            <div key={s.id} className="border border-neutral-850 bg-[#0c0c0c]/40 rounded-xl p-5 hover:border-neutral-800 transition-all flex flex-col justify-between h-full">
                              <div>
                                <div className="flex items-center gap-3 mb-3">
                                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                    {renderIcon()}
                                  </div>
                                  <h4 className="font-semibold text-white text-sm font-serif">{s.title}</h4>
                                </div>
                                <p className="text-neutral-500 text-xs leading-relaxed line-clamp-3 mb-4">
                                  {s.description}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 border-t border-neutral-850/60 pt-3 mt-auto justify-end">
                                <button
                                  type="button"
                                  onClick={() => startEditService(s)}
                                  className="px-2.5 py-1.5 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 rounded font-semibold text-neutral-300 text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                                >
                                  <Edit3 className="w-3 h-3" /> Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteService(s.id)}
                                  className="p-1.5 bg-red-500/15 hover:bg-red-500/20 border border-red-500/10 text-red-400 hover:text-red-300 rounded transition-all cursor-pointer"
                                  title="Hapus Layanan"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>

              </div>
            </div>
          )}

          {/* TAB 8: KELOLA DATA PENDUDUK */}
          {activeTab === "residents" && (
            <div className="space-y-8 animate-fadeIn">
              {/* TOP STATS CARDS */}
              {(() => {
                const list = data.residents || [];
                const total = list.length;
                const males = list.filter(r => r.gender === "Laki-laki").length;
                const females = list.filter(r => r.gender === "Perempuan").length;
                const uniqueDusuns = Array.from(new Set(list.map(r => r.dusun).filter(Boolean)));
                
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-neutral-900/40 border border-neutral-800/70 p-5 rounded-xl flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                        <Users className="text-emerald-400 w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-widest block font-medium">TOTAL PENDUDUK</span>
                        <strong className="text-2xl text-white font-semibold font-mono">{total}</strong>
                        <span className="text-[10px] text-neutral-500 block">Orang Terdata</span>
                      </div>
                    </div>

                    <div className="bg-neutral-900/40 border border-neutral-800/70 p-5 rounded-xl flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                        <Users className="text-blue-400 w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-widest block font-medium">LAKI-LAKI</span>
                        <strong className="text-2xl text-white font-semibold font-mono">{males}</strong>
                        <span className="text-[10px] text-neutral-500 block">{total > 0 ? Math.round((males/total)*100) : 0}% dari total</span>
                      </div>
                    </div>

                    <div className="bg-neutral-900/40 border border-neutral-800/70 p-5 rounded-xl flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center shrink-0">
                        <Users className="text-pink-400 w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-widest block font-medium">PEREMPUAN</span>
                        <strong className="text-2xl text-white font-semibold font-mono">{females}</strong>
                        <span className="text-[10px] text-neutral-500 block">{total > 0 ? Math.round((females/total)*100) : 0}% dari total</span>
                      </div>
                    </div>

                    <div className="bg-neutral-900/40 border border-neutral-800/70 p-5 rounded-xl flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                        <Landmark className="text-amber-400 w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-widest block font-medium">SEBARAN WILAYAH</span>
                        <strong className="text-2xl text-white font-semibold font-mono">{uniqueDusuns.length || 3}</strong>
                        <span className="text-[10px] text-neutral-500 block">Dusun Utama</span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* LIST & CONTROL CONTAINER */}
              <div className="bg-neutral-900/40 border border-neutral-800/70 p-6 rounded-xl">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-lg text-white font-serif mb-1">Daftar Data Penduduk Terdaftar</h3>
                    <p className="text-neutral-500 text-xs">Administrasi rekap kependudukan, validasi NIK, dan klasifikasi wilayah.</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {/* Search bar */}
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-3 top-2.5 text-neutral-600 w-4 h-4" />
                      <input 
                        type="text" 
                        placeholder="Cari Nama / NIK..."
                        value={residentSearch}
                        onChange={(e) => setResidentSearch(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg pl-9 pr-4 py-2 text-xs focus:border-emerald-500/30 focus:outline-none transition-all placeholder:text-neutral-700 text-white" 
                      />
                    </div>

                    {/* Filter Gender */}
                    <select
                      value={residentGenderFilter}
                      onChange={(e) => setResidentGenderFilter(e.target.value)}
                      className="bg-neutral-950 border border-neutral-850 rounded-lg px-3 py-2 text-xs text-neutral-300 focus:outline-none focus:border-emerald-500/30 transition-all text-white"
                    >
                      <option value="semua">Semua Gender</option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>

                    {/* Filter Dusun */}
                    <select
                      value={residentDusunFilter}
                      onChange={(e) => setResidentDusunFilter(e.target.value)}
                      className="bg-neutral-950 border border-neutral-850 rounded-lg px-3 py-2 text-xs text-neutral-300 focus:outline-none focus:border-emerald-500/30 transition-all text-white"
                    >
                      <option value="semua">Semua Dusun</option>
                      <option value="Dusun Singabarong">Dusun Singabarong</option>
                      <option value="Dusun Bojong">Dusun Bojong</option>
                      <option value="Dusun Gaok">Dusun Gaok</option>
                      <option value="Dusun Ciawi">Dusun Ciawi</option>
                    </select>

                    <button 
                      onClick={() => {
                        resetResidentForm();
                        setResidentModalOpen(true);
                      }}
                      className="px-4 py-2 bg-emerald-500 text-black text-[10px] font-bold uppercase tracking-[0.15em] rounded-lg hover:bg-emerald-400 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> TAMBAH PENDUDUK
                    </button>
                  </div>
                </div>

                {/* TABLE LIST OF RESIDENTS */}
                <div className="overflow-x-auto border border-neutral-850 rounded-xl bg-[#080808]/40">
                  {(() => {
                    const list = data.residents || [];
                    const filtered = list.filter(r => {
                      const matchSearch = r.name.toLowerCase().includes(residentSearch.toLowerCase()) || 
                                          r.nik.includes(residentSearch);
                      const matchGender = residentGenderFilter === "semua" || r.gender === residentGenderFilter;
                      const matchDusun = residentDusunFilter === "semua" || r.dusun === residentDusunFilter;
                      return matchSearch && matchGender && matchDusun;
                    });

                    if (filtered.length === 0) {
                      return (
                        <div className="p-12 text-center text-neutral-500">
                          <IdCard className="w-12 h-12 mx-auto text-neutral-600 mb-2" />
                          <p className="text-sm font-medium">Tidak ada data penduduk ditemukan</p>
                          <p className="text-xs text-neutral-600 mt-1">Coba sesuaikan kata kunci pencarian atau bersihkan filter kependudukan.</p>
                        </div>
                      );
                    }

                    return (
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-neutral-850 bg-neutral-950/60 text-neutral-400 uppercase text-[9px] tracking-wider">
                            <th className="p-4 font-medium">NIK &amp; NAMA LENGKAP</th>
                            <th className="p-4 font-medium">TEMPAT, TGL LAHIR / JK</th>
                            <th className="p-4 font-medium">ALAMAT / WILAYAH</th>
                            <th className="p-4 font-medium">PENDIDIKAN &amp; PEKERJAAN</th>
                            <th className="p-4 font-medium">STATUS / AGAMA</th>
                            <th className="p-4 font-medium text-right">AKSI</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-850 text-neutral-300">
                          {filtered.map((r) => (
                            <tr key={r.id} className="hover:bg-neutral-900/10 transition-colors">
                              <td className="p-4">
                                <div className="font-mono text-neutral-400 text-[11px] font-semibold">{r.nik}</div>
                                <div className="text-sm font-semibold text-white mt-0.5">{r.name}</div>
                              </td>
                              <td className="p-4 space-y-1">
                                <div className="text-neutral-300">{r.birthPlace}, {r.birthDate}</div>
                                <span className={`inline-block text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                                  r.gender === "Laki-laki" 
                                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" 
                                    : "bg-pink-500/10 text-pink-400 border border-pink-500/20"
                                }`}>
                                  {r.gender}
                                </span>
                              </td>
                              <td className="p-4 space-y-0.5">
                                <div className="text-neutral-300">{r.address}</div>
                                <div className="text-[10px] text-neutral-500">RT {r.rt || "01"} / RW {r.rw || "01"} - {r.dusun}</div>
                              </td>
                              <td className="p-4 space-y-1">
                                <div className="text-neutral-300 font-medium">{r.education}</div>
                                <div className="text-[10px] text-neutral-500 font-mono">{r.occupation || "Tidak Bekerja"}</div>
                              </td>
                              <td className="p-4 space-y-1">
                                <div className="text-neutral-300">{r.maritalStatus}</div>
                                <span className="inline-block bg-neutral-800/60 text-neutral-400 text-[9px] font-bold px-1.5 py-0.5 rounded">
                                  {r.religion || "Islam"}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => setDetailResident(r)}
                                    className="p-1.5 border border-neutral-800 hover:bg-blue-500/10 hover:border-blue-500/25 text-blue-400 rounded-lg transition-colors cursor-pointer"
                                    title="Detail Profil Penduduk"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => startEditResident(r)}
                                    className="p-1.5 border border-neutral-800 hover:bg-emerald-500/10 hover:border-emerald-500/25 text-emerald-400 rounded-lg transition-colors cursor-pointer"
                                    title="Edit Data Penduduk"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteResident(r.id)}
                                    className="p-1.5 border border-neutral-800 hover:bg-red-500/10 hover:border-red-500/25 text-red-400 rounded-lg transition-colors cursor-pointer"
                                    title="Hapus Data"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* STAFF ADD & EDIT MODAL (Perangkat & Dusun) */}
      {showStaffForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <div className="relative w-full max-w-md bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-6 md:p-8">
            <button 
              onClick={() => setShowStaffForm(false)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-semibold mb-6">
              {editingStaffId ? "Edit Anggota Perangkat" : `Tambah Baru — ${isDusunGroup ? "Kepala Dusun" : "Staf Inti"}`}
            </h3>

            <form onSubmit={handleSaveStaff} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">NAMA LENGKAP</label>
                <input 
                  type="text" 
                  required
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">JABATAN / ROLE</label>
                <input 
                  type="text" 
                  required
                  disabled={isDusunGroup && !editingStaffId} // If new Dusun, preset works well
                  value={staffRole}
                  onChange={(e) => setStaffRole(e.target.value)}
                  placeholder={isDusunGroup ? "Kepala Dusun Singabarong" : "Sekretaris Desa"}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all disabled:text-neutral-500" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">PAS FOTO ANGGOTA</label>
                <div className="flex items-center gap-4">
                  {staffPhoto && (
                    <img 
                      src={staffPhoto} 
                      alt="Staf baru" 
                      className="w-12 h-12 rounded-full object-cover border border-neutral-800 shrink-0" 
                      style={{ objectPosition: staffPhotoPosition || "center" }}
                    />
                  )}
                  <label className="flex-1 w-full border border-dashed border-neutral-800 hover:border-emerald-500/40 rounded-lg p-3 text-center cursor-pointer hover:bg-white/[0.01]">
                    <span className="text-xs text-neutral-400">Pilih berkas pas foto</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        if (e.target.files?.[0]) handlePhotoUpload(e.target.files[0], setStaffPhoto);
                      }} 
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">POSISI / RATAKAN FOTO (RE-CENTER)</label>
                <select 
                  value={staffPhotoPosition} 
                  onChange={(e) => setStaffPhotoPosition(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none text-white transition-all"
                >
                  <option value="center">Tengah (Default)</option>
                  <option value="top">Atas (Fokus Atas - Full)</option>
                  <option value="center 10%">Atas - Penyesuaian 10% (Tinggi)</option>
                  <option value="center 15%">Atas - Penyesuaian 15%</option>
                  <option value="center 20%">Atas - Penyesuaian 20% (Sedang)</option>
                  <option value="center 25%">Atas - Penyesuaian 25%</option>
                  <option value="center 30%">Atas - Penyesuaian 30%</option>
                  <option value="center 35%">Atas - Penyesuaian 35%</option>
                  <option value="center 40%">Atas - Penyesuaian 40% (Sedikit)</option>
                  <option value="center 45%">Atas - Penyesuaian 45% (Dekat Tengah)</option>
                  <option value="bottom">Bawah (Fokus Bawah - Full)</option>
                  <option value="center 60%">Bawah - Penyesuaian 60%</option>
                  <option value="center 70%">Bawah - Penyesuaian 70%</option>
                  <option value="left">Sisi Kiri</option>
                  <option value="right">Sisi Kanan</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="w-full px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all"
              >
                Simpan Record Perangkat
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SURAT ADD / EDIT MODAL */}
      {suratModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSuratModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-emerald-400"><Mail className="w-5 h-5" /></span>
              {editingSuratId ? "Edit Arsip Surat" : "Tambah Dokumen Surat"}
            </h3>

            <form onSubmit={handleSaveSurat} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">JENIS ARSIP SURAT</label>
                  <select 
                    value={suratJenis}
                    onChange={(e) => setSuratJenis(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all"
                  >
                    <option value="masuk">Surat Masuk</option>
                    <option value="keluar">Surat Keluar</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">TANGGAL AGENDA / SURAT</label>
                  <input 
                    type="date" 
                    required
                    value={suratTanggal}
                    onChange={(e) => setSuratTanggal(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">HUBUNGKAN DENGAN DATA PENDUDUK (OPSIONAL)</label>
                <div className="flex gap-2">
                  <select
                    value={suratResidentId}
                    onChange={(e) => {
                      const resId = e.target.value;
                      setSuratResidentId(resId);
                      setSelectedTemplateId("");
                      if (resId) {
                        const resident = (data.residents || []).find(r => r.id === resId);
                        if (resident && !suratPengirim) {
                          setSuratPengirim(resident.name);
                        }
                      }
                    }}
                    className="flex-1 bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white"
                  >
                    <option value="">-- Tidak Dihubungkan --</option>
                    {(data.residents || []).map((resident) => (
                      <option key={resident.id} value={resident.id}>
                        {resident.name} ({resident.nik}) - {resident.dusun}
                      </option>
                    ))}
                  </select>
                  {suratResidentId && (
                    <button
                      type="button"
                      onClick={() => {
                        const resident = (data.residents || []).find(r => r.id === suratResidentId);
                        if (resident) {
                          setSuratPengirim(resident.name);
                        }
                      }}
                      className="px-3 bg-neutral-900 border border-neutral-850 rounded-lg text-xs hover:bg-neutral-800 text-neutral-300"
                      title="Gunakan Nama Penduduk"
                    >
                      Gunakan Nama
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-neutral-600 mt-1">
                  Surat akan terarsip dan langsung terhubung dengan data kependudukan warga yang bersangkutan.
                </p>
              </div>

              {suratResidentId && (
                <div className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-[10px] tracking-[0.15em] uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Auto-Mailing / Pembuat Surat Otomatis</span>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-[0.15em] text-neutral-400 mb-1.5 block">PILIH TEMPLATE SURAT RESMI</label>
                    <select
                      value={selectedTemplateId}
                      onChange={(e) => {
                        const templateId = e.target.value;
                        setSelectedTemplateId(templateId);
                        if (!templateId) return;
                        const resident = (data.residents || []).find(r => r.id === suratResidentId);
                        if (!resident) return;
                        const tpl = LETTER_TEMPLATES.find(t => t.id === templateId);
                        if (!tpl) return;

                        // Auto generate number if empty or placeholder
                        let genNo = suratNomor;
                        if (!suratNomor || suratNomor.trim() === "" || suratNomor.includes("___")) {
                          const codeStr = templateId.toUpperCase();
                          const randomNo = Math.floor(Math.random() * 800) + 100;
                          genNo = `140/${randomNo}/${codeStr}/BGK/${new Date().getFullYear()}`;
                          setSuratNomor(genNo);
                        }

                        setSuratPerihal(tpl.perihal);
                        if (!suratPengirim) {
                          setSuratPengirim(resident.name);
                        }
                        
                        const formattedDate = new Date().toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        });

                        const text = tpl.generate(resident, genNo, formattedDate);
                        setSuratKeterangan(text);
                      }}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-3 py-2.5 text-xs focus:border-emerald-500/30 focus:outline-none transition-all text-white cursor-pointer"
                    >
                      <option value="">-- Pilih Template untuk Mengisi Otomatis --</option>
                      {LETTER_TEMPLATES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                    <p className="text-[9px] text-neutral-500 mt-1">
                      Memilih template akan otomatis mengisi Nomor Surat, Perihal, dan memformat isi dokumen Surat Kependudukan secara instan berdasarkan data kependudukan warga.
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">NOMOR SURAT RESMI</label>
                <input 
                  type="text" 
                  required
                  value={suratNomor}
                  onChange={(e) => setSuratNomor(e.target.value)}
                  placeholder="001/SM/BGK/2026"
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">PERIHAL SURAT</label>
                <input 
                  type="text" 
                  required
                  value={suratPerihal}
                  onChange={(e) => setSuratPerihal(e.target.value)}
                  placeholder="Perihal undangan rapat atau bansos..."
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">INSTANSI PENGIRIM / TUJUAN</label>
                <input 
                  type="text" 
                  required
                  value={suratPengirim}
                  onChange={(e) => setSuratPengirim(e.target.value)}
                  placeholder="Kecamatan Jamanis / Dinas Sosial"
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">ISI SURAT RESMI / CATATAN RINGKASAN</label>
                <textarea 
                  rows={suratKeterangan && suratKeterangan.length > 150 ? 12 : 4}
                  value={suratKeterangan}
                  onChange={(e) => setSuratKeterangan(e.target.value)}
                  placeholder="Ketik isi surat resmi di sini, atau pilih template otomatis di atas setelah menghubungkan dengan data kependudukan warga..."
                  className={`w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all ${
                    suratKeterangan && suratKeterangan.length > 150 ? "font-mono text-[11px] leading-relaxed whitespace-pre" : ""
                  }`} 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">LAMPIRKAN FILE BERKAS SURAT / PDF (PERSISTENT CLOUD UPLOAD)</label>
                <label className="w-full border-2 border-dashed border-neutral-850 hover:border-emerald-500/40 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.01]">
                  <Paperclip className="w-6 h-6 text-neutral-500 mb-1" />
                  <span className="text-xs text-neutral-400">Pilih dokumen fisik scan / foto lampiran</span>
                  <span className="text-[9px] text-neutral-600 block">Mendukung PDF, Word, Excel, JPG</span>
                  <input 
                    type="file" 
                    multiple
                    className="hidden" 
                    onChange={(e) => handleMultipleFilesUpload(e, true)} 
                  />
                </label>

                {suratAttachments.length > 0 && (
                  <div className="mt-3 space-y-1">
                    {suratAttachments.map((f, i) => (
                      <div key={i} className="bg-neutral-950 border border-neutral-850 rounded-lg p-2.5 flex items-center justify-between text-xs">
                        <span className="font-mono truncate text-neutral-300 max-w-[200px]">{f.name}</span>
                        <button 
                          type="button" 
                          onClick={() => setSuratAttachments(prev => prev.filter((_, idx) => idx !== i))}
                          className="text-red-400 hover:text-red-350"
                        >
                          Hapus
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                disabled={uploadingFiles}
                className="w-full px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all"
              >
                {uploadingFiles ? "Menjajaki Upload Berkas..." : "Simpan Record Surat"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ARSIP ADD / EDIT MODAL */}
      {arsipModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setArsipModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-emerald-400"><Archive className="w-5 h-5" /></span>
              {editingArsipId ? "Edit Berkas Negara" : "Tambah Dokumen Arsip Resmi"}
            </h3>

            <form onSubmit={handleSaveArsip} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">KATEGORI ARSIP</label>
                  <select 
                    value={arsipKategori}
                    onChange={(e) => setArsipKategori(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all"
                  >
                    <option value="sk">Surat Keputusan (SK)</option>
                    <option value="peraturan">Peraturan Desa</option>
                    <option value="laporan">Laporan Pertanggungjawaban</option>
                    <option value="undangan">Undangan Resmi</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">TANGGAL DOKUMEN</label>
                  <input 
                    type="date" 
                    required
                    value={arsipTanggal}
                    onChange={(e) => setArsipTanggal(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">NOMOR KEPUTUSAN / DOKUMEN</label>
                <input 
                  type="text" 
                  required
                  value={arsipNomor}
                  onChange={(e) => setArsipNomor(e.target.value)}
                  placeholder="SK-05/BGK/2026 atau No.01 / PERDES / 2026"
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">JUDUL DOKUMEN RESMI</label>
                <input 
                  type="text" 
                  required
                  value={arsipJudul}
                  onChange={(e) => setArsipJudul(e.target.value)}
                  placeholder="SK Penetapan Struktur Perangkat Desa Bojonggaok"
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">DESKRIPSI BERKAS</label>
                <textarea 
                  rows={3}
                  value={arsipDeskripsi}
                  onChange={(e) => setArsipDeskripsi(e.target.value)}
                  placeholder="Uraikan intisari atau isi ringkasan dari dokumen arsip negara/desa ini..."
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all resize-none" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">LAMPIRAN SCAN / DOKUMEN PDF (PRO STORAGE)</label>
                <label className="w-full border-2 border-dashed border-neutral-850 hover:border-emerald-500/40 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.01]">
                  <Paperclip className="w-6 h-6 text-neutral-500 mb-1" />
                  <span className="text-xs text-neutral-400">Pilih scan berkas pdf/docx</span>
                  <input 
                    type="file" 
                    multiple
                    className="hidden" 
                    onChange={(e) => handleMultipleFilesUpload(e, false)} 
                  />
                </label>

                {arsipAttachments.length > 0 && (
                  <div className="mt-3 space-y-1">
                    {arsipAttachments.map((f, i) => (
                      <div key={i} className="bg-neutral-950 border border-neutral-850 rounded-lg p-2.5 flex items-center justify-between text-xs font-mono">
                        <span className="truncate text-neutral-300 max-w-[200px]">{f.name}</span>
                        <button 
                          type="button" 
                          onClick={() => setArsipAttachments(prev => prev.filter((_, idx) => idx !== i))}
                          className="text-red-400 hover:text-red-350"
                        >
                          Hapus
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                disabled={uploadingFiles}
                className="w-full px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all"
              >
                {uploadingFiles ? "Menggugah lampiran berkas..." : "Simpan Arsip Negara"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DETAIL VIEW MODAL FOR LETTERS */}
      {detailSurat && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-6 md:p-8">
            <button 
              onClick={() => setDetailSurat(null)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-semibold mb-6 text-emerald-400 flex items-center gap-2">
              <Mail className="w-5 h-5" /> Detail Arsip Surat Menyurat
            </h3>

            <div className="space-y-4">
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">NOMOR SURAT</span>
                <span className="text-sm font-mono text-white text-emerald-300">{detailSurat.nomor}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">TANGGAL AGENDA</span>
                  <span className="text-sm font-mono text-neutral-300">{detailSurat.tanggal}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">STATUS SURAT</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">{detailSurat.jenis}</span>
                </div>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">PERIHAL</span>
                <span className="text-sm text-white font-semibold leading-relaxed">{detailSurat.perihal}</span>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">PENGIRIM / TUJUAN</span>
                <span className="text-sm text-neutral-300 leading-relaxed">{detailSurat.pengirim}</span>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">CATATAN KHUSUS</span>
                <p className="text-sm text-neutral-400 leading-relaxed bg-neutral-950 border border-neutral-850 p-3 rounded-lg">
                  {detailSurat.keterangan || "Tidak ada catatan tambahan."}
                </p>
              </div>

              {detailSurat.residentId && (() => {
                const resident = (data.residents || []).find(r => r.id === detailSurat.residentId);
                if (!resident) return null;
                return (
                  <div className="bg-emerald-500/5 border border-emerald-500/10 p-3.5 rounded-xl space-y-2">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-emerald-400 font-bold block">PENDUDUK YANG TERHUBUNG</span>
                    <div className="flex justify-between items-start">
                      <div>
                        <strong className="text-white text-sm font-medium block">{resident.name}</strong>
                        <span className="text-xs text-neutral-400 font-mono block">NIK: {resident.nik}</span>
                        <span className="text-[10px] text-neutral-500 block">Dusun: {resident.dusun} | RT {resident.rt || "01"} / RW {resident.rw || "01"}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setDetailResident(resident);
                        }}
                        className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-all"
                      >
                        Lihat Profil
                      </button>
                    </div>
                  </div>
                );
              })()}

              {detailSurat.files && detailSurat.files.length > 0 && (
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">DOKUMEN FISIK SCAN (TERUNGGAH)</span>
                  <div className="space-y-2">
                    {detailSurat.files.map((file, idx) => (
                      <a 
                        key={idx} 
                        href={file.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-between p-3 rounded-lg border border-neutral-850 bg-neutral-950 text-xs hover:border-emerald-500/20 text-neutral-300 transition-all font-mono"
                      >
                        <span className="truncate max-w-[200px]">{file.name}</span>
                        <span className="text-emerald-400">Unduh &times;</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons Footer */}
              <div className="border-t border-neutral-850 pt-4 mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDetailSurat(null)}
                  className="flex-1 px-4 py-2.5 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 rounded-lg text-neutral-300 text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = detailSurat;
                    setDetailSurat(null);
                    handleOpenSuratModal(target);
                  }}
                  className="flex-1 px-4 py-2.5 bg-neutral-800 border border-neutral-700 hover:bg-neutral-700 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  <Edit3 className="w-4 h-4" /> Edit Surat
                </button>
                {detailSurat.keterangan && detailSurat.keterangan.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setPrintSurat(detailSurat);
                      setDetailSurat(null);
                    }}
                    className="flex-1 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10"
                  >
                    <FileText className="w-4 h-4" /> Cetak Surat Resmi
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DETAIL VIEW MODAL FOR ARCHIVES */}
      {detailArsip && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-6 md:p-8">
            <button 
              onClick={() => setDetailArsip(null)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-semibold mb-6 text-emerald-400 flex items-center gap-2">
              <Archive className="w-5 h-5" /> Detail Transparansi Dokumen
            </h3>

            <div className="space-y-4">
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">NOMOR KEPUTUSAN</span>
                <span className="text-sm font-mono text-white text-emerald-300">{detailArsip.nomor}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">TANGGAL RESMI</span>
                  <span className="text-sm font-mono text-neutral-300">{detailArsip.tanggal}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">KATEGORI DOKUMEN</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">{detailArsip.kategori}</span>
                </div>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">JUDUL RESMI</span>
                <span className="text-sm text-white font-semibold leading-relaxed">{detailArsip.judul}</span>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">INTISARI / DESKRIPSI</span>
                <p className="text-sm text-neutral-400 leading-relaxed bg-neutral-950 border border-neutral-850 p-3 rounded-lg whitespace-pre-line">
                  {detailArsip.deskripsi || "Tidak ada rincian penjelasan."}
                </p>
              </div>

              {detailArsip.files && detailArsip.files.length > 0 && (
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">SCAN SALINAN FISIK</span>
                  <div className="space-y-2">
                    {detailArsip.files.map((file, idx) => (
                      <a 
                        key={idx} 
                        href={file.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-between p-3 rounded-lg border border-neutral-850 bg-neutral-950 text-xs hover:border-emerald-500/20 text-neutral-300 transition-all font-mono"
                      >
                        <span className="truncate max-w-[200px]">{file.name}</span>
                        <span className="text-emerald-400">Unduh &times;</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* COMPLAINT DETAIL MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSelectedComplaint(null)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              {selectedComplaint.status === "pending" && (
                <span className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  Menunggu Tindakan
                </span>
              )}
              {selectedComplaint.status === "processed" && (
                <span className="bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  Sedang Diproses
                </span>
              )}
              {selectedComplaint.status === "resolved" && (
                <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  Selesai / Teratasi
                </span>
              )}
              <span className="text-neutral-500 font-mono text-[11px]">{selectedComplaint.date}</span>
            </div>

            <h3 className="font-serif text-xl font-semibold mb-6 text-white border-b border-neutral-850 pb-4">
              Detail Laporan Pengaduan Warga
            </h3>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#070707] border border-neutral-850/60 p-4 rounded-xl">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500 block mb-0.5">Nama Pengirim</span>
                  <strong className="text-neutral-200 text-sm font-medium">{selectedComplaint.name}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500 block mb-0.5">Nomor Telepon</span>
                  <a href={`https://wa.me/${selectedComplaint.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-emerald-400 text-sm hover:underline font-mono font-semibold flex items-center gap-1">
                    {selectedComplaint.phone} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                {selectedComplaint.email && (
                  <div className="md:col-span-2 border-t border-neutral-850/40 pt-2.5">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-500 block mb-0.5">Alamat Email</span>
                    <span className="text-neutral-300 text-sm font-mono">{selectedComplaint.email}</span>
                  </div>
                )}
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 block mb-1">Perihal / Kebijakan</span>
                <h4 className="font-serif text-lg text-white font-medium">{selectedComplaint.subject}</h4>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 block mb-1.5">Detail Isi Laporan</span>
                <div className="bg-[#070707] border border-neutral-850/60 rounded-xl p-5 text-neutral-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {selectedComplaint.content}
                </div>
              </div>

              {selectedComplaint.files && selectedComplaint.files.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500 block mb-2.5">File & Foto Lampiran ({selectedComplaint.files.length})</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedComplaint.files.map((file, idx) => {
                      const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(file.url);
                      return (
                        <div key={idx} className="border border-neutral-850 p-2.5 rounded-lg bg-[#070707] flex flex-col gap-2.5">
                          {isImage ? (
                            <div className="aspect-video w-full rounded overflow-hidden border border-neutral-850/50 bg-[#000]">
                              <img 
                                src={file.url} 
                                alt={file.name} 
                                className="w-full h-full object-cover" 
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          ) : (
                            <div className="aspect-video w-full rounded border border-neutral-850/50 bg-[#000] flex items-center justify-center">
                              <FileText className="w-10 h-10 text-neutral-600" />
                            </div>
                          )}
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs text-neutral-300 truncate font-medium flex-1" title={file.name}>{file.name}</span>
                            <a 
                              href={file.url} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-500 hover:bg-emerald-400 text-black rounded transition-colors"
                            >
                              Unduh
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="border-t border-neutral-850 pt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-neutral-500">Ubah Status Aduan:</span>
                  {(['pending', 'processed', 'resolved'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => handleUpdateComplaintStatus(selectedComplaint.id, status)}
                      className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider border transition-all ${
                        selectedComplaint.status === status
                          ? status === 'pending' ? 'bg-amber-500/10 border-amber-500/25 text-amber-500/80 mb-0'
                            : status === 'processed' ? 'bg-blue-500/10 border-blue-500/25 text-blue-400'
                            : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                          : 'bg-transparent border-neutral-800 text-neutral-500 hover:text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      {status === 'pending' ? 'Menunggu' : status === 'processed' ? 'Diproses' : 'Selesai'}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleDeleteComplaint(selectedComplaint.id);
                    }}
                    className="px-4 py-2 hover:bg-red-500/10 text-red-400 rounded-lg text-xs font-semibold border border-transparent hover:border-red-500/25 transition-colors"
                  >
                    Hapus Laporan
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedComplaint(null)}
                    className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-850 rounded-lg text-xs font-semibold text-neutral-200 transition-colors"
                  >
                    Tutup
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* RESIDENT ADD / EDIT MODAL */}
      {residentModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto animate-fadeIn">
            <button 
              onClick={() => {
                setResidentModalOpen(false);
                resetResidentForm();
              }}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-emerald-400"><IdCard className="w-5 h-5" /></span>
              {editingResidentId ? "Edit Informasi Penduduk" : "Registrasi Penduduk Baru"}
            </h3>

            <form onSubmit={handleSaveResident} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">NOMOR INDUK KEPENDUDUKAN (NIK)</label>
                  <input 
                    type="text" 
                    required
                    maxLength={16}
                    placeholder="3205xxxxxxxxxxxx"
                    value={residentNik}
                    onChange={(e) => setResidentNik(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all font-mono text-white" 
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">NAMA LENGKAP</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Sesuai KTP / KK"
                    value={residentName}
                    onChange={(e) => setResidentName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">JENIS KELAMIN</label>
                  <select 
                    value={residentGender}
                    onChange={(e) => setResidentGender(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">AGAMA</label>
                  <select 
                    value={residentReligion}
                    onChange={(e) => setResidentReligion(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white"
                  >
                    <option value="Islam">Islam</option>
                    <option value="Kristen">Kristen</option>
                    <option value="Katolik">Katolik</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Buddha">Buddha</option>
                    <option value="Khonghucu">Khonghucu</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">TEMPAT LAHIR</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Kota / Kabupaten"
                    value={residentBirthPlace}
                    onChange={(e) => setResidentBirthPlace(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white" 
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">TANGGAL LAHIR</label>
                  <input 
                    type="date" 
                    required
                    value={residentBirthDate}
                    onChange={(e) => setResidentBirthDate(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">PENDIDIKAN TERAKHIR</label>
                  <select 
                    value={residentEducation}
                    onChange={(e) => setResidentEducation(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white"
                  >
                    <option value="Tidak / Belum Sekolah">Tidak / Belum Sekolah</option>
                    <option value="SD / Sederajat">SD / Sederajat</option>
                    <option value="SLTP / Sederajat">SLTP / Sederajat</option>
                    <option value="SLTA / Sederajat">SLTA / Sederajat</option>
                    <option value="D1 / D2 / D3">D1 / D2 / D3</option>
                    <option value="D4 / S1">D4 / S1</option>
                    <option value="S2 / S3">S2 / S3</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">PEKERJAAN</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Wiraswasta / PNS / IRT"
                    value={residentOccupation}
                    onChange={(e) => setResidentOccupation(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">STATUS PERKAWINAN</label>
                  <select 
                    value={residentMaritalStatus}
                    onChange={(e) => setResidentMaritalStatus(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white"
                  >
                    <option value="Belum Kawin">Belum Kawin</option>
                    <option value="Kawin">Kawin</option>
                    <option value="Cerai Hidup">Cerai Hidup</option>
                    <option value="Cerai Mati">Cerai Mati</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">DUSUN</label>
                  <select 
                    value={residentDusun}
                    onChange={(e) => setResidentDusun(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white"
                  >
                    <option value="Dusun Singabarong">Dusun Singabarong</option>
                    <option value="Dusun Bojong">Dusun Bojong</option>
                    <option value="Dusun Gaok">Dusun Gaok</option>
                    <option value="Dusun Ciawi">Dusun Ciawi</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 block">ALAMAT LENGKAP / KAMPUNG</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Kp Singabarong"
                    value={residentAddress}
                    onChange={(e) => setResidentAddress(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-4 py-3 text-sm focus:border-emerald-500/30 focus:outline-none transition-all text-white" 
                  />
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-2 block">RT</label>
                      <input 
                        type="text" 
                        required
                        maxLength={2}
                        value={residentRt}
                        onChange={(e) => setResidentRt(e.target.value.replace(/[^0-9]/g, ''))}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-3 py-3 text-sm text-center focus:border-emerald-500/30 focus:outline-none transition-all text-white" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.1em] text-neutral-500 mb-2 block">RW</label>
                      <input 
                        type="text" 
                        required
                        maxLength={2}
                        value={residentRw}
                        onChange={(e) => setResidentRw(e.target.value.replace(/[^0-9]/g, ''))}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-lg px-3 py-3 text-sm text-center focus:border-emerald-500/30 focus:outline-none transition-all text-white" 
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={savingResident}
                className="w-full px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase tracking-[0.15em] rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4 text-black" />
                <span className="text-black font-bold uppercase tracking-wider">{savingResident ? "Menyimpan Data..." : "Simpan Data Penduduk"}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* RESIDENT DETAIL MODAL */}
      {detailResident && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#0d0d0d] border border-neutral-850 rounded-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto animate-fadeIn">
            <button 
              onClick={() => setDetailResident(null)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-semibold mb-6 text-emerald-400 flex items-center gap-2">
              <IdCard className="w-5 h-5" /> Profil Lengkap Penduduk
            </h3>

            <div className="space-y-5">
              <div className="border border-neutral-850 p-4 rounded-xl bg-neutral-950/50">
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">NOMOR INDUK KEPENDUDUKAN (NIK)</span>
                <span className="text-base font-mono text-white text-emerald-300 font-semibold">{detailResident.nik}</span>
                
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block mt-3">NAMA LENGKAP</span>
                <span className="text-lg text-white font-serif font-semibold">{detailResident.name}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">JENIS KELAMIN</span>
                  <span className="text-sm text-neutral-200">{detailResident.gender}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">AGAMA</span>
                  <span className="text-sm text-neutral-200">{detailResident.religion || "Islam"}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">TEMPAT, TANGGAL LAHIR</span>
                  <span className="text-sm text-neutral-200">{detailResident.birthPlace}, {detailResident.birthDate}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">STATUS PERKAWINAN</span>
                  <span className="text-sm text-neutral-200">{detailResident.maritalStatus}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">PENDIDIKAN TERAKHIR</span>
                  <span className="text-sm text-neutral-200">{detailResident.education}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">PEKERJAAN</span>
                  <span className="text-sm text-neutral-200">{detailResident.occupation || "Tidak Bekerja"}</span>
                </div>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">ALAMAT LENGKAP</span>
                <span className="text-sm text-neutral-200 block">{detailResident.address}</span>
                <span className="text-[11px] text-neutral-500 block mt-1">RT {detailResident.rt || "01"} / RW {detailResident.rw || "01"} - {detailResident.dusun}</span>
              </div>

              {/* Connected Letters Section */}
              <div className="border-t border-neutral-850 pt-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-bold block mb-3">RIWAYAT SURAT MENYURAT ({(data.surat || []).filter(s => s.residentId === detailResident.id).length})</span>
                {(() => {
                  const letters = (data.surat || []).filter(s => s.residentId === detailResident.id);
                  if (letters.length === 0) {
                    return (
                      <p className="text-xs text-neutral-600 italic">Belum ada riwayat surat menyurat untuk warga ini.</p>
                    );
                  }
                  return (
                    <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                      {letters.map((s) => (
                        <div 
                          key={s.id} 
                          onClick={() => {
                            setDetailResident(null);
                            setDetailSurat(s);
                          }}
                          className="p-3 bg-neutral-950 border border-neutral-850 rounded-lg hover:border-emerald-500/20 transition-all cursor-pointer flex justify-between items-center text-left"
                        >
                          <div className="min-w-0 flex-1 pr-2">
                            <span className="text-[10px] font-mono text-neutral-500 block">{s.tanggal} | {s.nomor}</span>
                            <span className="text-xs font-semibold text-white truncate block">{s.perihal}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[8px] uppercase font-bold tracking-wider shrink-0 ${
                            s.jenis === "masuk" 
                              ? "bg-blue-500/15 text-blue-400 border border-blue-500/10" 
                              : "bg-purple-500/15 text-purple-400 border border-purple-500/10"
                          }`}>
                            {s.jenis === "masuk" ? "Masuk" : "Keluar"}
                          </span>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>

            <div className="border-t border-neutral-850 mt-6 pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setDetailResident(null)}
                className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-850 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRINT SURAT RESMI PREVIEW MODAL */}
      {printSurat && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[200] flex flex-col items-center justify-start p-4 md:p-8 overflow-y-auto">
          {/* Action Header - Hidden when printing */}
          <div className="w-full max-w-3xl flex justify-between items-center mb-6 bg-neutral-900 border border-neutral-850 p-4 rounded-xl print:hidden">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <div>
                <h4 className="text-white text-sm font-semibold">Tinjauan Cetak Surat Kependudukan</h4>
                <p className="text-[10px] text-neutral-400">Siap cetak menggunakan printer fisik atau simpan sebagai PDF.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPrintSurat(null)}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
              >
                Kembali
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/10"
              >
                <Printer className="w-4 h-4" /> CETAK / PDF
              </button>
            </div>
          </div>

          {/* Printable Sheet (A4 ratio mock) */}
          <div className="w-full max-w-2xl bg-white text-black p-10 md:p-14 shadow-2xl rounded-sm print:shadow-none print:p-0 min-h-[297mm] font-serif printable-document flex flex-col justify-between">
            <div>
              {/* Kop Surat Header */}
              <div className="text-center border-b-[3px] border-double border-black pb-4 mb-6">
                <h2 className="text-base md:text-lg font-bold uppercase tracking-wider leading-tight text-black">Pemerintah Kabupaten Tasikmalaya</h2>
                <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider leading-tight text-black">Kecamatan Jamanis</h2>
                <h1 className="text-xl md:text-2xl font-bold uppercase tracking-widest leading-tight text-black">Kantor Kepala Desa Bojonggaok</h1>
                <p className="text-[10px] md:text-xs font-sans italic mt-1 text-gray-600">
                  Alamat: Jl. Sentral Bojonggaok No. 1, Jamanis, Tasikmalaya, Jawa Barat 46175
                </p>
              </div>

              {/* Document Body */}
              <div className="text-sm leading-relaxed text-justify whitespace-pre-wrap text-black font-serif">
                {printSurat.keterangan ? (
                  printSurat.keterangan.includes("--------------------------------------------------")
                    ? printSurat.keterangan.split("--------------------------------------------------")[1]?.trim() || printSurat.keterangan
                    : printSurat.keterangan
                ) : (
                  "Isi surat kosong."
                )}
              </div>
            </div>

            {/* Signature Area */}
            {!printSurat.keterangan?.includes("Kepala Desa Bojonggaok") && (
              <div className="mt-12 flex justify-end text-sm">
                <div className="text-center w-64 text-black">
                  <p>Bojonggaok, {printSurat.tanggal}</p>
                  <p className="font-bold uppercase mt-1">Kepala Desa Bojonggaok</p>
                  <div className="h-20"></div>
                  <p className="font-bold underline uppercase">{data.kades.name}</p>
                  <p className="text-xs text-gray-600">NIP. 19740512 200801 1 002</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL */}
      {confirmDialog && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[250] flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#0d0d0d] border border-neutral-800 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-white">Konfirmasi Tindakan</h4>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{confirmDialog.message}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = confirmDialog.onConfirm;
                  setConfirmDialog(null);
                  action();
                }}
                className="px-4 py-2 bg-red-500 hover:bg-red-400 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
