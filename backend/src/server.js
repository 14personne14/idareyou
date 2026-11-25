import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import pg from 'pg';
import { createServer } from 'http';

// Environment variables configuration
dotenv.config();

// Determine allowed origins based on environment
const getAllowedOrigins = () => {
	const origins = ['http://localhost:3000'];

	// Add frontend URL if defined
	if (process.env.FRONTEND_URL) {
		origins.push(process.env.FRONTEND_URL);
	}

	// Add additional allowed origins from environment variable
	if (process.env.CORS_ALLOWED_ORIGINS) {
		const additionalOrigins = process.env.CORS_ALLOWED_ORIGINS.split(',').map((origin) => origin.trim());
		origins.push(...additionalOrigins);
	}

	return origins;
};

const app = express();
const server = createServer(app);
const PORT = 5000;

// PostgreSQL database configuration
const { Pool } = pg;
const pool = new Pool({
	user: process.env.POSTGRES_USER,
	host: process.env.POSTGRES_HOST,
	database: process.env.POSTGRES_DB,
	password: process.env.POSTGRES_PASSWORD,
	port: process.env.POSTGRES_PORT,
});

app.use(helmet());
app.use(
	cors({
		origin: getAllowedOrigins(),
		credentials: true,
	})
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================= HEALTH API ROUTES =======================

// Health check route
app.get('/api/health', (req, res) => {
	res.status(200).json({
		status: 'OK',
		message: `API is working`,
		uptime: process.uptime(),
		timestamp: new Date().toISOString(),
	});
});

// Database test route
app.get('/api/test-db', async (req, res) => {
	try {
		// Check if the test_health table exists and contains the expected row
		const tableCheck = await pool.query(`
			SELECT EXISTS (
				SELECT FROM information_schema.tables 
				WHERE table_name = 'test_health'
			) AS exists
		`);
		if (!tableCheck.rows[0].exists) {
			return res.status(500).json({
				status: 'ERROR',
				message: "Table 'test_health' does not exist. Database not initialized properly.",
			});
		}

		const result = await pool.query('SELECT message FROM test_health LIMIT 1');
		const message = result.rows[0]?.message;

		if (message !== 'Database initialized successfully') {
			return res.status(500).json({
				status: 'ERROR',
				message: "Initialization row missing or incorrect in 'test_health' table.",
				foundMessage: message,
			});
		}

		res.status(200).json({
			status: 'OK',
			message: 'Database connection and initialization verified',
			initMessage: message,
			uptime: process.uptime(),
			timestamp: new Date().toISOString(),
		});
	} catch (error) {
		console.error('Database connection or initialization failed:', error);
		res.status(500).json({
			status: 'ERROR',
			message: 'Database connection or initialization failed',
			error: error.message,
		});
	}
});
















// ======================= ERROR HANDLING =======================

app.use('*', (req, res) => {
	res.status(404).json({
		status: 'ERROR',
		message: `Route not found: ${req.originalUrl}`,
	});
});

// Global error handler
app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(500).json({
		status: 'ERROR',
		message: "An unexpected internal error occurred. Please try again later.",
	});
});

// Graceful shutdown handling
process.on('SIGTERM', () => {
	console.log('🛑 Stopping server...');
	pool.end();
	process.exit(0);
});

process.on('SIGINT', () => {
	console.log('🛑 Stopping server...');
	pool.end();
	process.exit(0);
});

// ====================== SERVER STARTUP =======================

// Server startup
server.listen(PORT, '0.0.0.0', () => {
	console.log(`------------------------------------------------------------`);
	console.log(`🚀 NextGame API accessible at http://localhost:${PORT}`);
});