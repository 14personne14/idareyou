// Endereço da API, vindo do .env (VITE_API_BASE_URL)
// Adresse de l'API, venant du .env (VITE_API_BASE_URL)
const API_URL = import.meta.env.VITE_API_BASE_URL

// Função base para falar com o backend: junta a URL, envia JSON e o token, e trata os erros
// Fonction de base pour parler au backend : ajoute l'URL, envoie du JSON et le token, et gère les erreurs
export async function apiFetch(chemin: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token')

  const reponse = await fetch(`${API_URL}${chemin}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      // Se estiver logado, manda o token (crachá) junto
      // Si on est connecté, on envoie le token (badge) avec
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })

  const donnees = await reponse.json()

  // Se a API respondeu com erro, lança a mensagem dela
  // Si l'API répond avec une erreur, on lance son message
  if (!reponse.ok) throw new Error(donnees.message)

  return donnees
}
