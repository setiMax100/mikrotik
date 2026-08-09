"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { motion } from "framer-motion";

const stats = [
  {
    name: "Total Owner",
    value: "128",
    change: "+12",
    changeType: "up",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    gradient: "from-blue-500/20 to-blue-600/5",
  },
  {
    name: "Router Online",
    value: "94",
    change: "98%",
    changeType: "up",
    icon: "M9 17v-2m3 2h-4m3 0v-2m3 2h-4m3 0v-2m3 2h-4m3 0v2M3 17V7a2 2 0 012-2h14a2 2 0 012 2v10M3 17h18M3 17a2 2 0 002 2h14a2 2 0 002-2",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    gradient: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    name: "Transaksi Hari Ini",
    value: "Rp 4.2Jt",
    change: "+18%",
    changeType: "up",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    gradient: "from-purple-500/20 to-purple-600/5",
  },
  {
    name: "Pending WD",
    value: "Rp 850K",
    change: "3 request",
    changeType: "neutral",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    gradient: "from-amber-500/20 to-amber-600/5",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const recentOwners = [
  {
    name: "Budi Santoso",
    email: "budi@owner.com",
    location: "Jakarta",
    status: "Active",
    date: "2024-01-15",
  },
  {
    name: "Siti Nurhaliza",
    email: "siti@owner.com",
    location: "Bandung",
    status: "Pending",
    date: "2024-01-14",
  },
  {
    name: "Ahmad Wijaya",
    email: "ahmad@owner.com",
    location: "Surabaya",
    status: "Active",
    date: "2024-01-13",
  },
  {
    name: "Dewi Lestari",
    email: "dewi@owner.com",
    location: "Yogyakarta",
    status: "Suspended",
    date: "2024-01-12",
  },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin" userName="Super Admin">
      {/* Stats Cards */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.name}
            variants={itemVariants}
            className="group relative overflow-hidden bg-surface-light border border-surface-lighter rounded-xl p-5 shadow-sm hover:border-brand/30 transition-all duration-300 hover:shadow-lg hover:shadow-brand/5"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${stat.bg}`}
                >
                  <svg
                    className={`w-5 h-5 ${stat.color}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={stat.icon}
                    />
                  </svg>
                </div>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${stat.changeType === "up" ? "bg-emerald-500/10 text-emerald-400" : "bg-blue-500/10 text-blue-400"}`}
                >
                  {stat.change}
                </span>
              </div>
              <p className="relative text-sm text-muted truncate">
                {stat.name}
              </p>
              <p className="relative text-2xl font-black text-ink mt-1">
                {stat.value}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="grid xl:grid-cols-3 gap-6"
      >
        {/* Recent Owners Table */}
        <motion.div
          variants={itemVariants}
          className="xl:col-span-2 bg-surface-light border border-surface-lighter rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-ink">Owner Terbaru</h2>
            <button className="text-sm text-brand-light hover:text-brand transition-colors font-medium">
              Lihat Semua
            </button>
          </div>
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-lighter text-muted text-left">
                  <th className="pb-3 font-medium px-3">Nama</th>
                  <th className="pb-3 font-medium hidden sm:table-cell px-3">
                    Email
                  </th>
                  <th className="pb-3 font-medium hidden md:table-cell px-3">
                    Lokasi
                  </th>
                  <th className="pb-3 font-medium px-3">Status</th>
                  <th className="pb-3 font-medium hidden md:table-cell px-3">
                    Tanggal
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOwners.map((owner) => (
                  <tr
                    key={owner.email}
                    className="border-b border-surface-lighter/50 last:border-0 hover:bg-surface-lighter/30 transition-colors duration-150"
                  >
                    <td className="py-3 px-3 font-medium text-ink truncate">
                      {owner.name}
                    </td>
                    <td className="py-3 px-3 text-muted hidden sm:table-cell font-mono text-xs">
                      {owner.email}
                    </td>
                    <td className="py-3 px-3 text-muted hidden md:table-cell">
                      {owner.location}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                          owner.status === "Active"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : owner.status === "Pending"
                              ? "bg-amber-500/10 text-amber-400"
                              : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            owner.status === "Active"
                              ? "bg-emerald-400"
                              : owner.status === "Pending"
                                ? "bg-amber-400"
                                : "bg-red-400"
                          }`}
                        />
                        {owner.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-muted text-xs hidden md:table-cell">
                      {owner.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Router Status & Commission */}
        <motion.div
          variants={itemVariants}
          className="bg-surface-light border border-surface-lighter rounded-xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-bold text-ink mb-4">Status Router</h2>
          <div className="space-y-3 mb-5">
            <div className="flex items-center justify-between p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-3 h-3 bg-emerald-400 rounded-full flex-shrink-0 animate-pulse" />
                <div className="min-w-0">
                  <p className="font-semibold text-ink">Online</p>
                  <p className="text-sm text-muted truncate">Router aktif</p>
                </div>
              </div>
              <span className="text-2xl font-black text-emerald-400 flex-shrink-0">
                94
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-red-500/5 border border-red-500/10 rounded-xl">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-3 h-3 bg-red-400 rounded-full flex-shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-ink">Offline</p>
                  <p className="text-sm text-muted truncate">Perlu perhatian</p>
                </div>
              </div>
              <span className="text-2xl font-black text-red-400 flex-shrink-0">
                6
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-5">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted">Uptime</span>
              <span className="font-semibold text-emerald-400">94%</span>
            </div>
            <div className="w-full h-2 bg-surface-lighter rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                style={{ width: "94%" }}
              />
            </div>
          </div>

          <div className="pt-5 border-t border-surface-lighter">
            <h3 className="text-sm font-semibold text-ink mb-3">
              Pembagian Komisi
            </h3>
            <div className="space-y-2.5">
              {[
                { label: "Owner", value: "94%", color: "text-emerald-400" },
                { label: "Admin Pusat", value: "4%", color: "text-blue-400" },
                { label: "Vendor", value: "1%", color: "text-purple-400" },
                { label: "Referral", value: "1%", color: "text-amber-400" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between items-center"
                >
                  <span className="text-sm text-muted">{item.label}</span>
                  <span className={`text-sm font-bold ${item.color}`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
