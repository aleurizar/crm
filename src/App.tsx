import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LandingPage } from './pages/Landing'
import { AuthPage } from './pages/Auth'
import { DashboardPage } from './pages/Dashboard'
import { PrivateRoute } from './components/shared/PrivateRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<div className="p-8">404 - No encontrado</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App