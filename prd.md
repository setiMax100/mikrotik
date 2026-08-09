# PRD — Project Requirements Document

## 1. Overview

**Nama Proyek:** Wifihave Serylogo  
**Founder & Owner:** Sery Logo  

### Background
Berdasarkan file referensi `Topologi_Platform_Voucher_WiFi.pdf`, sistem ini adalah sebuah platform SaaS (*Software as a Service*) untuk manajemen penjualan voucher WiFi. Platform ini menghubungkan sistem pusat (SaaS) dengan *router* MikroTik milik masing-masing mitra (owner) yang tersebar di berbagai lokasi.

### Existing Problems
1. Ketergantungan penuh pada server pusat (SaaS). Jika server pusat *down* atau kehilangan koneksi internet, manajemen *hotspot* di lokasi mitra seringkali ikut lumpuh.
2. Kurangnya motivasi bagi mitra untuk berekspansi dan mengajak mitra lain bergabung.
3. Sulitnya melacak pembagian hasil yang transparan antara pemilik jaringan, penyedia SaaS, dan vendor pengembang.

### Business Goals & Main Objectives
1. **Kepemilikan Mutlak:** Memastikan seluruh aset digital, infrastruktur, dan akses utama sistem terkunci pada entitas pemilik (Sery Logo).
2. **Resiliensi (Sistem Offline):** Memastikan *hotspot* lokal tetap berjalan 100% menggunakan kapabilitas *local router* (MikroTik) meskipun server pusat mengalami gangguan (*downtime*).
3. **Pertumbuhan Eksponensial:** Mengimplementasikan sistem *Referral* dengan skema *recurring commission* untuk mempercepat akuisisi mitra baru.
4. **Otomasi Distribusi Pendapatan:** Mengotomatiskan pembagian komisi 94% (Owner), 4% (Admin Pusat), 1% (Vendor), dan 1% (Referral) dari setiap transaksi via QRIS.

### Target Users
1. **Super Admin (Owner):** Pemilik utama platform (Sery Logo).
2. **Vendor / Developer:** Pihak ketiga yang melakukan *maintenance* teknis (memiliki akses terbatas, tidak dapat mengubah kepemilikan).
3. **Owner / Mitra:** Pemilik *router* MikroTik di berbagai lokasi yang menjual voucher internet.
4. **Customer / User:** Pengguna akhir yang membeli voucher internet.

---

## 2. Requirements

### Business Requirements
*   **Kepemilikan Akun Utama:** Seluruh akun kritikal (Super Admin, Domain, Cloud/VPS, Payment Gateway, WhatsApp API, Email Service) **WAJIB** didaftarkan dan dikunci menggunakan:
    *   WhatsApp: `0853-5452-7777`
    *   Email: `wifihaveserylogo@gmail.com`
*   **Skema Komisi Transaksi (Total 100%):**
    *   **94%** dialokasikan ke Wallet Owner (Pemilik Hotspot).
    *   **4%** dialokasikan ke Wallet Admin Pusat (Operasional, Server, Wifihave).
    *   **1%** dialokasikan ke Wallet Vendor/Developer (Sesuai kesepakatan).
    *   **1%** dialokasikan ke Wallet Referral (Upline dari Owner, bersifat *recurring*). *Catatan: Jika Owner mendaftar tanpa kode referral, komisi 1% ini masuk ke Admin Pusat.*
*   **Branding & UI Constraint:** Bagian *footer* dari seluruh antarmuka (Website Publik, Dashboard Admin, Dashboard Owner, Halaman Login) **WAJIB** mencantumkan teks:
    > Wifihave Serylogo
    > *Founder & Owner: Sery Logo*

