import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext.tsx'

// Atalho para ler o AuthContext: const { utilisateur } = useAuth()
// Raccourci pour lire l'AuthContext : const { utilisateur } = useAuth()
export function useAuth() {
  const contexte = useContext(AuthContext)
  if (!contexte) throw new Error('useAuth doit être utilisé dans <AuthProvider>')
  return contexte
}
