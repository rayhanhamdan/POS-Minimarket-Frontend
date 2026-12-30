import { useState } from 'react'
import {
  AdminLayout,
  AuthLayout,
  Breadcrumb,
  CashierLayout,
  LayoutIcon,
  PageHeader,
  adminNavigation,
} from '../../components/layout'
import { Button } from '../../components/ui/Button'
import { DesignSystemShowcase } from './DesignSystemShowcase'

type PreviewMode = 'admin' | 'cashier' | 'auth' | 'components'

const previewModes: { id: PreviewMode; label: string }[] = [
  { id: 'admin', label: 'Admin' },
  { id: 'cashier', label: 'Kasir' },
  { id: 'auth', label: 'Auth' },
  { id: 'components', label: 'Komponen' },
]

const sampleProducts = [
  { id: '1', name: 'Indomie Goreng', price: 'Rp3.500' },
  { id: '2', name: 'Aqua 600 ml', price: 'Rp4.000' },
  { id: '3', name: 'Roti Tawar', price: 'Rp15.000' },
]

// Menyediakan preview layout tanpa business logic
export function LayoutPreview() {
  const [mode, setMode] = useState<PreviewMode>('admin')
  const [activeItem, setActiveItem] = useState('dashboard')

  const pageTitle = adminNavigation.find((item) => item.id === activeItem)?.label ?? 'Dashboard'

  const adminContent = (
    <>
      <Breadcrumb
        items={[
          {
            label: 'Beranda',
            onClick: () => setActiveItem('dashboard'),
          },
          { label: pageTitle },
        ]}
      />

      <PageHeader
        title={pageTitle}
        description={
          activeItem === 'dashboard'
            ? 'Ringkasan operasional minimarket'
            : `Kerangka halaman ${pageTitle}`
        }
        actions={
          <Button variant="outline" onClick={() => setMode('components')}>
            Lihat komponen
          </Button>
        }
      />

      {activeItem === 'dashboard' ? (
        <>
          <div className="ds-layout-preview-grid">
            {['Total Produk', 'Inventori', 'Transaksi'].map((label) => (
              <article key={label} className="ds-layout-preview-card">
                <p>{label}</p>
                <div className="ds-layout-preview-value">—</div>
              </article>
            ))}
          </div>

          <section className="ds-layout-preview-card">
            <h2>Ringkasan aktivitas</h2>
            <p>Data operasional akan tersedia pada fase terkait.</p>
          </section>
        </>
      ) : (
        <section className="ds-layout-preview-card">
          <h2>{pageTitle}</h2>
          <p>Implementasi fitur mengikuti Master Roadmap.</p>
        </section>
      )}
    </>
  )

  return (
    <div id="layout-preview">
      {/* Memilih layout preview */}
      <nav className="ds-layout-preview-toolbar" aria-label="Pemilihan layout preview">
        {previewModes.map((item) => (
          <Button
            key={item.id}
            id={`preview-layout-${item.id}`}
            variant={mode === item.id ? 'primary' : 'outline'}
            size="sm"
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </nav>

      {mode === 'admin' && (
        <AdminLayout activeItem={activeItem} onNavigate={setActiveItem}>
          {adminContent}
        </AdminLayout>
      )}

      {mode === 'cashier' && (
        <CashierLayout
          products={
            <div className="ds-layout-preview-stack">
              <PageHeader title="Produk" description="Preview area produk kasir" />

              <div className="ds-layout-preview-grid">
                {sampleProducts.map((product) => (
                  <article
                    key={product.id}
                    className="ds-layout-preview-card ds-layout-preview-product"
                  >
                    <div className="ds-layout-preview-product-icon">
                      <LayoutIcon name="package" size={36} />
                    </div>

                    <h3>{product.name}</h3>
                    <strong>{product.price}</strong>
                  </article>
                ))}
              </div>
            </div>
          }
          cart={
            <div className="ds-layout-preview-stack">
              <p>Belum ada produk dalam keranjang.</p>

              <div className="ds-layout-preview-card">
                <p>Total transaksi</p>
                <strong className="ds-layout-preview-value">Rp0</strong>
              </div>
            </div>
          }
        />
      )}

      {mode === 'auth' && (
        <AuthLayout title="Masuk" description="Akses workspace POS Minimarket">
          <div className="ds-layout-preview-card">
            <p>Form autentikasi akan diimplementasikan pada fase terkait.</p>
          </div>

          <Button variant="outline" onClick={() => setMode('admin')}>
            Kembali ke preview Admin
          </Button>
        </AuthLayout>
      )}

      {/* Mengintegrasikan design system showcase */}
      {mode === 'components' && (
        <DesignSystemShowcase onPreviewLayout={(layout) => setMode(layout)} />
      )}
    </div>
  )
}
