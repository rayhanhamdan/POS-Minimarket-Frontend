import { useCallback, useState } from 'react'
import {
  Button,
  Card,
  Checkbox,
  ConfirmDialog,
  Dialog,
  Dropdown,
  FormError,
  Input,
  Label,
  Radio,
  Select,
  Switch,
  Toast,
  Tooltip,
} from '../../components/ui'
import type { ToastVariant } from '../../components/ui'

// Menampilkan komponen interaktif untuk pengujian
export function InteractiveUiPreview() {
  const [checked, setChecked] = useState(false)
  const [displayMode, setDisplayMode] = useState('grid')
  const [active, setActive] = useState(true)
  const [category, setCategory] = useState('all')
  const [action, setAction] = useState('Belum ada tindakan')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [productCode, setProductCode] = useState('')

  const [notification, setNotification] = useState<{
    id: number
    variant: ToastVariant
    title: string
  } | null>(null)

  // Menampilkan notifikasi simulasi
  function showToast(variant: ToastVariant, title: string) {
    setNotification((current) => ({
      id: (current?.id ?? 0) + 1,
      variant,
      title,
    }))
  }

  const dismissToast = useCallback(() => {
    setNotification(null)
  }, [])

  const codeInvalid = productCode.trim() === ''

  return (
    <section
      id="interactive-ui-preview"
      aria-labelledby="interactive-ui-title"
      className="mx-auto grid max-w-6xl gap-4 bg-background p-4 text-text-primary sm:p-6"
    >
      <header>
        <h1 id="interactive-ui-title" className="text-h1 font-bold">
          Interactive UI Components
        </h1>

        <p className="text-small text-text-secondary">
          Preview interaksi Design System POS Minimarket
        </p>
      </header>

      {/* Checkbox dan Switch */}
      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Checkbox dan Switch</h2>

        <Checkbox
          id="preview-checkbox"
          label="Pilih produk"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />

        <Checkbox label="Pilihan tidak tersedia" disabled />

        <p id="preview-checkbox-state" className="text-small">
          {checked ? 'Terpilih' : 'Tidak terpilih'}
        </p>

        <Switch
          id="preview-switch"
          label="Status aktif"
          checked={active}
          onChange={(event) => setActive(event.target.checked)}
        />

        <p id="preview-switch-state" className="text-small">
          {active ? 'Aktif' : 'Nonaktif'}
        </p>
      </Card>

      {/* Radio Group */}
      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Radio</h2>

        <fieldset className="grid gap-2">
          <legend className="text-small font-medium">Mode Tampilan</legend>

          <Radio
            id="preview-radio-grid"
            name="preview-display-mode"
            value="grid"
            label="Grid"
            checked={displayMode === 'grid'}
            onChange={(event) => setDisplayMode(event.target.value)}
          />

          <Radio
            id="preview-radio-list"
            name="preview-display-mode"
            value="list"
            label="List"
            checked={displayMode === 'list'}
            onChange={(event) => setDisplayMode(event.target.value)}
          />
        </fieldset>

        <p id="preview-radio-state" className="text-small">
          {displayMode}
        </p>
      </Card>

      {/* Select dan Dropdown */}
      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Select dan Dropdown</h2>

        <Label htmlFor="preview-category">Kategori</Label>

        <Select
          id="preview-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">Semua kategori</option>
          <option value="food">Makanan</option>
          <option value="drink">Minuman</option>
        </Select>

        <p id="preview-select-state" className="text-small">
          {category}
        </p>

        <Dropdown
          label="Tindakan"
          items={[
            {
              id: 'detail',
              label: 'Lihat Detail',
              onSelect: () => setAction('Detail dipilih'),
            },
            {
              id: 'edit',
              label: 'Edit',
              onSelect: () => setAction('Edit dipilih'),
            },
            {
              id: 'disabled',
              label: 'Tidak Tersedia',
              disabled: true,
              onSelect: () => {},
            },
          ]}
        />

        <p id="preview-dropdown-state" className="text-small">
          {action}
        </p>
      </Card>

      {/* Dialog dan konfirmasi tindakan */}
      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Dialog</h2>

        <div className="flex flex-wrap gap-2">
          <Button id="preview-dialog-trigger" onClick={() => setDialogOpen(true)}>
            Buka Dialog
          </Button>

          <Button
            id="preview-confirm-trigger"
            variant="danger"
            onClick={() => setConfirmOpen(true)}
          >
            Uji Konfirmasi
          </Button>
        </div>
      </Card>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Contoh Dialog"
        description="Pengujian modal tanpa memanggil API."
        footer={
          <Button variant="outline" onClick={() => setDialogOpen(false)}>
            Tutup
          </Button>
        }
      >
        <p>Konten modal simulasi POS Minimarket.</p>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Konfirmasi Tindakan"
        description="Apakah Anda ingin melanjutkan tindakan simulasi ini?"
        danger
        onConfirm={() => {
          setConfirmOpen(false)
          showToast('success', 'Konfirmasi berhasil')
        }}
      />

      {/* Notifikasi dan tooltip */}
      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Toast dan Tooltip</h2>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => showToast('success', 'Simulasi berhasil')}>
            Success
          </Button>

          <Button variant="outline" onClick={() => showToast('info', 'Informasi simulasi')}>
            Info
          </Button>

          <Button variant="outline" onClick={() => showToast('warning', 'Peringatan simulasi')}>
            Warning
          </Button>

          <Button variant="danger" onClick={() => showToast('error', 'Kesalahan simulasi')}>
            Error
          </Button>
        </div>

        {notification && (
          <Toast
            key={notification.id}
            title={notification.title}
            variant={notification.variant}
            message="Contoh notifikasi lokal."
            onDismiss={dismissToast}
          />
        )}

        <Tooltip content="Informasi tambahan untuk pengguna">
          {(tooltipProps) => (
            <Button {...tooltipProps} id="preview-tooltip-trigger" variant="outline">
              Informasi
            </Button>
          )}
        </Tooltip>
      </Card>

      {/* Form validation feedback */}
      <Card className="grid gap-3">
        <h2 className="text-h2 font-semibold">Form Error</h2>

        <Label htmlFor="preview-validation-code" required>
          Kode Produk
        </Label>

        <Input
          id="preview-validation-code"
          value={productCode}
          placeholder="Masukkan kode produk"
          required
          invalid={codeInvalid}
          aria-describedby={codeInvalid ? 'preview-validation-error' : undefined}
          onChange={(event) => setProductCode(event.target.value)}
        />

        {codeInvalid && (
          <FormError id="preview-validation-error">Kode produk wajib diisi.</FormError>
        )}
      </Card>
    </section>
  )
}
