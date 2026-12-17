import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.ts'

// "Porteiro": se não estiver logado, manda para /login; senão mostra a página
// « Videur » : si on n'est pas connecté, on renvoie vers /login ; sinon on affiche la page
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { utilisateur } = useAuth()

  if (!utilisateur) return <Navigate to="/login" replace />

  return children
}

export default ProtectedRoute
