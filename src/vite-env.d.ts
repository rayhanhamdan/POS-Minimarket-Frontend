/// <reference types="vite/client" />

// Deklarasi environment variables Frontend
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string
  readonly VITE_API_MODE?: string
}

// Menghubungkan deklarasi dengan environment Vite
interface ImportMeta {
  readonly env: ImportMetaEnv
}
