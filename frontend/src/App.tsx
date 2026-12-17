import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'
import HomePage from './pages/Home/HomePage.tsx'
import LoginPage from './pages/Login/LoginPage.tsx'
import ChallengesHistoryPage from './pages/ChallengesHistory/ChallengesHistoryPage.tsx'
import './App.css'

function App() {
  return (
    <>
      {/* O menu fica fora de <Routes>: aparece em todas as páginas */}
      {/* Le menu est en dehors de <Routes> : il apparaît sur toutes les pages */}
      <Navbar />

      {/* Cada Route liga um endereço a uma página */}
      {/* Chaque Route associe une adresse à une page */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* Só para quem está logado / Réservé aux personnes connectées */}
        <Route
          path="/defis"
          element={
            <ProtectedRoute>
              <ChallengesHistoryPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  )
}

export default App
