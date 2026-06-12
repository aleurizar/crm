import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useEffect } from 'react'

export function LandingPage() {
  const navigate = useNavigate()
  const { isAuthenticated, loading } = useAuth()

  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate('/dashboard')
    }
  }, [isAuthenticated, loading, navigate])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">LATAM Exec Scan</h1>
        <p className="text-xl mb-8 opacity-90">
          Base de datos de ejecutivos verificados para América Latina
        </p>
        <button
          onClick={() => navigate('/auth')}
          className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
        >
          Comenzar
        </button>
      </div>
    </div>
  )
}