### Functional Requirements
*   **Modul Autentikasi:** Login via Email & Password, dengan fitur pemulihan kata sandi (OTP/Link ke Email utama).
*   **Modul Manajemen MikroTik:** Sistem harus bisa berkomunikasi dengan MikroTik via API (*RouterOS API*) untuk `create`, `read`, `update`, `delete` user voucher dan *profile* (paket).
*   **Sistem Offline-First (Sinkronisasi):** MikroTik harus dikonfigurasi untuk menyimpan *database* voucher lokal. Saat server pusat mati, pelanggan lama tetap bisa internetan, dan pelanggan baru bisa login menggunakan voucher fisik/pre-generate yang ada di *database* MikroTik. Saat server *online* kembali, script di MikroTik (atau *polling* dari server) otomatis mensinkronisasi data penggunaan dan status transaksi.
*   **Modul Pembayaran:** Integrasi Payment Gateway untuk QRIS dinamis.
*   **Modul Wallet & Withdrawal:** Pencatatan saldo otomatis. Minimum penarikan (WD) untuk komisi Referral adalah Rp 50.000.
*   **Modul Notifikasi:** Menggunakan WhatsApp API (*Unofficial/Official*) untuk mengirim pesan sukses pembelian, notifikasi komisi, dan status *router* (Online/Offline).

### Non-Functional Requirements
*   **High Availability:** Database pusat harus memiliki *backup* harian.
*   **Data Consistency:** Transaksi uang dan pembagian persentase komisi harus menggunakan *database transaction* (ACID) agar tidak ada dana yang hilang jika proses gagal di tengah jalan.
*   **Security:** Kredensial MikroTik (IP, Username, Password, Port) milik Owner harus dienkripsi (misal: AES-256-CBC) di database pusat.

---

## 3. Core Features

### Phase 1: MVP & Core Operations (Prioritas: High)
*   **Super Admin & Admin Dashboard:**
    *   Manajemen *Approval* / *Reject* / *Suspend* akun Owner.
    *   Laporan transaksi (Harian, Bulanan, Tahunan).
    *   Monitoring *Live Status Router* (Ping/API Check).
    *   Manajemen Persentase Komisi (Hardcoded default: 94, 4, 1, 1).
    *   Wallet Admin & Approval Withdrawal Owner/Referral.
*   **Owner Dashboard:**
    *   Manajemen Data Router (IP, User, Pass).
    *   Manajemen Paket Harga & Durasi Voucher.
    *   Generate Kode Referral & Cek Komisi Referral.
    *   Wallet Owner (Riwayat Transaksi, Mutasi, Request WD).
*   **Voucher Engine & Payment:**
    *   Integrasi QRIS Dinamis.
    *   Otomatis injeksi *User* & *Password* ke MikroTik via API setelah QRIS dibayar.
*   **Offline Mode & Synchronization Engine:**
    *   *Cronjob* / Scheduler untuk sinkronisasi data *offline* ke *online*.
    *   *Pre-generate* voucher fisik sebagai *backup* saat server pusat mati.
*   **WhatsApp Notification Engine:**
    *   Notif sukses bayar (ke Customer).
    *   Notif komisi & mutasi (ke Owner).

### Phase 2: Mobility (Prioritas: Medium)
*   **Aplikasi Android (APK/PlayStore):**
    *   Aplikasi khusus untuk Owner memantau jaringan, melihat laporan, dan *request withdrawal* dari HP.
    *   Fitur *Push Notification* (FCM).

### Phase 3: Ecosystem Expansion (Prioritas: Low)
*   **Aplikasi iOS (App Store):**
    *   Versi iOS dari aplikasi Owner.
*   **Ekspansi Pembayaran:**
    *   Penambahan E-Wallet (OVO, GoPay, Dana) dan Virtual Account (BCA, Mandiri, dll).

---

## 4. User Flow

