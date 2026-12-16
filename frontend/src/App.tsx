import { useState } from 'react'
import Login from './pages/Login.tsx'
import './App.css'

// Formato do usuário devolvido pela API
// Format de l'utilisateur renvoyé par l'API
type Utilisateur = { username: string; is_admin: boolean }

function App() {
  // Usuário logado (ou null). Lê do localStorage para continuar logado após um F5
  // Utilisateur connecté (ou null). Lu depuis le localStorage pour rester connecté après un F5
  const [utilisateur, setUtilisateur] = useState<Utilisateur | null>(() => {
    const sauvegarde = localStorage.getItem('utilisateur')
    return sauvegarde ? JSON.parse(sauvegarde) : null
  })

  // Chamada pelo Login quando dá certo: guarda o token e o usuário
  // Appelée par Login en cas de succès : on garde le token et l'utilisateur
  function connexion(nouvelUtilisateur: Utilisateur, token: string) {
    localStorage.setItem('token', token)
    localStorage.setItem('utilisateur', JSON.stringify(nouvelUtilisateur))
    setUtilisateur(nouvelUtilisateur)
  }

  // Apaga tudo e volta para o login
  // On efface tout et on revient à la connexion
  function deconnexion() {
    localStorage.removeItem('token')
    localStorage.removeItem('utilisateur')
    setUtilisateur(null)
  }

  return (
    <main>
      {/* Logado → boas-vindas; senão → formulário de login */}
      {/* Connecté → message de bienvenue ; sinon → formulaire de connexion */}
      {utilisateur ? (
        <section>
          <h1>Bonjour, {utilisateur.username} !</h1>
          <p>Vous êtes connecté{utilisateur.is_admin && ' (admin)'}.</p>
          <button onClick={deconnexion}>Se déconnecter</button>
        </section>
      ) : (
        <Login onConnexion={connexion} />
      )}
    </main>
  )
}

export default App
