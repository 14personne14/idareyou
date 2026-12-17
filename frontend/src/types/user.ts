// Formato do usuário devolvido pela API (POST /api/auth/login)
// Format de l'utilisateur renvoyé par l'API (POST /api/auth/login)
export type Utilisateur = {
  id: number
  username: string
  is_admin: boolean
}