### 4.1 Flow Customer Membeli Voucher
1. Customer terhubung ke sinyal WiFi (SSID) milik Owner.
2. Muncul *Captive Portal* (Halaman Login Wifihave Serylogo).
3. Customer memilih paket internet yang tersedia (ditarik dari DB/MikroTik lokal).
4. Customer memilih metode bayar QRIS.
5. Sistem menampilkan QRIS di layar.
6. Customer scan QRIS dan bayar.
7. Payment Gateway mengirim *Webhook* sukses ke Server Pusat.
8. Server Pusat menghitung komisi (94-4-1-1) dan mencatat mutasi *Wallet*.
9. Server Pusat mengirim perintah ke MikroTik Owner untuk mengaktifkan akses internet *Customer* (MAC Address Binding atau Auto-Login).
10. Customer menerima notifikasi sukses di layar dan via WA, lalu bisa langsung berselancar.

### 4.2 Flow Ketahanan Sistem (Offline Mode)
1. Listrik mati di Data Center Server Pusat (Server SaaS Down).
2. Jaringan WiFi di lokasi Owner tetap menyala (listrik lokal aman).
3. Customer yang sudah login *tidak terputus* karena *session* di-manage oleh *Radius/Hotspot* lokal MikroTik.
4. Jika ada Customer baru ingin beli, mereka bisa membeli *Voucher Fisik* (yang sudah di *pre-generate* oleh Owner sebelumnya dan tersimpan di memori MikroTik).
5. Server Pusat kembali menyala.
6. MikroTik mengirim log penggunaan dan *login voucher fisik* ke Server Pusat via script/API lokal.
7. Database tersinkronisasi kembali tanpa *data loss*.

### 4.3 Flow Referral & Pencairan
1. Owner B mendaftar menggunakan Kode Referral milik Owner A.
2. Admin menyetujui (Approve) pendaftaran Owner B.
3. Customer membeli voucher di lokasi Owner B seharga Rp 10.000.
4. Sistem membagi: Rp 9.400 (Owner B), Rp 400 (Admin Pusat), Rp 100 (Vendor), Rp 100 (Referral Owner A).
5. Saldo komisi Referral Owner A mencapai Rp 51.000.
6. Owner A klik "Tarik Saldo" (Minimal Rp 50.000).
7. Admin menyetujui, dana ditransfer ke rekening Owner A, saldo terpotong.

---

## 5. Architecture

Sistem menggunakan arsitektur berbasis *Microservices-ready Monolith* (Modular Monolith) dengan antarmuka API sentral.

*   **Frontend Web:** Next.js (SSG/SSR) untuk Landing Page & Dashboard.
*   **Backend API:** Node.js (NestJS) atau Laravel 11. Sangat cocok untuk *Queue* dan interaksi jaringan tingkat rendah dengan MikroTik (RouterOS API).
*   **Database:** PostgreSQL (Mendukung transaksi finansial yang ketat).
*   **Cache & Queue:** Redis (Untuk antrian pesan WhatsApp, *Webhook* QRIS, dan API pemanggilan MikroTik agar tidak membebani memori).
*   **MikroTik (Edge Node):** Bertindak sebagai *Local Server* pengatur *bandwidth* dan sesi *user* (Hotspot Server/User Manager lokal).

### Arsitektur Flowchart (Mermaid)

```mermaid
graph TD
    subgraph "External Services"
        PG[Payment Gateway - QRIS]
        WA[WhatsApp API]
    end

    subgraph "Central SaaS (Wifihave Serylogo)"
        FE[Frontend Next.js]
        BE[Backend API Laravel/NestJS]
        DB[(PostgreSQL)]
        Redis[(Redis Cache/Queue)]
        
        FE <-->|REST API| BE
        BE <-->|Read/Write| DB
        BE <-->|Queue Jobs| Redis
    end

    subgraph "Edge Node (Mitra/Owner)"
        MK[MikroTik Router]
        CP[Captive Portal]
        Client[End User/Customer]
        
        Client -->|Connect WiFi| CP
        CP -->|Request Internet| MK
    end

    BE <-->|Webhook/Status| PG
    BE -->|Send Message| WA
    
    MK <-->|RouterOS API / Sync Script| BE
    CP <-->|Fetch Package & QRIS| BE

```

