"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const features = [
  {
    title: "Sistem Offline-First",
    desc: "Hotspot tetap berjalan 100% menggunakan router MikroTik lokal meski server pusat down.",
    icon: "⚡",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Komisi Otomatis",
    desc: "Pembagian hasil transparan: 94% Owner, 4% Admin, 1% Vendor, 1% Referral via QRIS.",
    icon: "💰",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Referral Recurring",
    desc: "Undang mitra baru, dapatkan komisi berulang dari setiap transaksi mereka selamanya.",
    icon: "🔗",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

const stats = [
  { value: "99.9%", label: "Uptime Hotspot" },
  { value: "94%", label: "Komisi untuk Owner" },
  { value: "24/7", label: "Monitoring Router" },
  { value: "500+", label: "Owner Terdaftar" },
];

export default function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-ink overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-surface-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/25">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2h-4m3 0v-2m3 2h-4m3 0v-2m3 2h-4m3 0v2M3 17V7a2 2 0 012-2h14a2 2 0 012 2v10M3 17h18M3 17a2 2 0 002 2h14a2 2 0 002-2" />
                </svg>
              </div>
              <div>
                <span className="font-bold text-xl text-ink">Wifihave</span>
                <span className="text-xs text-muted block">Serylogo</span>
              </div>
            </Link>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-muted hover:text-ink px-4 py-2 font-medium transition-colors hidden sm:block">
                Login
              </Link>
              <Link href="/register" className="bg-brand hover:bg-brand-dark text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-brand/25">
                Daftar
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="min-h-screen flex items-center pt-16 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className={`transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}>
                <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 text-brand-light px-4 py-2 rounded-lg text-sm font-medium mb-6">
                  <span className="w-2 h-2 bg-brand rounded-full"></span>
                  Platform Voucher WiFi #1 Indonesia
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6 text-ink">
                  Platform Voucher WiFi
                  <br />
                  <span className="text-brand-light">Terpercaya</span>
                </h1>
                
                <p className="text-lg text-muted mb-8 max-w-lg leading-relaxed">
                  Kelola hotspot MikroTik Anda dengan sistem offline-first. Tetap berjalan meski server pusat down. Komisi otomatis & referral system.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/register" className="bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-brand/30 flex items-center justify-center gap-2">
                    Mulai Sekarang
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <Link href="#fitur" className="border border-surface-lighter text-muted hover:text-ink hover:border-ink/30 px-8 py-4 rounded-xl font-semibold text-lg transition-all text-center hover:bg-surface-light/50">
                    Pelajari Lebih
                  </Link>
                </div>

                <div className="flex items-center gap-6 mt-12">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-brand border-2 border-surface flex items-center justify-center text-sm font-bold">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-muted mt-0.5">4.9/5 dari 500+ owner</p>
                  </div>
                </div>
              </div>

              {/* Hero Visual */}
              <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100" : "opacity-0"}`}>
                <div className="relative w-full max-w-md mx-auto">
                  {/* Main Card */}
                  <div className="bg-surface-light border border-surface-lighter rounded-2xl p-8 text-center shadow-2xl">
                    <div className="text-5xl mb-4">📶</div>
                    <p className="text-ink font-bold text-xl">Hotspot</p>
                    <p className="text-muted text-sm">Online</p>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      <span className="text-green-400 text-sm">Live</span>
                    </div>
                  </div>

                  {/* Floating Cards - Positioned with margin instead of absolute */}
                  <div className="absolute top-0 right-0 bg-surface-light border border-surface-lighter rounded-xl p-4 shadow-xl -translate-y-4 translate-x-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">💰</span>
                      </div>
                      <div>
                        <p className="text-ink font-semibold text-sm">Rp 1.250.000</p>
                        <p className="text-muted text-xs">Komisi Owner</p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 bg-surface-light border border-surface-lighter rounded-xl p-4 shadow-xl translate-y-4 -translate-x-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">📊</span>
                      </div>
                      <div>
                        <p className="text-ink font-semibold text-sm">+12 Owner</p>
                        <p className="text-muted text-xs">Minggu ini</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-surface-light/30 border-y border-surface-lighter">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={stat.label} className={`text-center transition-all duration-500 ${visible ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: `${i * 100}ms` }}>
                  <p className="text-3xl sm:text-4xl font-black text-ink">{stat.value}</p>
                  <p className="text-sm text-muted mt-2 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="fitur" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
              <h2 className="text-3xl sm:text-4xl font-black mb-4 text-ink">Fitur Unggulan</h2>
              <p className="text-muted max-w-2xl mx-auto">
                Dibangun untuk pemilik hotspot WiFi yang mengutamakan kestabilan dan pertumbuhan bisnis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <div key={feature.title} className={`group bg-surface-light border border-surface-lighter rounded-2xl p-6 hover:border-brand/30 transition-all duration-300 hover:shadow-lg hover:shadow-brand/5 ${visible ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: `${i * 150}ms` }}>
                  <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform`}>
                    <span className={feature.color}>{feature.icon}</span>
                  </div>
                  <h3 className="text-lg font-bold text-ink mb-2">{feature.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-surface-light/30 border-y border-surface-lighter">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-center mb-12 transition-all duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
              <h2 className="text-3xl sm:text-4xl font-black mb-4 text-ink">Cara Kerja</h2>
              <p className="text-muted">3 langkah mudah mulai jualan voucher WiFi</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Daftar & Daftarkan Router", desc: "Daftar sebagai owner dan tambahkan router MikroTik Anda" },
                { step: "02", title: "Buat Paket & Voucher", desc: "Buat paket internet dengan harga dan durasi yang Anda tentukan" },
                { step: "03", title: "Terima Pembayaran", desc: "Customer scan QRIS, sistem otomatis bagi komisi 94-4-1-1" },
              ].map((item, i) => (
                <div key={item.step} className={`relative pt-6 pl-12 transition-all duration-500 ${visible ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: `${i * 150}ms` }}>
                  <div className="text-6xl font-black text-surface-lighter absolute -top-2 -left-2 select-none">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-ink mb-2 relative">{item.title}</h3>
                  <p className="text-muted text-sm relative">{item.desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 text-surface-lighter text-xl">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4">
            <div className={`relative bg-brand/10 border border-brand/20 rounded-2xl p-10 text-center transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}>
              <h2 className="text-2xl sm:text-4xl font-black mb-4 text-ink">
                Siap Mengembangkan
                <br />
                <span className="text-brand-light">Bisnis WiFi Anda?</span>
              </h2>
              <p className="text-muted mb-8 max-w-xl mx-auto">
                Bergabung dengan ratusan owner hotspot yang sudah merasakan kemudahan manajemen voucher otomatis.
              </p>
              <Link href="/register" className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-brand/30">
                Daftar Sekarang — Gratis
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-light border-t border-surface-lighter py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2h-4m3 0v-2m3 2h-4m3 0v-2m3 2h-4m3 0v2M3 17V7a2 2 0 012-2h14a2 2 0 012 2v10M3 17h18M3 17a2 2 0 002 2h14a2 2 0 002-2" />
              </svg>
            </div>
            <span className="font-bold text-ink">Wifihave Serylogo</span>
          </div>
          <p className="text-sm text-muted">Founder & Owner: Sery Logo</p>
          <p className="text-sm text-muted/50 mt-2">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
