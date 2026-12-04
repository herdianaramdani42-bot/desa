import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import AdminDashboard from "./components/AdminDashboard";
import { VillageData } from "./types";

export default function App() {
  const [data, setData] = useState<VillageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<"visitor" | "admin">("visitor");

  const fetchVillageData = async () => {
    try {
      const response = await fetch("/api/village-data");
      if (response.ok) {
        const result = await response.json();
        
        // Auto-restore backup if the server got reset hulu-ke-hilir
        const localBackupStr = localStorage.getItem("bojonggaok_data_backup");
        if (!result.isCustomized && localBackupStr) {
          try {
            const backup = JSON.parse(localBackupStr);
            if (backup && backup.isCustomized) {
              console.log("[BACKUP] Server harian ter-reset. Memulihkan database dari browser Anda...");
              const restoreRes = await fetch("/api/restore-backup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(backup)
              });
              if (restoreRes.ok) {
                setData(backup);
                setLoading(false);
                return;
              }
            }
          } catch (e) {
            console.error("Gagal membaca cadangan lokal:", e);
          }
        }

        // Jika data dari server sudah di-kustomisasi, simpan ke cadangan lokal browser
        if (result.isCustomized) {
          localStorage.setItem("bojonggaok_data_backup", JSON.stringify(result));
        }

        setData(result);
      } else {
        console.error("Failed to fetch village data server endpoint");
      }
    } catch (error) {
      console.error("Error fetching village data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Determine initially active credentials
    const isAuth = sessionStorage.getItem("bojonggaok_auth") === "true";
    if (isAuth) {
      setUserRole("admin");
    }
    fetchVillageData();
  }, []);

  const handleLoginSuccess = () => {
    setUserRole("admin");
  };

  const handleLogout = () => {
    sessionStorage.removeItem("bojonggaok_auth");
    setUserRole("visitor");
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center z-50">
        <div className="w-10 h-10 border-2 border-dashed border-emerald-500 rounded-full animate-spin mb-4" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">Memuat Sistem Desa Bojonggaok...</span>
      </div>
    );
  }

  // Switch between public landing page or security verified dashboard
  if (userRole === "admin" && data) {
    return (
      <AdminDashboard 
        data={data} 
        onLogout={handleLogout} 
        onRefreshData={fetchVillageData} 
      />
    );
  }

  return (
    <LandingPage 
      data={data} 
      loading={loading} 
      onLoginSuccess={handleLoginSuccess} 
      onRefreshData={fetchVillageData} 
    />
  );
}
