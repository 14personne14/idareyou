import { createContext, useState, type ReactNode } from 'react'
import type { Utilisateur } from '../types/user.ts'

type AuthContextType = {
  utilisateur: Utilisateur | null
  connexion: (utilisateur: Utilisateur, token: string) => void
  deconnexion: () => void
}

// A "caixa" compartilhada: qualquer componente pode ler quem está logado
// La « boîte » partagée : n'importe quel composant peut lire qui est connecté
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null)

// Envolve o app inteiro e guarda o usuário logado
// Enveloppe toute l'application et garde l'utilisateur connecté
export function AuthProvider({ children }: { children: ReactNode }) {
  // Lê do localStorage para continuar logado após um F5
  // Lu depuis le localStorage pour rester connecté après un F5
  const [utilisateur, setUtilisateur] = useState<Utilisateur | null>(() => {
    const sauvegarde = localStorage.getItem('utilisateur')
    return sauvegarde ? JSON.parse(sauvegarde) : null
  })

  // Guarda o token e o usuário depois do login
  // Garde le token et l'utilisateur après la connexion
  function connexion(nouvelUtilisateur: Utilisateur, token: string) {
    localStorage.setItem('token', token)
    localStorage.setItem('utilisateur', JSON.stringify(nouvelUtilisateur))
    setUtilisateur(nouvelUtilisateur)
  }

  // Apaga tudo
  // On efface tout
  function deconnexion() {
    localStorage.removeItem('token')
    localStorage.removeItem('utilisateur')
    setUtilisateur(null)
  }

  return (
    <AuthContext.Provider value={{ utilisateur, connexion, deconnexion }}>
      {children}
    </AuthContext.Provider>
  )
}
