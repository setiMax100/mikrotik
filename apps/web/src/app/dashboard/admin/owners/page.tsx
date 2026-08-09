"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { motion } from "framer-motion";

const owners = [
  { id: 1, name: "Budi Santoso", email: "budi@owner.com", phone: "081234567890", location: "Jakarta", routers: 2, revenue: "Rp 3.2Jt", status: "Active", joined: "2024-01-15" },
  { id: 2, name: "Siti Nurhaliza", email: "siti@owner.com", phone: "081234567891", location: "Bandung", routers: 1, revenue: "Rp 1.8Jt", status: "Pending", joined: "2024-01-14" },
  { id: 3, name: "Ahmad Wijaya", email: "ahmad@owner.com", phone: "081234567892", location: "Surabaya", routers: 3, revenue: "Rp 5.1Jt", status: "Active", joined: "2024-01-13" },
  { id: 4, name: "Dewi Lestari", email: "dewi@owner.com", phone: "081234567893", location: "Yogyakarta", routers: 1, revenue: "Rp 900K", status: "Suspended", joined: "2024-01-12" },
  { id: 5, name: "Eko Prasetyo", email: "eko@owner.com", phone: "081234567894", location: "Semarang", routers: 2, revenue: "Rp 2.4Jt", status: "Active", joined: "2024-01-11" },
];

export default function OwnersPage() {
  return (
    <DashboardLayout role="admin" userName="Super Admin">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4 sm:mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-ink">Manajemen Owner</h1>
            <p className="text-sm text-muted mt-1">Kelola semua owner yang terdaftar</p>
          </div>
          <button className="bg-brand hover:bg-brand-dark text-white px-4 py-2.5 rounded-xl font-medium transition-all hover:scale-105 hover:shadow-lg hover:shadow-brand/25 flex items-center gap-2 text-sm">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Tambah Owner
          </button>
        </div>

        <div className="bg-surface-light border border-surface-lighter rounded-2xl overflow-hidden">
          <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-lighter text-muted text-left">
                  <th className="px-3 sm:px-6 py-3 font-medium">Nama</th>
                  <th className="px-3 sm:px-6 py-3 font-medium hidden md:table-cell">Email</th>
                  <th className="px-3 sm:px-6 py-3 font-medium hidden lg:table-cell">Lokasi</th>
                  <th className="px-3 sm:px-6 py-3 font-medium hidden sm:table-cell">Router</th>
                  <th className="px-3 sm:px-6 py-3 font-medium hidden md:table-cell">Revenue</th>
                  <th className="px-3 sm:px-6 py-3 font-medium">Status</th>
                  <th className="px-3 sm:px-6 py-3 font-medium hidden md:table-cell">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {owners.map((owner, i) => (
                  <motion.tr
                    key={owner.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-surface-lighter/50 hover:bg-surface-lighter/30 transition-colors"
                  >
                    <td className="px-3 sm:px-6 py-3 font-medium text-ink">{owner.name}</td>
                    <td className="px-3 sm:px-6 py-3 text-muted hidden md:table-cell">{owner.email}</td>
                    <td className="px-3 sm:px-6 py-3 text-muted hidden lg:table-cell">{owner.location}</td>
                    <td className="px-3 sm:px-6 py-3 text-muted hidden sm:table-cell">{owner.routers}</td>
                    <td className="px-3 sm:px-6 py-3 font-medium text-ink hidden md:table-cell">{owner.revenue}</td>
                    <td className="px-3 sm:px-6 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        owner.status === "Active" ? "bg-emerald-500/10 text-emerald-400" :
                        owner.status === "Pending" ? "bg-amber-500/10 text-amber-400" :
                        "bg-red-500/10 text-red-400"
                      }`}>
                        {owner.status}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 hidden md:table-cell">
                      <div className="flex gap-2">
                        {owner.status === "Pending" && (
                          <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors">Approve</button>
                        )}
                        {owner.status === "Active" && (
                          <button className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors">Suspend</button>
                        )}
                        {owner.status === "Suspended" && (
                          <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors">Activate</button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
