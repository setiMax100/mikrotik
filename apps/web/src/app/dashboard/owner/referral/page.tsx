"use client";

import DashboardLayout from "@/components/DashboardLayout";

const referrals = [
  { id: 1, name: "Siti Nurhaliza", joined: "2024-01-10", revenue: "Rp 1.8Jt", commission: "Rp 18.000", status: "Active" },
  { id: 2, name: "Eko Prasetyo", joined: "2024-01-08", revenue: "Rp 2.4Jt", commission: "Rp 24.000", status: "Active" },
  { id: 3, name: "Rina Kartika", joined: "2024-01-05", revenue: "Rp 900K", commission: "Rp 9.000", status: "Inactive" },
];

export default function ReferralPage() {
  const referralCode = "BUDI2024";

  return (
    <DashboardLayout role="owner" userName="Budi Santoso">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Total Downline</p>
          <p className="text-xl sm:text-2xl font-bold text-ink mt-1">3</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Komisi Referral</p>
          <p className="text-xl sm:text-2xl font-bold text-emerald-400 mt-1">Rp 51.000</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Total Revenue Downline</p>
          <p className="text-xl sm:text-2xl font-bold text-ink mt-1">Rp 5.1Jt</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-1">
          <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-ink mb-4">Kode Referral</h2>
            <div className="bg-surface-lighter border-2 border-dashed border-surface-lighter rounded-lg p-4 text-center mb-4">
              <p className="text-xl sm:text-2xl font-mono font-bold text-ink tracking-wider">{referralCode}</p>
            </div>
            <p className="text-sm text-muted mb-4">
              Bagikan kode ini. Anda dapat 1% komisi recurring dari setiap transaksi downline.
            </p>
            <button className="w-full bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-brand-dark transition text-sm sm:text-base">
              Salin Kode
            </button>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-surface-light rounded-xl border border-surface-lighter p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-ink mb-4">Daftar Downline</h2>
            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full text-sm">
                <thead className="bg-surface-lighter border-b border-surface-lighter">
                  <tr className="text-muted text-left">
                    <th className="px-3 sm:px-4 py-3 font-medium">Nama</th>
                    <th className="px-3 sm:px-4 py-3 font-medium hidden sm:table-cell">Bergabung</th>
                    <th className="px-3 sm:px-4 py-3 font-medium hidden md:table-cell">Revenue</th>
                    <th className="px-3 sm:px-4 py-3 font-medium">Komisi Anda</th>
                    <th className="px-3 sm:px-4 py-3 font-medium hidden lg:table-cell">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {referrals.map((r) => (
                    <tr key={r.id} className="border-b border-surface-lighter/50">
                      <td className="px-3 sm:px-4 py-3 font-medium text-ink">{r.name}</td>
                      <td className="px-3 sm:px-4 py-3 text-muted hidden sm:table-cell">{r.joined}</td>
                      <td className="px-3 sm:px-4 py-3 text-muted hidden md:table-cell">{r.revenue}</td>
                      <td className="px-3 sm:px-4 py-3 font-semibold text-emerald-400">{r.commission}</td>
                      <td className="px-3 sm:px-4 py-3 hidden lg:table-cell">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          r.status === "Active" ? "bg-emerald-500/10 text-emerald-400" : "bg-surface-lighter text-muted"
                        }`}>
                          {r.status}
                        </span>
                      </td>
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
