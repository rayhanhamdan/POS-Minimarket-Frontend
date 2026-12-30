import { useState } from 'react'
import { PageContainer } from '../../components/layout/PageContainer'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/ui/Button'
import { ThemeToggle } from '../../components/ui/ThemeToggle'
import { BasicUiPreview } from './BasicUiPreview'
import { InteractiveUiPreview } from './InteractiveUiPreview'
import { DataDisplayPreview } from './DataDisplayPreview'

type ComponentCategory = 'basic' | 'interactive' | 'data' | 'layout'
type ShowcaseCategory = 'all' | 'foundation' | ComponentCategory
type LayoutMode = 'admin' | 'cashier' | 'auth'

interface ComponentGroup {
  id: ComponentCategory
  label: string
  components: string[]
}

interface DesignSystemShowcaseProps {
  onPreviewLayout: (mode: LayoutMode) => void
}

// Mendata seluruh reusable components
const componentGroups: ComponentGroup[] = [
  {
    id: 'basic',
    label: 'Basic UI',
    components: [
      'Button',
      'Input',
      'Label',
      'Textarea',
      'Card',
      'Badge',
      'Avatar',
      'Separator',
      'Spinner',
    ],
  },
  {
    id: 'interactive',
    label: 'Interactive UI',
    components: [
      'Checkbox',
      'Radio',
      'Switch',
      'Select',
      'Dropdown',
      'Dialog',
      'ConfirmDialog',
      'Toast',
      'Tooltip',
      'FormError',
    ],
  },
  {
    id: 'data',
    label: 'Data Display',
    components: [
      'DataTable',
      'TableHeader',
      'TableRow',
      'Pagination',
      'SearchInput',
      'Filter',
      'SummaryCard',
      'Skeleton',
      'EmptyState',
      'ErrorState',
    ],
  },
  {
    id: 'layout',
    label: 'Layout',
    components: [
      'AppShell',
      'Sidebar',
      'SidebarItem',
      'Header',
      'MobileNavigation',
      'PageContainer',
      'PageHeader',
      'Breadcrumb',
      'AdminLayout',
      'CashierLayout',
      'AuthLayout',
      'LayoutIcon',
    ],
  },
]

const categories: {
  id: ShowcaseCategory
  label: string
}[] = [
  { id: 'all', label: 'Semua' },
  { id: 'foundation', label: 'Fondasi' },
  { id: 'basic', label: 'Basic UI' },
  { id: 'interactive', label: 'Interactive UI' },
  { id: 'data', label: 'Data Display' },
  { id: 'layout', label: 'Layout' },
]

const colorTokens = [
  { name: 'Primary', token: '--ds-color-primary' },
  { name: 'Background', token: '--ds-color-background' },
  { name: 'Surface', token: '--ds-color-surface' },
  { name: 'Text Primary', token: '--ds-color-text-primary' },
  { name: 'Text Secondary', token: '--ds-color-text-secondary' },
  { name: 'Success', token: '--ds-color-success' },
  { name: 'Warning', token: '--ds-color-warning' },
  { name: 'Error', token: '--ds-color-error' },
  { name: 'Info', token: '--ds-color-info' },
]

const typographyTokens = [
  { name: 'Display', size: 'display' },
  { name: 'Heading 1', size: 'h1' },
  { name: 'Heading 2', size: 'h2' },
  { name: 'Heading 3', size: 'h3' },
  { name: 'Body', size: 'body' },
  { name: 'Small', size: 'small' },
  { name: 'Caption', size: 'caption' },
]

const spacingTokens = [1, 2, 3, 4, 6, 8, 12, 16]

const layoutPreviews: {
  mode: LayoutMode
  title: string
  description: string
}[] = [
  {
    mode: 'admin',
    title: 'Admin Layout',
    description: 'Application shell dan sidebar.',
  },
  {
    mode: 'cashier',
    title: 'Cashier Layout',
    description: 'Area produk dan keranjang.',
  },
  {
    mode: 'auth',
    title: 'Auth Layout',
    description: 'Kerangka halaman autentikasi.',
  },
]

const totalComponents = componentGroups.reduce((total, group) => total + group.components.length, 0)

