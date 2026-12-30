# Design System POS Minimarket

## Tujuan

Design system menyediakan fondasi antarmuka yang konsisten,
reusable, responsive, dan memperhatikan accessibility.

Dokumentasi mengikuti ruang lingkup F03, PRD v2.2, dan CR-001.

## Fondasi Visual

- Clean Minimalist Emerald dan Slate.
- System font stack.
- Rounded corners.
- Subtle shadows.
- Outline icons lokal.
- Light, Dark, dan System Theme.
- 120 unique design tokens.
- 146 token declarations.

Gunakan semantic color tokens pada komponen agar tampilan
mengikuti tema yang aktif.

## Component Baseline

### Basic UI (9)

Button, Input, Label, Textarea, Card, Badge, Avatar, Separator,
Spinner.

### Interactive UI (10)

Checkbox, Radio, Switch, Select, Dropdown, Dialog, ConfirmDialog,
Toast, Tooltip, FormError.

### Data Display (10)

DataTable, TableHeader, TableRow, Pagination, SearchInput, Filter,
SummaryCard, Skeleton, EmptyState, ErrorState.

### Layout (12)

AppShell, Sidebar, SidebarItem, Header, MobileNavigation,
PageContainer, PageHeader, Breadcrumb, AdminLayout, CashierLayout,
AuthLayout, LayoutIcon.

Total baseline: 41 reusable components.

ThemeToggle dan komponen preview merupakan pendukung design
system yang tidak dihitung ulang dalam component baseline.

## Responsive Standard

| Breakpoint | Viewport        |
| ---------- | --------------- |
| Base       | Di bawah 640 px |
| SM         | 640-767 px      |
| MD         | 768-1023 px     |
| LG         | 1024-1279 px    |
| XL         | 1280 px ke atas |

Sidebar desktop menggunakan ukuran 256 px dan 72 px ketika
diciutkan. Header menggunakan tinggi 64 px.

Pada tablet dan mobile, navigasi menggunakan drawer dan area
kasir ditampilkan secara vertikal.

## Accessibility

- Gunakan elemen HTML semantik.
- Berikan nama yang dapat diakses pada kontrol.
- Gunakan asosiasi label pada input.
- Pertahankan indikator keyboard focus.
- Gunakan skip navigation pada layout.
- Hormati reduced motion dan forced colors.
- Pertahankan document language Indonesia.
- Uji contrast pada semantic color yang digunakan.

Verifikasi F03 bukan sertifikasi kepatuhan WCAG secara menyeluruh.

## Penggunaan Komponen

Komponen UI berada pada src/components/ui.

Komponen layout berada pada src/components/layout.

Design tokens berada pada src/styles/tokens.

Gunakan reusable component yang tersedia sebelum membuat
duplikasi komponen di dalam folder fitur.

Button dapat diimpor dari file Button.tsx pada folder UI.
Sesuaikan lokasi import dengan posisi file pemanggil.

## Menjalankan Showcase

Jalankan perintah npm.cmd run dev melalui PowerShell.

Buka URL development server yang ditampilkan pada terminal.

Pilih menu Komponen pada toolbar preview.

Showcase menyediakan:

- Pencarian katalog komponen.
- Filter kategori komponen.
- Semantic color preview.
- Typography preview.
- Spacing preview.
- Interactive component preview.
- Akses preview Admin, Kasir, dan Auth.

## Batasan

Showcase menggunakan data simulasi dan local state.

Navigasi preview bukan routing atau authorization final.

Implementasi autentikasi, integrasi API, master data, inventory,
transaksi, dan pembayaran mengikuti Master Roadmap Frontend.

FE-TD-001 dan seluruh keputusan OPEN/DRAFT tetap dipertahankan.

F03 tidak mengubah status Integration Gate maupun UAT.
