import { useId } from 'react'
import type { ReactNode } from 'react'
import { Header } from './Header'
import { PageContainer } from './PageContainer'
import { LayoutIcon } from './LayoutIcon'

interface CashierLayoutProps {
  products: ReactNode
  cart: ReactNode
  headerActions?: ReactNode
}

// Memisahkan area produk dan keranjang kasir
export function CashierLayout({ products, cart, headerActions }: CashierLayoutProps) {
  const contentId = useId()

  return (
    <div className="ds-cashier-layout">
      {/* Melompati header menuju konten transaksi */}
      <a
        className="ds-layout-skip-link"
        href={`#${contentId}`}
        onClick={(event) => {
          event.preventDefault()
          document.getElementById(contentId)?.focus()
        }}
      >
        Lewati ke konten utama
      </a>

      <Header title="Point of Sale" actions={headerActions} />

      <main id={contentId} className="ds-accessible-content" tabIndex={-1}>
        <PageContainer wide>
          <div className="ds-cashier-layout__grid">
            <section className="ds-cashier-layout__products" aria-label="Area produk">
              {products}
            </section>

            <aside className="ds-cashier-layout__cart" aria-label="Keranjang transaksi">
              <div className="ds-cashier-layout__cart-heading">
                <LayoutIcon name="cart" />
                <h2>Keranjang</h2>
              </div>

              {cart}
            </aside>
          </div>
        </PageContainer>
      </main>
    </div>
  )
}
