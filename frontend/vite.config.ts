import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), '');

	// Parse allowed hosts from environment
	const getAllowedHosts = () => {
		const defaultHosts = ['localhost', '127.0.0.1'];
		if (env.VITE_ALLOWED_HOSTS) {
			const additionalHosts = env.VITE_ALLOWED_HOSTS.split(',').map((host) => host.trim());
			return [...defaultHosts, ...additionalHosts];
		}
		return defaultHosts;
	};

	// Determine if we're serving from a remote domain (not localhost)
	const isRemoteFrontend = Boolean(
		env.FRONTEND_URL &&
		!env.FRONTEND_URL.includes('localhost') &&
		!env.FRONTEND_URL.includes('127.0.0.1')
	);

	return {
		plugins: [react()],
		define: {
			// Pass through environment URLs directly - NODE_ENV decides which URLs are set in .env
			'import.meta.env.VITE_API_BASE_URL': JSON.stringify(env.VITE_API_BASE_URL || 'http://localhost:5000/api'),
			'import.meta.env.VITE_BACKEND_URL': JSON.stringify(env.VITE_BACKEND_URL || 'http://localhost:5000'),
		},
		server: {
			host: env.HOST || '0.0.0.0',
			port: 3000,
			allowedHosts: getAllowedHosts(),
			// Verifica os arquivos de tempos em tempos: no Docker com Windows, o Vite não recebe o aviso de "arquivo salvo"
			// Vérifie les fichiers régulièrement : avec Docker sous Windows, Vite ne reçoit pas l'avis « fichier enregistré »
			watch: {
				usePolling: true,
				interval: 300,
			},
			// Disable HMR when served from a remote domain to prevent
			// the browser attempting ws to localhost:3000 on production.
			hmr: isRemoteFrontend || process.env.NODE_ENV === 'production' ? false : {
				host: 'localhost',
				port: 3000,
				protocol: 'ws',
			},
		},
		preview: {
			host: env.HOST || '0.0.0.0',
			port: 3000,
			allowedHosts: getAllowedHosts(),
		},
	};
});