---

## 6. Database Schema

### Tabel Utama:

1. **`users`** (Menyimpan data otentikasi)
* ID (PK), Name, Email (UK), Password, Phone (UK), Role (superadmin, admin, vendor, owner), Upline_ID (FK to users), Referral_Code (UK).


2. **`routers`** (Menyimpan kredensial MikroTik per Owner)
* ID (PK), Owner_ID (FK), Router_Name, IP_Address, API_Port, Username, Password (Encrypted), Status (online/offline).


3. **`packages`** (Paket harga internet)
* ID (PK), Router_ID (FK), Name, Price, Duration_Minutes, Bandwidth_Limit.


4. **`vouchers`** (Voucher internet generated)
* ID (PK), Router_ID (FK), Package_ID (FK), Username (Voucher Code), Password, Status (unused, active, expired).


5. **`transactions`** (Pencatatan pembelian QRIS)
* ID (PK), Voucher_ID (FK), Invoice_Number, Amount, Payment_Method, Status (pending, success, failed), Created_At.


6. **`wallets`** (Penyimpanan saldo pengguna)
* ID (PK), User_ID (FK), Wallet_Type (primary, referral), Balance, Updated_At.


7. **`wallet_mutations`** (Mutasi keluar masuk saldo)
* ID (PK), Wallet_ID (FK), Transaction_ID (FK nullable), Amount, Type (credit, debit), Description (e.g., "Komisi Referral dari INV-001", "Withdrawal").



### Entity Relationship Diagram (Mermaid)

```mermaid
erDiagram
    USERS ||--o{ ROUTERS : owns
    USERS ||--o{ WALLETS : has
    USERS ||--o{ USERS : "referred by (upline)"
    ROUTERS ||--o{ PACKAGES : provides
    ROUTERS ||--o{ VOUCHERS : stores
    PACKAGES ||--o{ VOUCHERS : defines
    VOUCHERS ||--o{ TRANSACTIONS : paid_via
    WALLETS ||--o{ WALLET_MUTATIONS : logs
    TRANSACTIONS ||--o{ WALLET_MUTATIONS : triggers

    USERS {
        uuid id PK
        string email "wifihaveserylogo@gmail.com for SuperAdmin"
        string phone "085354527777 for SuperAdmin"
        enum role
        uuid upline_id FK
    }
    TRANSACTIONS {
        uuid id PK
        decimal amount
        enum status
    }
    WALLET_MUTATIONS {
        uuid id PK
        decimal amount
        enum type "credit, debit"
    }

```

---

## 7. Tech Stack

Pemilihan teknologi difokuskan pada skalabilitas tinggi, kemudahan mendapatkan talenta developer, dan keandalan operasional (*enterprise-grade*).

* **Frontend:** `Next.js` (React)
* *Why:* Mendukung Server-Side Rendering (SSR) untuk kecepatan muat yang tinggi, sangat baik untuk SEO *Landing Page*, dan memiliki ekosistem UI yang sangat matang.


* **Backend:** `Laravel 11` (PHP) atau `NestJS` (Node.js)
* *Why:* Laravel memiliki fitur *Job/Queue* bawaan (Laravel Horizon) yang sangat kuat untuk menangani antrian *API request* ke ribuan MikroTik tanpa membuat server *hang*. ORM bawaannya (Eloquent) sangat aman dari SQL Injection.


* **Database:** `PostgreSQL`
* *Why:* Tingkat kepatuhan ACID (Atomicity, Consistency, Isolation, Durability) sangat tinggi. Wajib digunakan untuk sistem yang membagi komisi (Wallet) guna menghindari anomali data/saldo ganda (Race Condition).


