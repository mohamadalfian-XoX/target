# Targetku — Phase 1 (Frontend + Mock Data)

Aplikasi web untuk membuat, mengatur, dan memantau tujuan pribadi. Repo ini berisi **Phase 1 saja**: seluruh tampilan frontend dengan mock data. **Firebase belum dihubungkan** dan data belum disimpan. Phase 2 baru dikerjakan setelah Phase 1 disetujui.

Stack (sesuai PRD): React 18, Vite, TypeScript, Tailwind CSS 3, React Router 6, Lucide React, font Inter (dibundel lewat `@fontsource-variable/inter`).

## Menjalankan

Butuh Node.js 18 atau lebih baru.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # pemeriksaan tipe
npm run build      # build produksi ke folder dist/
```

Tanpa Node di komputer? Lihat bagian "Pratinjau di GitHub Pages" di bawah.

## Halaman

| Rute | Halaman |
|---|---|
| `/` | Dashboard: sapaan, 4 stat card, My Goals (6 kartu), Recent Activity |
| `/goals` | My Goals: grid semua folder |
| `/goals/:folderId` | Folder Detail: cover, ringkasan progres, filter, sorting, daftar tugas |
| `/tasks` | All Tasks |
| `/completed` | Completed Tasks |
| `/settings` | Settings: tema, backup/restore, reset data |

Navigasi: sidebar di desktop (Settings di bawah), bottom navigation 5 item di mobile.
Folder di database/PRD disebut **folder**; di tampilan disebut **Goal**.

### Meninjau state loading, empty, dan error

Tanpa tombol tambahan, cukup tambahkan parameter di URL:

- `/goals?state=empty`, `/goals?state=loading`, `/goals?state=error`
- berlaku juga di `/`, `/tasks`, `/completed`, dan `/goals/f-olahraga`
- goal yang tidak ada: `/goals/apa-saja` (halaman "Goal tidak ditemukan")

## Yang aktif dan yang belum di Phase 1

Aktif (murni tampilan):
- Navigasi, light/dark mode (tersimpan di browser), semua modal dan dialog konfirmasi.
- Form Goal dan Task lengkap dengan validasi field wajib dan pratinjau gambar lokal.
- Animasi checkbox, hover, dropdown, modal, progress bar, dan fade-in halaman.
- Filter All/Pending/Completed dan sorting bekerja pada mock data (hanya mengubah tampilan).
- Progress dan statistik dihitung dari mock data memakai rumus PRD 4.5.

Belum (sengaja, menunggu Phase berikutnya):
- Simpan/ubah/hapus Goal dan Task, mengubah urutan folder, mencentang yang memengaruhi progres (Phase 2). Saat ini tombol Save/Delete hanya menutup dialog dan menampilkan toast pratinjau; centang hanya animasi lokal.
- Kompresi dan validasi gambar (Phase 2), Firebase dan keamanan (Phase 3), export/import sungguhan dan validasi JSON (Phase 4), deployment Firebase Hosting (Phase 5).

## Design system

Token ada di `src/index.css` (CSS variable, mode terang dan gelap) dan dipetakan di `tailwind.config.ts`.

| Token | Terang | Catatan |
|---|---|---|
| background / surface | `#F8FAFC` / `#FFFFFF` | |
| primary / secondary | `#6366F1` / `#818CF8` | primary-ink `#4F46E5` untuk teks di atas tint |
| success | `#16A34A` | tugas selesai |
| ink / muted / line | `#0F172A` / `#64748B` / `#E2E8F0` | teks, teks sekunder, border |
| radius | kartu 14 px, tombol/input 10 px | |
| gerak | 150–250 ms, easing `cubic-bezier(0.4,0,0.2,1)` | mati bila `prefers-reduced-motion` |

Tanpa gradient, glassmorphism, atau emoji sebagai ikon. Ikon: Lucide outline.

## Struktur folder

```
src/
├─ main.tsx, App.tsx, index.css
├─ types/            Folder, Task, dan tipe lain (field mengikuti skema database PRD)
├─ data/mockData.ts  7 goal dan 35 tugas contoh
├─ lib/              progress, tasks (filter/sort), format, activity, cn
├─ hooks/            useData, usePreviewState, usePresence, useDismiss, useRetry, useDocumentTitle
├─ context/          ThemeContext, ToastContext
├─ components/
│  ├─ ui/            Button, IconButton, Card, Badge, ProgressBar, Checkbox, SegmentedControl,
│  │                 Modal, ConfirmDialog, Menu, Field, ImageField, EmptyState, ErrorState, Skeleton, Alert
│  ├─ layout/        AppLayout, Sidebar, BottomNav, MobileTopBar, PageHeader
│  ├─ goals/         GoalCard, GoalGrid, GoalFormModal, useGoalModals
│  ├─ tasks/         TaskRow, TaskList, TaskToolbar, TaskFormModal, TaskImageViewer, useTaskModals
│  ├─ dashboard/     StatCard, StatGrid, RecentActivity
│  └─ settings/      SettingsSection, ImportModal
└─ pages/            Dashboard, MyGoals, GoalDetail, AllTasks, CompletedTasks, Settings, NotFound
public/              favicon, covers/*.svg, task-images/*.svg
```

Halaman hanya membaca data lewat `useData()`. Di Phase 3, hook itu diganti dengan data Firebase tanpa mengubah halaman.

## Gambar contoh

Sampul goal dan gambar tugas pada mock data adalah ilustrasi SVG buatan sendiri (`public/covers`, `public/task-images`) supaya tidak bergantung pada situs lain dan bebas masalah hak cipta. Gambar asli pengguna nanti diunggah dan dikompres di Phase 2.

## Pratinjau di GitHub Pages (opsional)

1. Upload seluruh isi folder ini ke repository GitHub (branch `main`), termasuk folder `.github`.
2. Buka **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Tunggu workflow **Preview (GitHub Pages)** di tab Actions selesai, lalu buka alamat yang tampil.

Workflow ini hanya untuk meninjau tampilan. Deployment resmi (Firebase Hosting) dikerjakan di Phase 5.
