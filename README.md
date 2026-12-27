# POS Minimarket Frontend

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7.1.2-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4.6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/Status-In_Development-059669)

Sistem Point of Sale dan Manajemen Inventori Minimarket Berbasis Web.

## Tentang Proyek

POS Minimarket merupakan aplikasi berbasis web yang dirancang untuk membantu
pengelolaan transaksi penjualan, persediaan barang, shift kasir, dan laporan
operasional minimarket.

Repository ini berisi aplikasi Frontend yang dikembangkan secara terpisah
dari Backend menggunakan React, TypeScript, Vite, dan Tailwind CSS.

Komunikasi dengan Backend Laravel direncanakan menggunakan REST API melalui
Axios dengan format pertukaran data JSON.

Proyek dikembangkan sebagai bagian dari Proyek 3 Program Studi D4 Teknik
Informatika, Universitas Logistik dan Bisnis Internasional (ULBI).

## Status Pengembangan

| Komponen               | Status                        |
| ---------------------- | ----------------------------- |
| PRD Baseline           | v2.2                          |
| Change Request         | CR-001 Approved               |
| Project Planning       | Completed with Open Decisions |
| Frontend Project Setup | In Progress                   |
| Frontend Architecture  | Feature-Based                 |
| OpenAPI Contract       | Draft                         |
| Payment API Contract   | Draft                         |
| Backend Integration    | Not Tested                    |
| UAT                    | Not Run                       |
| Production Deployment  | Not Started                   |

Source code saat ini masih berada pada tahap Project Setup dan belum
menyediakan seluruh fitur bisnis yang direncanakan.

## Ruang Lingkup Proyek

Ruang lingkup berdasarkan PRD v2.2 dan CR-001:

- 21 Functional Requirements prioritas P0.
- 10 Functional Requirements prioritas P1.
- 8 Non-functional Requirements.
- 13 skenario UAT wajib P0.
- Pembayaran Cash dan QRIS sebagai kebutuhan P0.

### Role Pengguna

#### Admin

- Dashboard operasional.
- Pengelolaan produk, kategori, satuan, dan supplier.
- Pengelolaan penerimaan barang dan persediaan.
- Pemantauan mutasi stok.
- Riwayat transaksi dan shift.
- Laporan penjualan.

#### Kasir

- Pembukaan dan penutupan shift.
- Pencarian produk dan barcode.
- Pengelolaan keranjang belanja.
- Transaksi pembayaran Cash dan QRIS.
- Pencetakan struk.
- Riwayat transaksi dan shift sesuai hak akses.

Daftar tersebut merupakan target pengembangan, bukan klaim bahwa semua fitur
telah tersedia.

## Technology Stack

### Frontend

| Technology   | Version | Description                       |
| ------------ | ------- | --------------------------------- |
| React        | 19.3.1  | UI library                        |
| React DOM    | 19.3.1  | React DOM renderer                |
| TypeScript   | 7.1.2   | Static type checking              |
| Vite         | 8.4.6   | Development server dan build tool |
| Tailwind CSS | 4.3.5   | Utility-first CSS framework       |
| React Router | 8.5.5   | Client-side routing               |
| Axios        | 1.23.0  | HTTP client                       |

### Development Tools

| Technology | Version          |
| ---------- | ---------------- |
| Node.js    | 26.14.0          |
| npm        | 11.21.3          |
| ESLint     | 10.17.0          |
| Prettier   | 3.10.3           |
| Git        | 2.56.1.windows.2 |

Versi di atas merupakan baseline environment dan dependency yang telah
diverifikasi selama Project Setup.

## System Architecture

```text
React Frontend
      |
      | Axios / REST API / JSON
      |
Laravel Backend
      |
      | Database Access
      |
MySQL Database
```

Frontend tidak mengakses database secara langsung.

Backend bertanggung jawab terhadap autentikasi, otorisasi, validasi transaksi,
pengelolaan stok, perhitungan nominal, penyimpanan data, dan verifikasi
pembayaran.

Frontend bertanggung jawab terhadap tampilan, interaksi pengguna, navigasi,
pengelolaan state, dan komunikasi dengan API Backend.

## Project Structure

Proyek menggunakan pendekatan Feature-Based Architecture untuk memisahkan
source code berdasarkan tanggung jawab dan modul bisnis.

