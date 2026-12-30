import { useMemo, useState } from 'react'
import {
  Badge,
  Button,
  Card,
  DataTable,
  EmptyState,
  ErrorState,
  Filter,
  Pagination,
  SearchInput,
  Skeleton,
  SummaryCard,
} from '../../components/ui'
import type { DataColumn } from '../../components/ui'

interface MockProduct {
  id: number
  code: string
  name: string
  category: string
  stock: number
  price: number
}

type PreviewMode = 'data' | 'loading' | 'empty' | 'error'

// Menyediakan data simulasi untuk preview
const mockProducts: MockProduct[] = [
  {
    id: 1,
    code: 'PRD-001',
    name: 'Indomie Goreng',
    category: 'Makanan',
    stock: 120,
    price: 3500,
  },
  {
    id: 2,
    code: 'PRD-002',
    name: 'Aqua 600 ml',
    category: 'Minuman',
    stock: 84,
    price: 4000,
  },
  {
    id: 3,
    code: 'PRD-003',
    name: 'Roti Tawar',
    category: 'Makanan',
    stock: 8,
    price: 15000,
  },
  {
    id: 4,
    code: 'PRD-004',
    name: 'Teh Botol',
    category: 'Minuman',
    stock: 42,
    price: 5000,
  },
  {
    id: 5,
    code: 'PRD-005',
    name: 'Sabun Mandi',
    category: 'Rumah Tangga',
    stock: 24,
    price: 7000,
  },
  {
    id: 6,
    code: 'PRD-006',
    name: 'Kopi Sachet',
    category: 'Minuman',
    stock: 5,
    price: 2500,
  },
  {
    id: 7,
    code: 'PRD-007',
    name: 'Biskuit Cokelat',
    category: 'Makanan',
    stock: 32,
    price: 8000,
  },
]

// Menentukan opsi filter kategori
const categoryOptions = [
  { value: 'all', label: 'Semua kategori' },
  { value: 'Makanan', label: 'Makanan' },
  { value: 'Minuman', label: 'Minuman' },
  { value: 'Rumah Tangga', label: 'Rumah Tangga' },
]

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

// Menentukan kolom tabel produk
const columns: DataColumn<MockProduct>[] = [
  {
    id: 'code',
    header: 'Kode',
    render: (product) => product.code,
  },
  {
    id: 'name',
    header: 'Nama Produk',
    rowHeader: true,
    render: (product) => product.name,
  },
  {
    id: 'category',
    header: 'Kategori',
    render: (product) => product.category,
  },
  {
    id: 'stock',
    header: 'Stok',
    align: 'end',
    render: (product) => <span className="ds-tabular-nums">{product.stock}</span>,
  },
  {
    id: 'price',
    header: 'Harga',
    align: 'end',
    render: (product) => (
      <span className="ds-tabular-nums">{currencyFormatter.format(product.price)}</span>
    ),
  },
  {
    id: 'status',
    header: 'Status',
    render: (product) => (
      <Badge variant={product.stock < 10 ? 'warning' : 'success'}>
        {product.stock < 10 ? 'Stok Rendah' : 'Tersedia'}
      </Badge>
    ),
  },
]

const previewModes: { value: PreviewMode; label: string }[] = [
  { value: 'data', label: 'Data' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
]

// Menampilkan preview data display components
export function DataDisplayPreview() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [mode, setMode] = useState<PreviewMode>('data')

  const pageSize = 3

  // Melakukan pencarian dan filter pada mock data
  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase()

    return mockProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(keyword) || product.code.toLowerCase().includes(keyword)

      const matchesCategory = category === 'all' || product.category === category

      return matchesSearch && matchesCategory
    })
  }, [search, category])

  // Menentukan data pada halaman aktif
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize))

  const currentPage = Math.min(page, totalPages)

  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  // Mengembalikan filter ke kondisi awal
  function resetFilters() {
    setSearch('')
    setCategory('all')
    setPage(1)
    setMode('data')
  }

  return (
    <section
      id="data-display-preview"
      aria-labelledby="data-display-title"
      className="mx-auto grid max-w-6xl gap-4 bg-background p-4 text-text-primary sm:p-6"
    >
      <header>
        <h1 id="data-display-title" className="text-h1 font-bold">
          Data Display Components
        </h1>

        <p className="text-small text-text-secondary">Preview data simulasi POS Minimarket</p>
      </header>

      {/* Ringkasan mock data */}
      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Produk"
          value={mockProducts.length}
          description="Seluruh produk simulasi"
        />

        <SummaryCard
          title="Hasil Filter"
          value={filteredProducts.length}
          description="Produk sesuai pencarian"
        />

        <SummaryCard
          title="Stok Rendah"
          value={mockProducts.filter((product) => product.stock < 10).length}
          status={{ label: 'Perlu perhatian', variant: 'warning' }}
        />
      </div>

      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Data Produk</h2>

        {/* Menguji perubahan kondisi data */}
        <div className="flex flex-wrap gap-2">
          {previewModes.map((item) => (
            <Button
              key={item.value}
              id={`preview-data-mode-${item.value}`}
              variant={mode === item.value ? 'primary' : 'outline'}
              aria-pressed={mode === item.value}
              onClick={() => setMode(item.value)}
            >
              {item.label}
            </Button>
          ))}
        </div>

        {/* Pencarian dan filter kategori */}
        <div className="grid gap-3 sm:grid-cols-2">
          <SearchInput
            id="preview-data-search"
            label="Cari Produk"
            value={search}
            placeholder="Nama atau kode produk"
            onValueChange={(value) => {
              setSearch(value)
              setPage(1)
            }}
          />

          <Filter
            id="preview-data-filter"
            label="Kategori"
            options={categoryOptions}
            value={category}
            onValueChange={(value) => {
              setCategory(value)
              setPage(1)
            }}
          />
        </div>

        {/* Menampilkan kondisi data normal */}
        {mode === 'data' && (
          <>
            <DataTable
              id="preview-product-table"
              caption="Daftar produk simulasi"
              columns={columns}
              rows={visibleProducts}
              getRowKey={(product) => product.id}
              emptyContent={
                <EmptyState
                  title="Produk tidak ditemukan"
                  description="Coba kata kunci atau kategori lain."
                  actionLabel="Reset Filter"
                  onAction={resetFilters}
                />
              }
            />

            <Pagination
              page={currentPage}
              pageSize={pageSize}
              totalItems={filteredProducts.length}
              onPageChange={setPage}
            />
          </>
        )}

        {/* Menampilkan loading placeholder */}
        {mode === 'loading' && (
          <div className="grid gap-3" role="status" aria-label="Memuat data produk">
            <span className="sr-only">Memuat data produk</span>

            <Skeleton variant="text" />

            {[1, 2, 3].map((item) => (
              <Skeleton key={item} variant="rect" />
            ))}
          </div>
        )}

        {/* Menampilkan kondisi data kosong */}
        {mode === 'empty' && (
          <EmptyState
            title="Belum ada produk"
            description="Data yang tersedia akan ditampilkan di sini."
            actionLabel="Tampilkan Data"
            onAction={resetFilters}
          />
        )}

        {/* Menampilkan kondisi gagal memuat */}
        {mode === 'error' && (
          <ErrorState
            title="Gagal memuat produk"
            description="Ini adalah contoh kesalahan pada mock data."
            onRetry={() => setMode('data')}
          />
        )}
      </Card>
    </section>
  )
}
