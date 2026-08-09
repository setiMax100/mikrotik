"use client";

import DashboardLayout from "@/components/DashboardLayout";

const transactions = [
  { id: "INV-2024-001", owner: "Budi Santoso", voucher: "WIFI-A1B2C3", amount: "Rp 8.000", method: "QRIS", status: "Success", date: "2024-01-15 14:30" },
  { id: "INV-2024-002", owner: "Siti Nurhaliza", voucher: "WIFI-D4E5F6", amount: "Rp 15.000", method: "QRIS", status: "Success", date: "2024-01-15 13:20" },
  { id: "INV-2024-003", owner: "Ahmad Wijaya", voucher: "WIFI-G7H8I9", amount: "Rp 3.000", method: "QRIS", status: "Pending", date: "2024-01-15 12:10" },
  { id: "INV-2024-004", owner: "Dewi Lestari", voucher: "WIFI-J0K1L2", amount: "Rp 12.000", method: "QRIS", status: "Success", date: "2024-01-15 11:05" },
  { id: "INV-2024-005", owner: "Eko Prasetyo", voucher: "WIFI-M3N4O5", amount: "Rp 40.000", method: "QRIS", status: "Failed", date: "2024-01-15 10:00" },
];

export default function TransactionsPage() {
  return (
    <DashboardLayout role="admin" userName="Super Admin">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Total Transaksi Hari Ini</p>
          <p className="text-xl sm:text-2xl font-bold text-ink mt-1">Rp 4.250.000</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Komisi Admin (4%)</p>
          <p className="text-xl sm:text-2xl font-bold text-ink mt-1">Rp 170.000</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Transaksi Berhasil</p>
          <p className="text-xl sm:text-2xl font-bold text-ink mt-1">342</p>
        </div>
      </div>

      <div className="bg-surface-light rounded-xl border border-surface-lighter overflow-hidden">
        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-sm">
            <thead className="bg-surface-lighter border-b border-surface-lighter">
              <tr className="text-muted text-left">
                <th className="px-3 sm:px-6 py-3 font-medium">Invoice</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden sm:table-cell">Owner</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden md:table-cell">Voucher</th>
                <th className="px-3 sm:px-6 py-3 font-medium">Jumlah</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden lg:table-cell">Metode</th>
                <th className="px-3 sm:px-6 py-3 font-medium">Status</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden md:table-cell">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} className="border-b border-surface-lighter/50 hover:bg-surface-lighter/30 transition-colors">
                  <td className="px-3 sm:px-6 py-3 font-mono text-sm text-brand-light">{tx.id}</td>
                  <td className="px-3 sm:px-6 py-3 text-ink font-medium hidden sm:table-cell">{tx.owner}</td>
                  <td className="px-3 sm:px-6 py-3 font-mono text-sm text-muted hidden md:table-cell">{tx.voucher}</td>
                  <td className="px-3 sm:px-6 py-3 font-semibold text-ink">{tx.amount}</td>
                  <td className="px-3 sm:px-6 py-3 text-muted hidden lg:table-cell">{tx.method}</td>
                  <td className="px-3 sm:px-6 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      tx.status === "Success" ? "bg-emerald-500/10 text-emerald-400" :
                      tx.status === "Pending" ? "bg-amber-500/10 text-amber-400" :
                      "bg-red-500/10 text-red-400"
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 text-muted text-sm hidden md:table-cell">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
