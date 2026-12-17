import { Link, NavLink, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.ts'
import styles from './Navbar.module.css'

// Menu que aparece no topo de todas as páginas
// Menu affiché en haut de toutes les pages
function Navbar() {
  const { utilisateur, deconnexion } = useAuth()
  const navigate = useNavigate()

  // Sai da conta e volta para a página inicial
  // Se déconnecte et revient à l'accueil
  function sortir() {
    deconnexion()
    navigate('/')
  }

  // NavLink recebe isActive: assim destacamos a página atual
  // NavLink reçoit isActive : on met ainsi en valeur la page actuelle
  const classeLien = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.lien} ${styles.actif}` : styles.lien

  return (
    <header className={styles.barre}>
      <Link to="/" className={styles.logo}>
        I Dare You
      </Link>

      <nav className={styles.liens}>
        <NavLink to="/" end className={classeLien}>
          Accueil
        </NavLink>
        <NavLink to="/defis" className={classeLien}>
          Mes défis
        </NavLink>
      </nav>

      {/* Logado → nome + sair; senão → botão de login */}
      {/* Connecté → nom + déconnexion ; sinon → bouton de connexion */}
      <div className={styles.compte}>
        {utilisateur ? (
          <>
            <span className={styles.nom}>{utilisateur.username}</span>
            <button onClick={sortir}>Déconnexion</button>
          </>
        ) : (
          <Link to="/login" className="bouton-principal">
            Connexion
          </Link>
        )}
      </div>
    </header>
  )
}

export default Navbar