* **Cache & Message Broker:** `Redis`
* *Why:* Untuk menyimpan sementara *session* user dan menjadi *broker* untuk *Queue* notifikasi WhatsApp agar tidak *blocking* pada proses utama.


* **Payment Gateway:** `Midtrans` atau `Xendit`
* *Why:* Keduanya mendukung integrasi API QRIS Dinamis terbaik di Indonesia dengan waktu *settlement* yang terukur.


* **Infrastruktur & Cloud:** `VPS Linux (Ubuntu)` (DigitalOcean / AWS / IDCloudHost)
* *Why:* Memberikan kontrol penuh atas server (Root Access). Wajib didaftarkan menggunakan email Sery Logo.



---

## 8. API Design

### Standarisasi

* **Base URL:** `https://api.wifihaveserylogo.com/v1`
* **Auth:** Bearer Token (JWT)
* **Format:** JSON

### Endpoints Utama

* `POST /auth/login` (Autentikasi semua *role*)
* `GET /admin/dashboard/stats` (Mendapatkan statistik terpusat - Role: Admin)
* `POST /owner/routers` (Mendaftarkan/Integrasi MikroTik baru - Role: Owner)
* `GET /owner/wallets/mutations` (Melihat mutasi saldo komisi - Role: Owner)
* `POST /transactions/qris/webhook` (Callback Endpoint untuk Midtrans/Xendit - Publik)
* **MikroTik Sync Engine (Crucial):**
* `POST /mikrotik/sync/offline-logs` (Endpoint bagi router untuk membuang data saat ia kembali *online* dari kondisi *offline*).
* `GET /mikrotik/status/:router_id` (Ping check status *router*).



### Response Convention

```json
{
  "meta": {
    "code": 200,
    "status": "success",
    "message": "Transaksi berhasil disinkronisasi."
  },
  "data": { ... }
}

```

---

## 9. Folder Structure

Diasumsikan menggunakan arsitektur Modular/DDD pada Backend.

```text
/
├── .env.example
├── app/
│   ├── Http/
│   │   ├── Controllers/       # Menangani Request/Response HTTP
│   │   ├── Middleware/        # Cek Role (Admin/Owner), Validasi JWT
│   │   └── Requests/          # Validasi Form Input
│   ├── Modules/               # Domain Driven Design Logic
│   │   ├── Auth/
│   │   ├── MikroTik/          # Integrasi RouterOS API & Sync Engine
│   │   ├── Transactions/      # Pembayaran & Webhook PG
│   │   ├── Wallet/            # Logika pembagian komisi 94-4-1-1
│   │   └── Notifications/     # Integrasi WA
│   ├── Models/                # Representasi Tabel DB (Eloquent/TypeORM)
│   └── Jobs/                  # Antrian Background (Queue)
├── database/
│   ├── migrations/            # Skema database (Versi kontrol database)
│   └── seeders/               # Data awal (Akun Super Admin Sery Logo)
├── routes/
│   ├── api.php                # Registrasi Endpoints
│   └── web.php
└── tests/                     # Unit & Integration Testing (Wajib untuk kalkulasi komisi)

```

---

## 10. Security

1. **Hardcoded Root Access:** Akun Super Admin `wifihaveserylogo@gmail.com` tidak bisa dihapus (*Non-deletable entity* pada level *database migration*).
2. **Encryption at Rest:** Password MikroTik milik Owner **TIDAK BOLEH** disimpan dalam bentuk *plaintext*. Wajib dienkripsi secara dua arah (Two-way encryption, misal AES-256) menggunakan APP_KEY unik agar sistem bisa membacanya untuk koneksi API, namun aman jika *database* bocor.
3. **Database Transactions (ACID):** Pembagian komisi (94% Owner, 4% Admin, 1% Vendor, 1% Referral) dieksekusi di dalam fungsi `DB::transaction()`. Jika salah satu *wallet* gagal ditambahkan (misal karena *server timeout*), maka seluruh pembagian akan di-*rollback*, sehingga tidak ada saldo *nyangkut*.
4. **Validasi Input:** Seluruh input form dilindungi dari serangan *XSS* dan *SQL Injection*.
5. **Rate Limiting:** Endpoint pembuatan *Voucher* dan *Login* dibatasi (misal: maks 10 request per detik per IP) untuk mencegah *DDoS/Brute Force*.

