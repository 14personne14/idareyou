import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './context/AuthContext.tsx'
import './index.css'
import App from './App.tsx'

// BrowserRouter liga as rotas; AuthProvider compartilha o usuário logado com todo o app
// BrowserRouter active les routes ; AuthProvider partage l'utilisateur connecté avec toute l'appli
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
