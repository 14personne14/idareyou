import { Link } from 'react-router'
import { useAuth } from '../../hooks/useAuth.ts'
import styles from './HomePage.module.css'

// Página inicial / Page d'accueil
function HomePage() {
  const { utilisateur } = useAuth()

  return (
    <section className={styles.page}>
      <h1 className={styles.titre}>I Dare You</h1>
      <p className={styles.texte}>Le jeu de défis à jouer entre amis ou en famille.</p>

      {/* Logado → atalho para os desafios; senão → convite para entrar */}
      {/* Connecté → raccourci vers les défis ; sinon → invitation à se connecter */}
      {utilisateur ? (
        <>
          <p>Bonjour, {utilisateur.username} !</p>
          <Link to="/defis" className="bouton-principal">
            Voir mes défis
          </Link>
        </>
      ) : (
        <Link to="/login" className="bouton-principal">
          Se connecter pour jouer
        </Link>
      )}
    </section>
  )
}

export default HomePage
