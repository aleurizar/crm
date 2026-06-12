import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

export function DashboardPage() {
  const { profile, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">LATAM Exec Scan</h1>
          <div className="flex gap-4 items-center">
            <span className="text-gray-600">{profile?.email}</span>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Dashboard</h2>
          <p>Hola, {profile?.full_name || profile?.email}</p>
          <p className="text-gray-600 mt-2">Plan: {profile?.plan}</p>
        </div>
      </main>
    </div>
  )
}