```text
POS-Minimarket-Frontend/
├── .vscode/
├── docs/
├── public/
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── inventory/
│   │   ├── master-data/
│   │   ├── pos/
│   │   ├── reports/
│   │   └── shifts/
│   ├── lib/
│   │   └── api/
│   ├── mocks/
│   ├── routes/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── tests/
├── .env.example
├── .gitignore
├── .prettierignore
├── .prettierrc.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

### Directory Responsibilities

| Directory  | Responsibility                                |
| ---------- | --------------------------------------------- |
| app        | Konfigurasi utama aplikasi dan providers      |
| assets     | Gambar, logo, dan aset visual                 |
| components | Komponen UI dan layout reusable               |
| features   | Modul bisnis aplikasi                         |
| lib/api    | API client dan konfigurasi komunikasi Backend |
| mocks      | Fixture dan data simulasi development         |
| routes     | Routing dan route guards                      |
| styles     | Styling global, tema, dan design tokens       |
| types      | Deklarasi tipe data bersama                   |
| tests      | Pengujian Frontend                            |
| docs       | Dokumentasi teknis proyek                     |

Sebagian folder masih merupakan fondasi arsitektur dan akan diisi pada phase
pengembangan berikutnya.

## Getting Started

Panduan berikut menggunakan Windows PowerShell dan Visual Studio Code.

### Prerequisites

Pastikan development environment telah memiliki:

- Node.js yang kompatibel dengan dependency proyek.
- npm.
- Git.
- Visual Studio Code.
- Browser modern seperti Google Chrome.

Environment yang telah diverifikasi menggunakan Windows 11, Node.js 26.14.0,
dan npm 11.21.3.

### Clone Repository

Setelah source code dipublikasikan ke GitHub, jalankan:

```powershell
git clone https://github.com/rayhanhamdan/POS-Minimarket-Frontend.git

Set-Location POS-Minimarket-Frontend
```

### Install Dependencies

Gunakan lockfile untuk melakukan instalasi dependency:

```powershell
npm.cmd ci
```

### Configure Environment

Salin template environment apabila konfigurasi lokal belum tersedia:

```powershell
if (-not (Test-Path ".env.development.local")) {
    Copy-Item ".env.example" ".env.development.local"
}
```

### Run Development Server

```powershell
npm.cmd run dev -- --host 127.0.0.1
```

Buka URL yang ditampilkan oleh Vite pada terminal.

URL default yang digunakan selama pengembangan adalah:

```text
http://127.0.0.1:5173/
```

### Production Build

```powershell
npm.cmd run build
```

Hasil build disimpan pada direktori `dist`.

Untuk melihat hasil build secara lokal:

```powershell
npm.cmd run preview
```

## Environment Configuration

Konfigurasi environment dikelola menggunakan file environment Vite.

| Variable          | Description                               |
| ----------------- | ----------------------------------------- |
| VITE_API_BASE_URL | Base URL REST API Backend                 |
| VITE_API_MODE     | Rencana pemilihan mode API mock atau real |

Contoh konfigurasi development:

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
VITE_API_MODE=mock
```

Alamat tersebut merupakan contoh API lokal. URL staging dan production akan
ditetapkan setelah menerima handoff resmi dari Backend Developer.

Konfigurasi mode tersedia, tetapi mekanisme pemilihan API mock dan real belum
diimplementasikan pada API client aplikasi.

### Environment Security

- Jangan menyimpan secret pada variabel dengan prefix VITE_.
- Jangan mengunggah file environment lokal ke GitHub.
- Gunakan file .env.example sebagai template tanpa credential.
- Jangan menyimpan password database, token autentikasi, Laravel APP_KEY,
  atau Midtrans Server Key pada source code Frontend.
- URL Backend harus melalui konfigurasi environment.

## Available Scripts

| Command                  | Description                                     |
| ------------------------ | ----------------------------------------------- |
| npm.cmd run dev          | Menjalankan development server                  |
| npm.cmd run build        | Type checking dan production build              |
| npm.cmd run preview      | Menampilkan hasil production build secara lokal |
| npm.cmd run lint         | Pemeriksaan linting JavaScript                  |
| npm.cmd run typecheck    | Pemeriksaan tipe TypeScript                     |
| npm.cmd run format       | Formatting source code                          |
| npm.cmd run format:check | Verifikasi konsistensi formatting               |

Penggunaan npm.cmd direkomendasikan pada environment Windows PowerShell
proyek ini tanpa mengubah execution policy.

