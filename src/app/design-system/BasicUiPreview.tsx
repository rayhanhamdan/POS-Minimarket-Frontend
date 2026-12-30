import { useState } from 'react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  Label,
  Separator,
  Spinner,
  Textarea,
} from '../../components/ui'

// Menampilkan contoh komponen untuk pengujian
export function BasicUiPreview() {
  const [actionCount, setActionCount] = useState(0)

  return (
    <section
      id="basic-ui-preview"
      aria-labelledby="basic-ui-title"
      className="mx-auto grid max-w-6xl gap-4 bg-background p-4 text-text-primary sm:p-6"
    >
      <header>
        <h1 id="basic-ui-title" className="text-h1 font-bold">
          Basic UI Components
        </h1>
        <p className="text-small text-text-secondary">
          Preview komponen Design System POS Minimarket
        </p>
      </header>

      {/* Button variants dan states */}
      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Button</h2>

        <div className="flex flex-wrap gap-2">
          <Button id="preview-action-button" onClick={() => setActionCount((count) => count + 1)}>
            Uji Aksi
          </Button>

          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
        </div>

        <p id="preview-action-count" role="status" className="text-small">
          Jumlah klik: {actionCount}
        </p>
      </Card>

      {/* Input, label, textarea dan validation state */}
      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Form Controls</h2>

        <div className="grid gap-2">
          <Label htmlFor="preview-product-name" required>
            Nama Produk
          </Label>

          <Input id="preview-product-name" placeholder="Masukkan nama produk" required />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="preview-product-code" required>
            Kode Produk
          </Label>

          <Input
            id="preview-product-code"
            placeholder="Masukkan kode produk"
            invalid
            required
            aria-describedby="preview-code-error"
          />

          <p id="preview-code-error" className="text-small text-error">
            Kode produk wajib diisi.
          </p>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="preview-disabled-input">Disabled Input</Label>

          <Input id="preview-disabled-input" value="Tidak dapat diubah" disabled />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="preview-notes">Catatan</Label>

          <Textarea id="preview-notes" placeholder="Masukkan catatan produk" />
        </div>
      </Card>

      {/* Card dan Badge */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card variant="outlined" className="grid gap-3">
          <h2 className="text-h2 font-semibold">Card</h2>

          <div className="rounded-ds-lg bg-surface-muted p-4">
            <p className="text-small text-text-secondary">Contoh nominal transaksi</p>

            <p className="ds-tabular-nums text-h2 font-bold">Rp125.000</p>
          </div>
        </Card>

        <Card className="grid gap-3">
          <h2 className="text-h2 font-semibold">Badge</h2>

          <div className="flex flex-wrap gap-2">
            <Badge>Nonaktif</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Aktif</Badge>
            <Badge variant="warning">Pending</Badge>
            <Badge variant="error">Gagal</Badge>
            <Badge variant="info">Informasi</Badge>
          </div>
        </Card>
      </div>

      {/* Avatar, separator dan spinner */}
      <Card className="grid gap-4">
        <h2 className="text-h2 font-semibold">Avatar</h2>

        <div className="flex flex-wrap items-center gap-3">
          <Avatar name="Admin Minimarket" size="sm" />
          <Avatar name="Kasir Minimarket" />
          <Avatar name="Admin Minimarket" size="lg" />
          <Avatar name="Logo Minimarket" src="/favicon.svg" size="lg" />
        </div>

        <Separator decorative={false} />

        <h2 className="text-h2 font-semibold">Spinner</h2>

        <div className="flex items-center gap-4">
          <Spinner size="sm" label="Memuat ukuran kecil" />
          <Spinner label="Memuat ukuran sedang" />
          <Spinner size="lg" label="Memuat ukuran besar" />
          <Separator orientation="vertical" decorative={false} />
          <span className="text-small text-text-secondary">Loading indicator</span>
        </div>
      </Card>
    </section>
  )
}
