"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";

const mutations = [
  { id: 1, desc: "Komisi Transaksi INV-2024-001", amount: 7520, type: "credit", date: "2024-01-15 14:30" },
  { id: 2, desc: "Komisi Transaksi INV-2024-002", amount: 14160, type: "credit", date: "2024-01-15 13:20" },
  { id: 3, desc: "Withdrawal ke BCA", amount: -500000, type: "debit", date: "2024-01-14 10:00" },
  { id: 4, desc: "Komisi Transaksi INV-2024-003", amount: 2840, type: "credit", date: "2024-01-14 09:15" },
];

export default function WalletPage() {
  const [wdAmount, setWdAmount] = useState("");
  const [account, setAccount] = useState("");

  return (
    <DashboardLayout role="owner" userName="Budi Santoso">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-5 sm:p-6">
          <p className="text-blue-100 text-sm mb-1">Saldo Primary</p>
          <p className="text-2xl sm:text-3xl font-bold">Rp 1.250.000</p>
          <p className="text-xs text-blue-100 mt-2">94% dari penjualan voucher</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-5 sm:p-6">
          <p className="text-green-100 text-sm mb-1">Saldo Referral</p>
          <p className="text-2xl sm:text-3xl font-bold">Rp 52.400</p>
          <p className="text-xs text-green-100 mt-2">1% recurring — Min WD Rp 50.000</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm mb-1">Total Penarikan</p>
          <p className="text-xl sm:text-2xl font-bold text-ink">Rp 3.800.000</p>
          <p className="text-xs text-muted mt-2">Bulan ini</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-1">
          <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-ink mb-4">Request Withdrawal</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-2">Wallet</label>
                <select className="w-full px-4 py-2 border border-surface-lighter rounded-lg outline-none focus:ring-2 focus:ring-brand/50 bg-surface text-ink">
                  <option>Primary</option>
                  <option>Referral</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">Jumlah (Rp)</label>
                <input
                  type="number"
                  value={wdAmount}
                  onChange={(e) => setWdAmount(e.target.value)}
                  className="w-full px-4 py-2 border border-surface-lighter rounded-lg outline-none focus:ring-2 focus:ring-brand/50 bg-surface text-ink"
                  placeholder="Min. Rp 50.000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">No. Rekening</label>
                <input
                  type="text"
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  className="w-full px-4 py-2 border border-surface-lighter rounded-lg outline-none focus:ring-2 focus:ring-brand/50 bg-surface text-ink"
                  placeholder="BCA / Mandiri / BRI"
                />
              </div>
              <button className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition text-sm sm:text-base">
                Ajukan Penarikan
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-surface-light rounded-xl border border-surface-lighter p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-ink mb-4">Mutasi Saldo</h2>
            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full text-sm">
                <thead className="bg-surface-lighter border-b border-surface-lighter">
                  <tr className="text-muted text-left">
                    <th className="px-3 sm:px-4 py-3 font-medium">Deskripsi</th>
                    <th className="px-3 sm:px-4 py-3 font-medium">Jumlah</th>
                    <th className="px-3 sm:px-4 py-3 font-medium hidden sm:table-cell">Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {mutations.map((m) => (
                    <tr key={m.id} className="border-b border-surface-lighter/50">
                      <td className="px-3 sm:px-4 py-3 text-ink">{m.desc}</td>
                      <td className={`px-3 sm:px-4 py-3 font-semibold font-mono ${m.type === "credit" ? "text-emerald-400" : "text-red-400"}`}>
                        {m.type === "credit" ? "+" : ""}Rp {Math.abs(m.amount).toLocaleString()}
                      </td>
                      <td className="px-3 sm:px-4 py-3 text-muted text-sm hidden sm:table-cell">{m.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