## Coding Standards

Proyek menggunakan standar berikut:

- Feature-Based Architecture.
- TypeScript untuk static type checking.
- ESLint Flat Config untuk JavaScript.
- Prettier untuk code formatting.
- Indentasi menggunakan dua spasi.
- Single quotes untuk JavaScript dan TypeScript.
- PascalCase untuk nama React component.
- Kebab-case untuk nama folder modul.
- Komentar singkat dalam bahasa Indonesia pada bagian penting.

### Technical Decision FE-TD-001

Linting TypeScript dan React Hooks pada file TSX ditunda karena versi
typescript-eslint yang diperiksa belum kompatibel dengan TypeScript 7.1.2.

Mitigasi sementara menggunakan TypeScript Compiler dan Prettier, sementara
ESLint tetap digunakan untuk JavaScript.

Status keputusan: Open with Approved Mitigation.

## UI/UX Guidelines

Desain Frontend direncanakan menggunakan konsep:

- Clean Minimalist.
- Emerald dan Slate sebagai warna utama.
- Light Mode dan Dark Mode.
- Responsive layout.
- Sidebar yang dapat diciutkan.
- Komponen UI reusable.
- Loading, empty, error, dan success states.
- Navigasi yang mendukung aksesibilitas.

Design System lengkap akan diimplementasikan pada phase F03.

## Git Workflow

Strategi branching yang disepakati:

| Branch    | Description                   |
| --------- | ----------------------------- |
| main      | Branch stabil untuk release   |
| develop   | Branch integrasi pengembangan |
| feature/* | Branch pengembangan fitur     |

Contoh penamaan feature branch:

```text
feature/authentication
feature/master-data
feature/inventory
feature/pos
```

Pengembangan mengikuti roadmap dan integration gate yang telah disepakati
oleh Frontend dan Backend Developer.

## Testing

Pemeriksaan awal yang telah dilakukan selama Project Setup:

- React runtime smoke testing.
- Tailwind CSS smoke testing.
- React Router navigation testing.
- Axios local JSON request testing.
- ESLint JavaScript checking.
- TypeScript type checking.
- Prettier formatting verification.
- Production build verification.
- Folder dan file existence verification.
- Environment loading dan production isolation testing.

Pengujian Axios menggunakan file JSON lokal tidak dianggap sebagai pengujian
integrasi Backend.

Automated unit testing modul bisnis, end-to-end integration testing, dan
User Acceptance Testing belum dilakukan.

## Backend Integration

Frontend direncanakan menggunakan Laravel REST API dengan ketentuan awal:

- API prefix: /api/v1.
- JSON response envelope.
- Laravel Sanctum Bearer Token untuk MVP.
- Token disimpan di memori browser.
- Username dan password untuk autentikasi.
- Idempotency-Key untuk transaksi yang relevan.
- Backend sebagai sumber kebenaran stok dan nominal transaksi.

OpenAPI Contract dan Payment API Contract masih berstatus Draft.

Implementasi endpoint, payload, status pembayaran, dan validasi mengikuti
kontrak yang disepakati bersama Backend Developer.

### Payment Gateway

Pembayaran Cash dan QRIS merupakan kebutuhan P0 berdasarkan CR-001.

Midtrans merupakan kandidat payment gateway, dengan Sandbox sebagai
environment awal.

Pemilihan metode integrasi, webhook, payment status, dan recovery pembayaran
masih mengikuti decision gate Backend dan kontrak bersama.

Frontend tidak menentukan keberhasilan pembayaran secara mandiri.

## Deployment

| Component       | Platform         | Status                 |
| --------------- | ---------------- | ---------------------- |
| Frontend        | Vercel           | Planned                |
| Backend         | Railway          | Candidate              |
| Database        | MySQL            | Backend Responsibility |
| Payment Gateway | Midtrans Sandbox | Candidate / Planned    |

Deployment Frontend direncanakan pada phase F10 setelah persyaratan integrasi,
pengujian, dan release acceptance terpenuhi.

## Development Team

| Name                     | Role               |
| ------------------------ | ------------------ |
| Mochhammad Raihan Hamdan | Frontend Developer |
| Samshi Yudha Pratama     | Backend Developer  |

Universitas Logistik dan Bisnis Internasional

Program Studi D4 Teknik Informatika

Proyek 3
