"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const packages = [
  {
    id: 1,
    name: "1 Jam",
    price: 3000,
    duration: 60,
    bandwidth: "5 Mbps",
    sold: 120,
  },
  {
    id: 2,
    name: "3 Jam",
    price: 8000,
    duration: 180,
    bandwidth: "5 Mbps",
    sold: 85,
  },
  {
    id: 3,
    name: "6 Jam",
    price: 12000,
    duration: 360,
    bandwidth: "5 Mbps",
    sold: 45,
  },
  {
    id: 4,
    name: "1 Hari",
    price: 15000,
    duration: 1440,
    bandwidth: "5 Mbps",
    sold: 30,
  },
];

export default function PackagesPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <DashboardLayout role="owner" userName="Budi Santoso">
      <div className="flex items-center justify-between mb-4 sm:mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-ink">
            Paket Voucher
          </h1>
          <p className="text-sm text-muted mt-0.5">
            Kelola paket harga voucher WiFi Anda
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowForm(!showForm)}
          className="bg-brand hover:bg-brand-dark text-white px-4 py-2.5 rounded-xl font-semibold transition-all duration-200 shadow-lg shadow-brand/25 flex items-center gap-2 text-sm"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Tambah Paket
        </motion.button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6 mb-6 shadow-lg"
          >
            <h2 className="text-base sm:text-lg font-semibold text-ink mb-4">
              Tambah Paket Baru
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Nama Paket
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 border border-surface-lighter rounded-xl outline-none focus:ring-2 focus:ring-brand/50 focus:border-transparent bg-surface text-ink placeholder-muted transition-all"
                  placeholder="Contoh: 1 Jam"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Harga (Rp)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-2.5 border border-surface-lighter rounded-xl outline-none focus:ring-2 focus:ring-brand/50 focus:border-transparent bg-surface text-ink placeholder-muted transition-all"
                  placeholder="3000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Durasi (Menit)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-2.5 border border-surface-lighter rounded-xl outline-none focus:ring-2 focus:ring-brand/50 focus:border-transparent bg-surface text-ink placeholder-muted transition-all"
                  placeholder="60"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Bandwidth Limit
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 border border-surface-lighter rounded-xl outline-none focus:ring-2 focus:ring-brand/50 focus:border-transparent bg-surface text-ink placeholder-muted transition-all"
                  placeholder="5M/5M"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-5 flex-wrap">
              <motion.button
                whileTap={{ scale: 0.97 }}
                className="bg-brand text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-brand-dark transition-all shadow-lg shadow-brand/25 text-sm"
              >
                Simpan
              </motion.button>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted px-4 py-2 hover:text-ink text-sm font-medium"
              >
                Batal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6 hover:border-brand/30 transition-all duration-300 hover:shadow-lg hover:shadow-brand/5 group"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-base sm:text-lg text-ink">
                {pkg.name}
              </h3>
              <span className="text-xs text-muted bg-surface-lighter/50 px-2 py-1 rounded-full flex-shrink-0">
                {pkg.sold} terjual
              </span>
            </div>
            <p className="text-2xl font-black text-brand-light mb-3">
              Rp {pkg.price.toLocaleString()}
            </p>
            <div className="flex gap-3 text-xs text-muted mb-4 flex-wrap">
              <span className="bg-surface-lighter/30 px-2 py-1 rounded-md">
                Durasi: {pkg.duration} menit
              </span>
              <span className="bg-surface-lighter/30 px-2 py-1 rounded-md">
                Bandwidth: {pkg.bandwidth}
              </span>
            </div>
            <div className="flex gap-2 pt-4 border-t border-surface-lighter flex-wrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button className="text-brand-light hover:text-brand transition-colors text-sm font-medium">
                Edit
              </button>
              <button className="text-red-500 hover:text-red-400 text-sm font-medium">
                Hapus
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </DashboardLayout>
  );
}
