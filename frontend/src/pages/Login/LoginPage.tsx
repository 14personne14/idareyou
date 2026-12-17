import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth.ts'
import { login } from '../../services/authService.ts'
import styles from './LoginPage.module.css'

function LoginPage() {
  const { utilisateur, connexion } = useAuth()
  const navigate = useNavigate()

  // Estados do formulário (inputs controlados), do carregamento e do erro
  // États du formulaire (inputs contrôlés), du chargement et de l'erreur
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')

  // Já está logado? Não precisa ver o login
  // Déjà connecté ? Pas besoin de voir la connexion
  if (utilisateur) return <Navigate to="/" replace />

  async function connecter(event: React.FormEvent) {
    // Impede o navegador de recarregar a página
    // Empêche le navigateur de recharger la page
    event.preventDefault()
    setChargement(true)
    setErreur('')
    try {
      // A conversa com a API fica no authService
      // La discussion avec l'API se trouve dans authService
      const resultat = await login(username, password)
      connexion(resultat.utilisateur, resultat.token)
      navigate('/')
    } catch (e) {
      setErreur(e instanceof Error ? e.message : 'Connexion impossible.')
    } finally {
      // Roda sempre, com sucesso ou erro
      // S'exécute toujours, en cas de succès ou d'erreur
      setChargement(false)
    }
  }

  return (
    <section className={styles.page}>
      <div className={styles.carte}>
        <span className={styles.emoji}>🎲</span>
        <h1 className={styles.titre}>Connexion</h1>
        <p className={styles.sousTitre}>Prêt à relever les défis ?</p>

        <form onSubmit={connecter} className={styles.formulaire}>
          {/* label + input: clicar no texto foca o campo */}
          {/* label + input : cliquer sur le texte sélectionne le champ */}
          <label className={styles.champ}>
            Nom d'utilisateur
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Jean"
              autoComplete="username"
              required
            />
          </label>

          <label className={styles.champ}>
            Mot de passe
            {/* type="password" esconde o que é digitado / type="password" masque la saisie */}
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••"
              autoComplete="current-password"
              required
            />
          </label>

          {/* Só aparece se houver erro / N'apparaît que s'il y a une erreur */}
          {erreur && <p className="erreur">{erreur}</p>}

          {/* Botão desativado durante o carregamento / Bouton désactivé pendant le chargement */}
          <button type="submit" className="bouton-principal" disabled={chargement}>
            {chargement ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default LoginPage