// Menyediakan katalog dan preview design system
export function DesignSystemShowcase({ onPreviewLayout }: DesignSystemShowcaseProps) {
  const [category, setCategory] = useState<ShowcaseCategory>('all')

  const [search, setSearch] = useState('')

  const searchTerm = search.trim().toLowerCase()

  const filteredGroups = componentGroups
    .filter((group) => category === 'all' || category === group.id)
    .map((group) => ({
      ...group,
      components: group.components.filter((name) => name.toLowerCase().includes(searchTerm)),
    }))
    .filter((group) => group.components.length > 0)

  const filteredCount = filteredGroups.reduce((total, group) => total + group.components.length, 0)

  const showSection = (section: Exclude<ShowcaseCategory, 'all'>) =>
    category === 'all' || category === section

  return (
    <main id="design-system-showcase">
      <PageContainer wide>
        <PageHeader
          title="Design System"
          description="Katalog komponen dan fondasi antarmuka POS Minimarket."
          actions={<ThemeToggle />}
        />

        {/* Ringkasan baseline design system */}
        <div className="ds-showcase-stats ds-responsive-grid">
          {[
            {
              label: 'Reusable Components',
              value: totalComponents,
            },
            { label: 'Design Tokens', value: 120 },
            { label: 'Theme Modes', value: 3 },
          ].map((item) => (
            <article key={item.label} className="ds-showcase-panel">
              <p className="ds-showcase-stat-label">{item.label}</p>
              <strong className="ds-showcase-stat-value">{item.value}</strong>
            </article>
          ))}
        </div>

        {/* Navigasi kategori showcase */}
        <nav className="ds-showcase-category-nav" aria-label="Kategori design system">
          {categories.map((item) => (
            <Button
              key={item.id}
              id={`showcase-category-${item.id}`}
              variant={category === item.id ? 'primary' : 'outline'}
              size="sm"
              aria-pressed={category === item.id}
              onClick={() => {
                setCategory(item.id)
                setSearch('')
              }}
            >
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Pencarian katalog komponen */}
        {category !== 'foundation' && (
          <section
            id="showcase-catalog"
            className="ds-showcase-panel"
            aria-labelledby="showcase-catalog-title"
          >
            <h2 id="showcase-catalog-title">Katalog Komponen</h2>

            <div className="ds-showcase-search">
              <div className="ds-showcase-search-field">
                <label htmlFor="showcase-search">Cari komponen</label>

                <input
                  id="showcase-search"
                  type="search"
                  placeholder="Contoh: Button"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <Button
                id="showcase-clear-search"
                variant="outline"
                disabled={!search}
                onClick={() => setSearch('')}
              >
                Reset
              </Button>
            </div>

            <p id="showcase-result-count" className="ds-showcase-description" aria-live="polite">
              {filteredCount} komponen ditemukan
            </p>

            {filteredGroups.length > 0 ? (
              <div className="ds-showcase-catalog-grid">
                {filteredGroups.map((group) => (
                  <section key={group.id} className="ds-showcase-group" data-category={group.id}>
                    <h3>{group.label}</h3>

                    <ul>
                      {group.components.map((name) => (
                        <li key={name} className="ds-showcase-component-name">
                          {name}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : (
              <p id="showcase-empty-result" role="status">
                Komponen tidak ditemukan.
              </p>
            )}
          </section>
        )}

        {/* Fondasi visual yang mengikuti tema aktif */}
        {showSection('foundation') && (
          <section
            id="showcase-foundation"
            className="ds-showcase-stack"
            aria-labelledby="showcase-foundation-title"
          >
            <h2 id="showcase-foundation-title">Design Foundation</h2>

            <section className="ds-showcase-panel">
              <h3>Semantic Colors</h3>

              <div className="ds-showcase-color-grid">
                {colorTokens.map((item) => (
                  <div key={item.token} className="ds-showcase-color-item">
                    <div
                      className="ds-showcase-swatch"
                      data-token={item.token}
                      style={{
                        backgroundColor: `var(${item.token})`,
                      }}
                      aria-hidden="true"
                    />
                    <strong>{item.name}</strong>
                    <code>{item.token}</code>
                  </div>
                ))}
              </div>
            </section>

            <section className="ds-showcase-panel">
              <h3>Typography</h3>

              <div className="ds-showcase-stack">
                {typographyTokens.map((item) => (
                  <div key={item.size} className="ds-showcase-typography-item">
                    <span className="ds-showcase-description">{item.name}</span>

                    <p
                      style={{
                        fontSize: `var(--ds-font-size-${item.size})`,
                        lineHeight: `var(--ds-line-height-${item.size})`,
                      }}
                    >
                      POS Minimarket
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="ds-showcase-panel">
              <h3>Spacing</h3>

              <div className="ds-showcase-stack">
                {spacingTokens.map((size) => (
                  <div key={size} className="ds-showcase-spacing-item">
                    <code>--ds-space-{size}</code>

                    <span
                      className="ds-showcase-spacing-bar"
                      style={{
                        width: `var(--ds-space-${size})`,
                      }}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </section>
          </section>
        )}

        {/* Mempertahankan preview sebelumnya */}
        {showSection('basic') && (
          <div id="showcase-basic">
            <BasicUiPreview />
          </div>
        )}

        {showSection('interactive') && (
          <div id="showcase-interactive">
            <InteractiveUiPreview />
          </div>
        )}

        {showSection('data') && (
          <div id="showcase-data">
            <DataDisplayPreview />
          </div>
        )}

        {/* Akses cepat menuju layout aplikasi */}
        {showSection('layout') && (
          <section
            id="showcase-layout"
            className="ds-showcase-panel"
            aria-labelledby="showcase-layout-title"
          >
            <h2 id="showcase-layout-title">Application Layouts</h2>

            <div className="ds-showcase-catalog-grid">
              {layoutPreviews.map((item) => (
                <article key={item.mode} className="ds-showcase-group">
                  <h3>{item.title}</h3>

                  <p className="ds-showcase-description">{item.description}</p>

                  <Button
                    id={`showcase-open-${item.mode}`}
                    variant="outline"
                    onClick={() => onPreviewLayout(item.mode)}
                  >
                    Buka preview
                  </Button>
                </article>
              ))}
            </div>
          </section>
        )}
      </PageContainer>
    </main>
  )
}
