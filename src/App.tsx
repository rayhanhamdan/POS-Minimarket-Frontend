import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router'
import axios from 'axios'

function HomePage() {
  // Tampilan pengujian halaman beranda
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">POS Minimarket</h1>

      <p className="mt-2 text-slate-500">React Router siap digunakan untuk navigasi aplikasi.</p>

      <Link
        to="/api-test"
        className="mt-6 inline-block rounded-lg bg-emerald-600 px-5 py-3 font-medium text-white hover:bg-emerald-700"
      >
        Buka API Test
      </Link>
    </section>
  )
}

function ApiTestPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  // Mengirim HTTP GET ke file JSON lokal
  async function testApi() {
    setLoading(true)
    setResult('')
    setError('')

    try {
      const response = await axios.get('/smoke-test.json', {
        timeout: 5000,
      })

      setResult(JSON.stringify(response.data, null, 2))
    } catch {
      setError('Request gagal. Silakan coba kembali.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Axios API Test</h1>

      <p className="mt-2 text-slate-500">Menguji HTTP request menggunakan data JSON lokal.</p>

      <button
        type="button"
        onClick={testApi}
        disabled={loading}
        className="mt-6 rounded-lg bg-emerald-600 px-5 py-3 font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? 'Memuat...' : 'Test Request'}
      </button>

      {result && (
        <pre className="mt-6 overflow-x-auto rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          {result}
        </pre>
      )}

      {error && <p className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">
        {/* Navigasi pengujian */}
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link to="/" className="text-lg font-bold text-emerald-700">
              POS Minimarket
            </Link>

            <div className="flex gap-5 text-sm font-medium text-slate-600">
              <Link to="/" className="hover:text-emerald-600">
                Beranda
              </Link>

              <Link to="/api-test" className="hover:text-emerald-600">
                API Test
              </Link>
            </div>
          </div>
        </nav>

        {/* Routing halaman pengujian */}
        <main className="mx-auto max-w-4xl px-6 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/api-test" element={<ApiTestPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
