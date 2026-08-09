"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Link from "next/link";
import { motion } from "framer-motion";

const stats = [
  {
    name: "Saldo Wallet",
    value: "Rp 1.250.000",
    sub: "Primary",
    icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 0h4m2 0v2a2 2 0 01-2 2H7a2 2 0 01-2-2v-2zm4 0h4",
    gradient: "from-blue-500/20 to-blue-600/5",
  },
  {
    name: "Saldo Referral",
    value: "Rp 52.400",
    sub: "Bisa WD",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    gradient: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    name: "Total Penjualan",
    value: "Rp 3.800.000",
    sub: "Bulan ini",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
    gradient: "from-purple-500/20 to-purple-600/5",
  },
  {
    name: "Voucher Terjual",
    value: "380",
    sub: "Bulan ini",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 010.707 0.293l5.414 5.414a1 1 0 010.293 0.707V19a2 2 0 01-2 2z",
    gradient: "from-amber-500/20 to-amber-600/5",
  },
];

const routers = [
  {
    name: "Router Utama",
    ip: "192.168.88.1",
    status: "Online",
    packages: 5,
    lastSync: "2 menit lalu",
  },
  {
    name: "Router Cabang",
    ip: "192.168.88.2",
    status: "Offline",
    packages: 3,
    lastSync: "1 jam lalu",
  },
];

const packages = [
  { name: "1 Jam", price: "Rp 3.000", duration: "60 menit", sold: 120 },
  { name: "3 Jam", price: "Rp 8.000", duration: "180 menit", sold: 85 },
  { name: "1 Hari", price: "Rp 15.000", duration: "1440 menit", sold: 45 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function OwnerDashboard() {
  return (
    <DashboardLayout role="owner" userName="Budi Santoso">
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
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-brand-light"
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
              </div>
              <p className="relative text-sm text-muted truncate">
                {stat.name}
              </p>
              <p className="relative text-2xl font-black text-ink mt-1">
                {stat.value}
              </p>
              <p className="relative text-xs text-muted mt-1 truncate">
                {stat.sub}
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
        className="grid xl:grid-cols-2 gap-6"
      >
        {/* Routers */}
        <motion.div
          variants={itemVariants}
          className="bg-surface-light border border-surface-lighter rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-ink">Router Saya</h2>
            <Link
              href="/dashboard/owner/routers"
              className="text-sm text-brand-light hover:text-brand transition-colors font-medium flex-shrink-0"
            >
              Kelola →
            </Link>
          </div>
          <div className="space-y-3">
            {routers.map((router) => (
              <div
                key={router.ip}
                className="flex items-center justify-between p-4 bg-surface border border-surface-lighter rounded-xl hover:border-brand/20 transition-colors duration-200"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-3 h-3 rounded-full flex-shrink-0 ${router.status === "Online" ? "bg-emerald-400 animate-pulse" : "bg-red-400"}`}
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink truncate">
                      {router.name}
                    </p>
                    <p className="text-sm text-muted font-mono">{router.ip}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-3">
                  <span
                    className={`text-sm font-semibold ${router.status === "Online" ? "text-emerald-400" : "text-red-400"}`}
                  >
                    {router.status}
                  </span>
                  <p className="text-xs text-muted truncate">
                    {router.lastSync}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Packages */}
        <motion.div
          variants={itemVariants}
          className="bg-surface-light border border-surface-lighter rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-ink">Paket Aktif</h2>
            <Link
              href="/dashboard/owner/packages"
              className="text-sm text-brand-light hover:text-brand transition-colors font-medium flex-shrink-0"
            >
              Kelola →
            </Link>
          </div>
          <div className="space-y-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="flex items-center justify-between p-4 bg-surface border border-surface-lighter rounded-xl hover:border-brand/20 transition-colors duration-200"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-ink truncate">{pkg.name}</p>
                  <p className="text-sm text-muted">{pkg.duration}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-3">
                  <p className="font-bold text-brand-light">{pkg.price}</p>
                  <p className="text-xs text-muted">{pkg.sold} terjual</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="mt-6 bg-surface-light border border-surface-lighter rounded-xl p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-ink mb-4">Aksi Cepat</h2>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
          {[
            {
              href: "/dashboard/owner/vouchers",
              label: "Generate Voucher",
              icon: "M12 4v16m8-8H4",
              color: "text-blue-400",
              bg: "bg-blue-500/10",
            },
            {
              href: "/dashboard/owner/wallet",
              label: "Request WD",
              icon: "M12 8v8m4-4H8",
              color: "text-emerald-400",
              bg: "bg-emerald-500/10",
            },
            {
              href: "/dashboard/owner/referral",
              label: "Kode Referral",
              icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
              color: "text-purple-400",
              bg: "bg-purple-500/10",
            },
            {
              href: "/dashboard/owner/routers",
              label: "Tambah Router",
              icon: "M9 17v-2m3 2h-4m3 0v-2m3 2h-4m3 0v-2m3 2h-4m3 0v2M3 17V7a2 2 0 012-2h14a2 2 0 012 2v10M3 17h18M3 17a2 2 0 002 2h14a2 2 0 002-2",
              color: "text-amber-400",
              bg: "bg-amber-500/10",
            },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex flex-col items-center justify-center p-5 border border-surface-lighter rounded-xl hover:border-brand/30 hover:bg-brand/5 transition-all duration-200 group"
            >
              <div
                className={`w-12 h-12 ${action.bg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200`}
              >
                <svg
                  className={`w-6 h-6 ${action.color}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={action.icon}
                  />
                </svg>
              </div>
              <span className="text-sm font-medium text-ink text-center leading-tight">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