---

## 11. Performance

1. **Background Processing:** Proses pembuatan voucher di MikroTik (yang terkadang memakan waktu 1-3 detik tergantung koneksi internet *router* di lapangan) harus dilempar ke **Queue/Redis**, sehingga pelanggan langsung melihat QRIS tanpa harus menunggu *loading* pembuatan *user* MikroTik selesai.
2. **Database Indexing:** Kolom `referral_code`, `upline_id`, `router_id`, dan `status` pada transaksi wajib dipasang *Index* agar perhitungan dasbor bulanan (yang menganalisis jutaan baris data) tetap di bawah 0.5 detik.
3. **Caching:** Statistik ringkasan (Total Owner Aktif, Total Penjualan Hari Ini) di-*cache* menggunakan Redis dengan *Time-To-Live* (TTL) 5 menit.

---

## 12. Development Roadmap

* **Discovery & Planning (Minggu 1-2):** Finalisasi infrastruktur Cloud, registrasi domain, pendaftaran Payment Gateway & WA API (Semua atas nama Sery Logo).
* **MVP / Phase 1 Development (Minggu 3-8):**
* Backend CRUD, Integrasi RouterOS API MikroTik.
* Algoritma pembagian Komisi & Referral.
* Dashboard Web Admin & Owner.
* Captive Portal.


* **Alpha Testing (Minggu 9):** Uji coba *dummy transaction* internal. Simulasi cabut kabel internet server untuk menguji **Sistem Offline**.
* **Beta Testing (Minggu 10):** Uji coba pada 2-3 titik *hotspot* lokasi asli milik Owner tahap awal.
* **Production (Minggu 11):** Go Live secara publik.
* **Phase 2 & 3 (Bulan ke-4 dst):** Pengembangan APK Android dan iOS App.

---

## 13. Risks & Mitigation

| Resiko | Kategori | Mitigasi |
| --- | --- | --- |
| **Vendor *Lock-in* / Pengambilalihan** | Bisnis | Perjanjian SPK yang jelas bahwa seluruh aset, *source code*, dan akun adalah hak cipta mutlak Sery Logo. Dev hanya dibayar 1% dari transaksi. |
| **Server Pusat Mati (*Downtime*)** | Teknis | Memastikan skrip sinkronisasi *offline* di MikroTik berfungsi optimal. Menyediakan cetakan *voucher* fisik di setiap gerai. |
| **API Payment Gateway *Delay*** | Operasional | Mengandalkan *Cronjob* untuk mengecek ulang (*Polling*) status pembayaran yang *pending* lebih dari 5 menit. |
| **Koneksi MikroTik Owner Buruk** | Performa | Memberikan notifikasi WA ke Owner otomatis jika API mendeteksi MikroTik mereka putus (*timeout*) selama lebih dari 10 menit. |

---

## 14. Future Improvements

1. **Sistem Loyalti Pengguna (Poin):** Pengguna akhir (*Customer*) yang sering membeli voucher mendapat poin yang bisa ditukar dengan penambahan jam otomatis.
2. **Hardware Provisioning:** Otomatisasi konfigurasi (*Auto-Provisioning*). Owner cukup mencolok MikroTik baru, sistem Wifihave akan me-*remote* dan menyetting konfigurasi *Hotspot* secara otomatis tanpa perlu campur tangan teknisi manusia.
3. **White-Label Dashboard:** Memungkinkan Owner skala besar memiliki *custom domain* dan logo sendiri pada *Captive Portal* mereka (Berbayar ke Admin Pusat).

---