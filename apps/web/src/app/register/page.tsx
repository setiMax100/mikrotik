"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Kata sandi tidak cocok.");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push("/login?registered=true");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-1/4 w-72 h-72 bg-brand/8 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -30, 0] }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-0 left-1/4 w-64 h-64 bg-accent/8 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-4 justify-center"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-dark rounded-xl flex items-center justify-center flex-shrink-0 shadow-xl shadow-brand/30">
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
            <div className="text-left">
              <span className="font-bold text-2xl text-ink block">
                Wifihave
              </span>
              <span className="text-xs text-muted">Serylogo</span>
            </div>
          </motion.div>
          <h1 className="text-2xl font-bold text-ink">Daftar Akun Owner</h1>
          <p className="text-muted mt-2">Mulai kelola hotspot WiFi Anda</p>
        </div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-surface-light border border-surface-lighter rounded-2xl p-8 shadow-2xl"
        >
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2"
            >
              <svg
                className="w-4 h-4 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface border border-surface-lighter rounded-xl text-ink placeholder-muted focus:ring-2 focus:ring-brand/50 focus:border-transparent outline-none transition-all"
                placeholder="Nama lengkap"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface border border-surface-lighter rounded-xl text-ink placeholder-muted focus:ring-2 focus:ring-brand/50 focus:border-transparent outline-none transition-all"
                placeholder="nama@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                WhatsApp
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface border border-surface-lighter rounded-xl text-ink placeholder-muted focus:ring-2 focus:ring-brand/50 focus:border-transparent outline-none transition-all"
                placeholder="08xxxxxxxxxx"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Kode Referral (Opsional)
              </label>
              <input
                type="text"
                name="referralCode"
                value={formData.referralCode}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface border border-surface-lighter rounded-xl text-ink placeholder-muted focus:ring-2 focus:ring-brand/50 focus:border-transparent outline-none transition-all"
                placeholder="Kode referral upline"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Kata Sandi
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface border border-surface-lighter rounded-xl text-ink placeholder-muted focus:ring-2 focus:ring-brand/50 focus:border-transparent outline-none transition-all"
                placeholder="Minimal 8 karakter"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Konfirmasi Kata Sandi
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface border border-surface-lighter rounded-xl text-ink placeholder-muted focus:ring-2 focus:ring-brand/50 focus:border-transparent outline-none transition-all"
                placeholder="Ulangi kata sandi"
                required
              />
            </div>
            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-brand to-brand-dark hover:from-brand-dark hover:to-brand text-white py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand/30 hover:shadow-brand/40 hover:-translate-y-0.5"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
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
                  Mendaftar...
                </span>
              ) : (
                "Daftar"
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted">
              Sudah punya akun?{" "}
              <Link
                href="/login"
                className="text-brand font-semibold hover:text-brand-light transition-colors"
              >
                Masuk
              </Link>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
