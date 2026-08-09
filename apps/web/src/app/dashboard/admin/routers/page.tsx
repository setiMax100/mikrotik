"use client";

import DashboardLayout from "@/components/DashboardLayout";

const routers = [
  { id: 1, owner: "Budi Santoso", name: "Router Utama", ip: "192.168.88.1", status: "Online", uptime: "15 hari", lastSync: "2 menit" },
  { id: 2, owner: "Siti Nurhaliza", name: "Router Cabang", ip: "192.168.88.2", status: "Offline", uptime: "-", lastSync: "1 jam" },
  { id: 3, owner: "Ahmad Wijaya", name: "Router Pusat", ip: "192.168.88.3", status: "Online", uptime: "30 hari", lastSync: "5 menit" },
  { id: 4, owner: "Dewi Lestari", name: "Router Utama", ip: "192.168.88.4", status: "Online", uptime: "7 hari", lastSync: "10 menit" },
];

export default function RoutersPage() {
  return (
    <DashboardLayout role="admin" userName="Super Admin">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Total Router</p>
          <p className="text-xl sm:text-2xl font-bold text-ink mt-1">128</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Online</p>
          <p className="text-xl sm:text-2xl font-bold text-emerald-400 mt-1">94</p>
        </div>
        <div className="bg-surface-light rounded-xl border border-surface-lighter p-5 sm:p-6">
          <p className="text-muted text-sm">Offline</p>
          <p className="text-xl sm:text-2xl font-bold text-red-400 mt-1">6</p>
        </div>
      </div>

      <div className="bg-surface-light rounded-xl border border-surface-lighter overflow-hidden">
        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-sm">
            <thead className="bg-surface-lighter border-b border-surface-lighter">
              <tr className="text-muted text-left">
                <th className="px-3 sm:px-6 py-3 font-medium">Owner</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden sm:table-cell">Nama Router</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden md:table-cell">IP Address</th>
                <th className="px-3 sm:px-6 py-3 font-medium">Status</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden lg:table-cell">Uptime</th>
                <th className="px-3 sm:px-6 py-3 font-medium hidden md:table-cell">Last Sync</th>
                <th className="px-3 sm:px-6 py-3 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {routers.map((router) => (
                <tr key={router.id} className="border-b border-surface-lighter/50 hover:bg-surface-lighter/30 transition-colors">
                  <td className="px-3 sm:px-6 py-3 font-medium text-ink">{router.owner}</td>
                  <td className="px-3 sm:px-6 py-3 text-ink hidden sm:table-cell">{router.name}</td>
                  <td className="px-3 sm:px-6 py-3 font-mono text-sm text-muted hidden md:table-cell">{router.ip}</td>
                  <td className="px-3 sm:px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${router.status === "Online" ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
                      <span className={router.status === "Online" ? "text-emerald-400 font-medium" : "text-red-400 font-medium"}>
                        {router.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 text-muted hidden lg:table-cell">{router.uptime}</td>
                  <td className="px-3 sm:px-6 py-3 text-muted hidden md:table-cell">{router.lastSync}</td>
                  <td className="px-3 sm:px-6 py-3">
                    <button className="text-brand-light hover:text-brand-light text-sm font-medium">Ping</button>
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
