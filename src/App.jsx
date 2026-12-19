import { useState } from 'react'
import {
  GraduationCap,
  Users,
  BookOpen,
  CalendarCheck,
  Wallet,
  Bell,
  LayoutDashboard,
  Search,
  Database,
  CheckCircle2,
} from 'lucide-react'

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Data Siswa', icon: Users },
  { id: 'academic', label: 'Akademik & Kelas', icon: BookOpen },
  { id: 'attendance', label: 'Absensi', icon: CalendarCheck },
  { id: 'finance', label: 'Keuangan / SPP', icon: Wallet },
]

const SAMPLE_STUDENTS = [
  { nis: '2026001', nama: 'Ahmad Fauzan', kelas: 'X IPA 1', status: 'Lunas', hadir: '98%' },
  { nis: '2026002', nama: 'Aisyah Rahma', kelas: 'X IPA 1', status: 'Lunas', hadir: '100%' },
  { nis: '2026003', nama: 'Muhammad Rizki', kelas: 'XI IPS 2', status: 'Menunggu', hadir: '92%' },
  { nis: '2026004', nama: 'Fatimah Azzahra', kelas: 'XII MIPA 1', status: 'Lunas', hadir: '96%' },
]

export default function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')

  const hasSupabaseEnv = Boolean(
  import.meta.env.VITE_SUPABASE_URL &&
    (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
      import.meta.env.VITE_SUPABASE_ANON_KEY)
)

  const filteredStudents = SAMPLE_STUDENTS.filter(
    (s) =>
      s.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nis.includes(searchQuery) ||
      s.kelas.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-emerald-900 text-white flex flex-col shrink-0">
        <div className="p-5 flex items-center gap-3 border-b border-emerald-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-emerald-300" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-wide leading-tight">
              AL-FURQAN
            </h1>
            <p className="text-[11px] text-emerald-200">SMART SCHOOL</p>
          </div>
        </div>

        <nav className="p-3 space-y-1 flex-1">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon
            const active = activeMenu === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/70'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="p-4 m-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-xs">
          <div className="flex items-center gap-2 font-semibold text-emerald-200 mb-1">
            <Database className="w-3.5 h-3.5" />
            Status Supabase
          </div>
          <p className="text-emerald-300/90">
            {hasSupabaseEnv
              ? 'Environment terdeteksi siap dihubungkan.'
              : 'Mode lokal (belum ada .env Supabase).'}
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 capitalize">
              {MENU_ITEMS.find((m) => m.id === activeMenu)?.label}
            </h2>
            <p className="text-xs text-slate-500">
              Sistem Manajemen Sekolah Terpadu — Al-Furqan Smart School
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari NIS / siswa / kelas..."
                className="pl-9 pr-3 py-1.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <button
              type="button"
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              title="Notifikasi"
            >
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="p-6 space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <p className="text-xs text-slate-500">Total Siswa Aktif</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">428</p>
              <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> TA 2026/2027
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <p className="text-xs text-slate-500">Kehadiran Hari Ini</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">96,4%</p>
              <p className="text-xs text-slate-500 mt-1">412 hadir / 16 izin-sakit</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <p className="text-xs text-slate-500">Rombel / Kelas</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">18</p>
              <p className="text-xs text-slate-500 mt-1">Jenjang terintegrasi</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <p className="text-xs text-slate-500">Realisasi SPP Bulan Ini</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">89%</p>
              <p className="text-xs text-emerald-600 mt-1">Siap sinkron PostgreSQL</p>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-semibold text-sm text-slate-800">
                Ringkasan Data Siswa
              </h3>
              <span className="text-xs text-slate-500">
                Menampilkan {filteredStudents.length} data contoh
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                  <tr>
                    <th className="px-5 py-3">NIS</th>
                    <th className="px-5 py-3">Nama Siswa</th>
                    <th className="px-5 py-3">Kelas</th>
                    <th className="px-5 py-3">Kehadiran</th>
                    <th className="px-5 py-3">Status SPP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((row) => (
                    <tr key={row.nis} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3 font-mono text-xs">{row.nis}</td>
                      <td className="px-5 py-3 font-medium text-slate-900">
                        {row.nama}
                      </td>
                      <td className="px-5 py-3">{row.kelas}</td>
                      <td className="px-5 py-3">{row.hadir}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            row.status === 'Lunas'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}