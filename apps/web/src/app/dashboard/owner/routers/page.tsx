"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";

const routers = [
  { id: 1, name: "Router Utama", ip: "192.168.88.1", port: "8728", status: "Online", lastSync: "2 menit lalu" },
  { id: 2, name: "Router Cabang", ip: "192.168.88.2", port: "8728", status: "Offline", lastSync: "1 jam lalu" },
];

export default function OwnerRoutersPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <DashboardLayout role="owner" userName="Budi Santoso">
      <div className="flex items-center justify-between mb-4 sm:mb-6 flex-wrap gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-ink">Router Saya</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-brand-dark text-white px-4 py-2 rounded-lg font-medium transition text-sm"
        >
          + Tambah Router
        </button>
      </div>

      {showForm && (
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6 mb-6">
          <h2 className="text-base sm:text-lg font-semibold text-ink mb-4">Tambah Router Baru</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Nama Router</label>
              <input type="text" className="w-full px-4 py-2 border border-surface-lighter rounded-lg outline-none focus:ring-2 focus:ring-brand/50 bg-surface text-ink" placeholder="Router Utama" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">IP Address</label>
              <input type="text" className="w-full px-4 py-2 border border-surface-lighter rounded-lg outline-none focus:ring-2 focus:ring-brand/50 bg-surface text-ink" placeholder="192.168.88.1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">API Port</label>
              <input type="text" className="w-full px-4 py-2 border border-surface-lighter rounded-lg outline-none focus:ring-2 focus:ring-brand/50 bg-surface text-ink" placeholder="8728" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Username</label>
              <input type="text" className="w-full px-4 py-2 border border-surface-lighter rounded-lg outline-none focus:ring-2 focus:ring-brand/50 bg-surface text-ink" placeholder="admin" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Password</label>
              <input type="password" className="w-full px-4 py-2 border border-surface-lighter rounded-lg outline-none focus:ring-2 focus:ring-brand/50 bg-surface text-ink" placeholder="••••••••" />
            </div>
          </div>
          <div className="flex gap-3 mt-4 flex-wrap">
            <button className="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-brand-dark transition text-sm">
              Simpan
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="text-muted px-4 py-2 hover:text-ink text-sm"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {routers.map((router) => (
          <div key={router.id} className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-base sm:text-lg text-ink">{router.name}</h3>
                <p className="text-xs sm:text-sm text-muted font-mono">{router.ip}:{router.port}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${router.status === "Online" ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted">Status: <span className={router.status === "Online" ? "text-emerald-400 font-medium" : "text-red-400 font-medium"}>{router.status}</span></span>
              <span className="text-muted">Sync: {router.lastSync}</span>
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t border-surface-lighter flex-wrap">
              <button className="text-brand-light hover:text-brand-light text-sm font-medium">Edit</button>
              <button className="text-red-500 hover:text-red-400 text-sm font-medium">Hapus</button>
              <button className="text-green-500 hover:text-emerald-400 text-sm font-medium sm:ml-auto">Test Koneksi</button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
