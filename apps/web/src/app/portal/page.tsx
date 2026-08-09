"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const packages = [
  {
    id: 1,
    name: "1 Jam",
    price: 3000,
    duration: "60 Menit",
    bandwidth: "5 Mbps",
    popular: false,
  },
  {
    id: 2,
    name: "3 Jam",
    price: 8000,
    duration: "180 Menit",
    bandwidth: "5 Mbps",
    popular: true,
  },
  {
    id: 3,
    name: "6 Jam",
    price: 12000,
    duration: "360 Menit",
    bandwidth: "5 Mbps",
    popular: false,
  },
  {
    id: 4,
    name: "1 Hari",
    price: 15000,
    duration: "24 Jam",
    bandwidth: "5 Mbps",
    popular: false,
  },
  {
    id: 5,
    name: "3 Hari",
    price: 40000,
    duration: "72 Jam",
    bandwidth: "5 Mbps",
    popular: false,
  },
  {
    id: 6,
    name: "1 Minggu",
    price: 75000,
    duration: "7 Hari",
    bandwidth: "5 Mbps",
    popular: false,
  },
];

export default function PortalPage() {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [step, setStep] = useState<"select" | "pay" | "success">("select");
  const [voucherCode, setVoucherCode] = useState("");

  const handleSelect = (id: number) => setSelectedPackage(id);
  const handleBuy = () => {
    if (selectedPackage) setStep("pay");
  };
  const handlePay = () => {
    setStep("success");
    setVoucherCode(
      "WIFI-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    );
  };

  const pkg = packages.find((p) => p.id === selectedPackage);

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand/5 via-transparent to-accent/5" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-4 justify-center"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-dark rounded-xl flex items-center justify-center shadow-xl shadow-brand/30">
              <svg
                className="w-7 h-7 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 17v-2m3 2h-4m3 0v-2m3 2h-4m3 0v-2m3 2h-4m3 0v2M3 17V7a2 2 0 012-2h14a2 2 0 012 2v10M3 17h18M3 17a2 2 0 002 2h14a2 2 0 002-2"
                />
              </svg>
            </div>
          </motion.div>
          <h1 className="text-xl font-bold text-ink">Wifihave Hotspot</h1>
          <p className="text-sm text-muted mt-2">
            Pilih paket dan mulai internetan
          </p>
        </div>

        <AnimatePresence mode="wait">
          {/* Select Package */}
          {step === "select" && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {packages.map((p) => (
                <motion.button
                  key={p.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelect(p.id)}
                  className={`relative p-3 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedPackage === p.id
                      ? "border-brand bg-brand/10 text-ink shadow-lg shadow-brand/20"
                      : "border-surface-lighter bg-surface-light/50 text-muted hover:border-brand/30 hover:text-ink hover:bg-surface-light"
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-2 -right-2 bg-brand text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
                      Populer
                    </span>
                  )}
                  <p className="font-bold text-sm truncate">{p.name}</p>
                  <p className="text-[10px] mt-1 truncate">{p.duration}</p>
                  <p className="text-[10px] text-muted truncate">
                    {p.bandwidth}
                  </p>
                  <p className="font-semibold mt-2 text-xs text-ink">
                    Rp {p.price.toLocaleString()}
                  </p>
                </motion.button>
              ))}

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleBuy}
                disabled={!selectedPackage}
                className="col-span-2 sm:col-span-3 bg-gradient-to-r from-brand to-brand-dark hover:from-brand-dark hover:to-brand text-white py-3 rounded-xl font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-3 shadow-lg shadow-brand/30 hover:shadow-brand/40 hover:-translate-y-0.5"
              >
                Beli Paket — Rp {pkg ? pkg.price.toLocaleString() : "0"}
              </motion.button>
            </motion.div>
          )}

          {/* Pay */}
          {step === "pay" && pkg && (
            <motion.div
              key="pay"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="bg-surface-light border border-surface-lighter rounded-2xl p-6 shadow-2xl"
            >
              <div className="text-center mb-6">
                <p className="text-muted text-sm mb-1">Scan QRIS untuk bayar</p>
                <p className="font-black text-2xl text-ink">
                  Rp {pkg.price.toLocaleString()}
                </p>
                <p className="text-sm text-muted mt-1 truncate">
                  {pkg.name} — {pkg.duration}
                </p>
              </div>

              <div className="bg-surface rounded-xl p-6 mb-6 flex items-center justify-center">
                <div className="w-48 h-48 bg-white p-3 rounded-xl shadow-inner">
                  <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400 text-sm">QRIS Code</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-muted mb-6">
                <svg
                  className="w-4 h-4 text-green-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <span>Pembayaran Aman via QRIS</span>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handlePay}
                className="w-full bg-gradient-to-r from-brand to-brand-dark hover:from-brand-dark hover:to-brand text-white py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg shadow-brand/30"
              >
                Saya Sudah Bayar
              </motion.button>
              <button
                onClick={() => setStep("select")}
                className="w-full text-muted py-2 text-sm hover:text-ink transition-colors mt-2"
              >
                Kembali
              </button>
            </motion.div>
          )}

          {/* Success */}
          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="bg-surface-light border border-surface-lighter rounded-2xl p-8 text-center shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, type: "spring", damping: 12 }}
                className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <svg
                  className="w-8 h-8 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </motion.div>
              <h2 className="text-2xl font-black text-ink mb-2">
                Pembayaran Berhasil!
              </h2>
              <p className="text-muted mb-6">
                Simpan kode voucher ini untuk login
              </p>

              <div className="bg-surface border border-surface-lighter rounded-xl p-6 mb-6">
                <p className="text-sm text-muted mb-2">Kode Voucher</p>
                <p className="text-3xl font-mono font-black text-brand-light tracking-wider">
                  {voucherCode}
                </p>
              </div>

              <div className="bg-brand/10 border border-brand/20 rounded-xl p-4 mb-6 text-left">
                <p className="text-sm text-brand-light">
                  <span className="font-semibold">Username:</span> {voucherCode}
                  <br />
                  <span className="font-semibold">Password:</span> {voucherCode}
                </p>
              </div>

              <p className="text-xs text-muted">
                Notifikasi juga telah dikirim ke WhatsApp Anda.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <div className="text-center mt-6 text-muted text-sm">
          <p>Wifihave Serylogo</p>
          <p className="text-xs text-muted/60 mt-1">
            Founder & Owner: Sery Logo
          </p>
        </div>
      </motion.div>
    </div>
  );
}
