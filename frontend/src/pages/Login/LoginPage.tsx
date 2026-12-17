import { useState } from 'react'

// Formato das props: a função que o App passa para saber que o login deu certo
// Format des props : la fonction que App passe pour savoir que la connexion a réussi
type LoginProps = {
  onConnexion: (utilisateur: { username: string; is_admin: boolean }, token: string) => void
}

function Login({ onConnexion }: LoginProps) {
  // Estados do formulário (inputs controlados), do carregamento e do erro
  // États du formulaire (inputs contrôlés), du chargement et de l'erreur
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')

  async function connecter(event: React.FormEvent) {
    // Impede o navegador de recarregar a página
    // Empêche le navigateur de recharger la page
    event.preventDefault()
    setChargement(true)
    setErreur('')
    try {
      // Envia usuário e senha para a API (POST com corpo em JSON)
      // Envoie l'utilisateur et le mot de passe à l'API (POST avec un corps JSON)
      const reponse = await fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const donnees = await reponse.json()

      // Se a API respondeu com erro (ex.: senha errada), mostra a mensagem dela
      // Si l'API répond avec une erreur (ex. : mauvais mot de passe), on affiche son message
      if (!reponse.ok) throw new Error(donnees.message)

      // Deu certo: avisa o App e passa o usuário e o token (JWT)
      // Réussi : on prévient App et on lui passe l'utilisateur et le token (JWT)
      onConnexion(donnees.user, donnees.token)
    } catch (e) {
      setErreur(e instanceof Error ? e.message : 'Connexion impossible.')
    } finally {
      // Roda sempre, com sucesso ou erro
      // S'exécute toujours, en cas de succès ou d'erreur
      setChargement(false)
    }
  }

  return (
    <section>
      <h1>Connexion</h1>

      {/* Ao enviar o formulário, chama connecter() / À l'envoi du formulaire, on appelle connecter() */}
      <form onSubmit={connecter}>
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Nom d'utilisateur"
        />
        {/* type="password" esconde o que é digitado / type="password" masque la saisie */}
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Mot de passe"
        />
        {/* Botão desativado durante o carregamento / Bouton désactivé pendant le chargement */}
        <button type="submit" disabled={chargement}>
          {chargement ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>

      {/* Só aparece se houver erro / N'apparaît que s'il y a une erreur */}
      {erreur && <p className="erreur">{erreur}</p>}
    </section>
  )
}

export default Login
