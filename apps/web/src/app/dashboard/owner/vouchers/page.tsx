"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";
import { motion } from "framer-motion";

const vouchers = [
  {
    id: "WIFI-A1B2C3",
    package: "3 Jam",
    status: "unused",
    created: "2024-01-15 10:30",
  },
  {
    id: "WIFI-D4E5F6",
    package: "1 Hari",
    status: "active",
    created: "2024-01-15 09:00",
  },
  {
    id: "WIFI-G7H8I9",
    package: "1 Jam",
    status: "expired",
    created: "2024-01-14 14:20",
  },
  {
    id: "WIFI-J0K1L2",
    package: "6 Jam",
    status: "unused",
    created: "2024-01-14 11:00",
  },
];

const statusConfig = {
  active: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
    label: "Aktif",
  },
  unused: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    dot: "bg-blue-400",
    label: "Belum Dipakai",
  },
  expired: {
    bg: "bg-surface-lighter",
    text: "text-muted",
    dot: "bg-muted",
    label: "Kadaluarsa",
  },
};

export default function VouchersPage() {
  const [selectedPkg, setSelectedPkg] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 1000);
  };

  return (
    <DashboardLayout role="owner" userName="Budi Santoso">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Generate Form */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6 shadow-sm sticky top-20"
          >
            <h2 className="text-base sm:text-lg font-semibold text-ink mb-4">
              Generate Voucher
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Pilih Paket
                </label>
                <select
                  value={selectedPkg}
                  onChange={(e) => setSelectedPkg(e.target.value)}
                  className="w-full px-4 py-2.5 border border-surface-lighter rounded-xl outline-none focus:ring-2 focus:ring-brand/50 focus:border-transparent bg-surface text-ink transition-all"
                >
                  <option value="">-- Pilih Paket --</option>
                  <option value="1">1 Jam - Rp 3.000</option>
                  <option value="2">3 Jam - Rp 8.000</option>
                  <option value="3">6 Jam - Rp 12.000</option>
                  <option value="4">1 Hari - Rp 15.000</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">
                  Jumlah
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-full px-4 py-2.5 border border-surface-lighter rounded-xl outline-none focus:ring-2 focus:ring-brand/50 focus:border-transparent bg-surface text-ink transition-all"
                  min={1}
                  max={100}
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleGenerate}
                disabled={!selectedPkg || generating}
                className="w-full bg-brand text-white py-3 rounded-xl font-semibold hover:bg-brand-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand/25 text-sm"
              >
                {generating ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Memproses...
                  </span>
                ) : (
                  `Generate ${quantity} Voucher`
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Voucher List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-surface-light rounded-xl border border-surface-lighter p-4 sm:p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base sm:text-lg font-semibold text-ink">
                Daftar Voucher
              </h2>
              <span className="text-xs text-muted bg-surface-lighter/50 px-2 py-1 rounded-full">
                {vouchers.length} voucher
              </span>
            </div>
            <div className="overflow-x-auto -mx-2">
              <table className="w-full text-sm">
                <thead className="bg-surface-lighter border-b border-surface-lighter">
                  <tr className="text-muted text-left">
                    <th className="px-3 sm:px-4 py-3 font-medium">Kode</th>
                    <th className="px-3 sm:px-4 py-3 font-medium hidden sm:table-cell">
                      Paket
                    </th>
                    <th className="px-3 sm:px-4 py-3 font-medium">Status</th>
                    <th className="px-3 sm:px-4 py-3 font-medium hidden md:table-cell">
                      Dibuat
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {vouchers.map((v, i) => {
                    const cfg =
                      statusConfig[v.status as keyof typeof statusConfig] ||
                      statusConfig.unused;
                    return (
                      <tr
                        key={v.id}
                        className="border-b border-surface-lighter/50 last:border-0 hover:bg-surface-lighter/30 transition-colors duration-150"
                      >
                        <td className="px-3 sm:px-4 py-3 font-mono text-sm text-brand-light font-semibold select-all">
                          {v.id}
                        </td>
                        <td className="px-3 sm:px-4 py-3 text-muted hidden sm:table-cell">
                          {v.package}
                        </td>
                        <td className="px-3 sm:px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}
                            />
                            {cfg.label}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-3 text-muted text-xs hidden md:table-cell">
                          {v.created}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
