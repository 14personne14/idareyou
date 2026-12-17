import { apiFetch } from './api.ts'
import type { Utilisateur } from '../types/user.ts'

// Envia usuário e senha; a API devolve o token e o usuário
// Envoie l'utilisateur et le mot de passe ; l'API renvoie le token et l'utilisateur
export async function login(username: string, password: string) {
  const donnees = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
  return { token: donnees.token as string, utilisateur: donnees.user as Utilisateur }
}
