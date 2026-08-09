"use client";

import DashboardLayout from "@/components/DashboardLayout";

const withdrawals = [
  { id: 1, owner: "Budi Santoso", amount: "Rp 500.000", wallet: "Primary", status: "Pending", date: "2024-01-15", account: "BCA 1234567890" },
  { id: 2, owner: "Ahmad Wijaya", amount: "Rp 1.200.000", wallet: "Primary", status: "Approved", date: "2024-01-14", account: "Mandiri 0987654321" },
  { id: 3, owner: "Eko Prasetyo", amount: "Rp 75.000", wallet: "Referral", status: "Pending", date: "2024-01-15", account: "BRI 1122334455" },
  { id: 4, owner: "Siti Nurhaliza", amount: "Rp 300.000", wallet: "Primary", status: "Rejected", date: "2024-01-13", account: "BNI 5566778899" },
];

export default function WithdrawalsPage() {
  return (
    <DashboardLayout role="admin" userName="Super Admin">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Pending WD</p>
          <p className="text-xl sm:text-2xl font-bold text-ink mt-1">3</p>
          <p className="text-xs sm:text-sm text-muted">Total: Rp 575.000</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Approved Minggu Ini</p>
          <p className="text-xl sm:text-2xl font-bold text-emerald-400 mt-1">8</p>
          <p className="text-xs sm:text-sm text-muted">Total: Rp 4.2Jt</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Saldo Admin</p>
          <p className="text-xl sm:text-2xl font-bold text-ink mt-1">Rp 2.1Jt</p>
          <p className="text-xs sm:text-sm text-muted">Komisi 4%</p>
        </div>
      </div>

      <div className="bg-surface-light rounded-xl border border-surface-lighter overflow-hidden">
        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-sm">
            <thead className="bg-surface-lighter border-b border-surface-lighter">
              <tr className="text-muted text-left">
                <th className="px-3 sm:px-6 py-3 font-medium">Owner</th>
                <th className="px-3 sm:px-6 py-3 font-medium">Jumlah</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden sm:table-cell">Wallet</th>
                <th className="px-3 sm:px-6 py-3 font-medium">Status</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden md:table-cell">Rekening</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden lg:table-cell">Tanggal</th>
                <th className="px-3 sm:px-6 py-3 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {withdrawals.map((wd) => (
                <tr key={wd.id} className="border-b border-surface-lighter/50 hover:bg-surface-lighter/30 transition-colors">
                  <td className="px-3 sm:px-6 py-3 font-medium text-ink">{wd.owner}</td>
                  <td className="px-3 sm:px-6 py-3 font-semibold text-ink">{wd.amount}</td>
                  <td className="px-3 sm:px-6 py-3 text-muted hidden sm:table-cell">{wd.wallet}</td>
                  <td className="px-3 sm:px-6 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      wd.status === "Approved" ? "bg-emerald-500/10 text-emerald-400" :
                      wd.status === "Pending" ? "bg-amber-500/10 text-amber-400" :
                      "bg-red-500/10 text-red-400"
                    }`}>
                      {wd.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 font-mono text-sm text-muted hidden md:table-cell">{wd.account}</td>
                  <td className="px-3 sm:px-6 py-3 text-muted hidden lg:table-cell">{wd.date}</td>
                  <td className="px-3 sm:px-6 py-3">
                    {wd.status === "Pending" && (
                      <div className="flex gap-2">
                        <button className="text-emerald-400 hover:text-green-700 text-sm font-medium">Approve</button>
                        <button className="text-red-400 hover:text-red-700 text-sm font-medium">Reject</button>
                      </div>
                    )}
                    {wd.status === "Approved" && (
                      <span className="text-muted text-sm">Selesai</span>
                    )}
                    {wd.status === "Rejected" && (
                      <span className="text-muted text-sm">Ditolak</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
