import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';

/**
 * Controllers
 */
import authRoutes from './controllers/login.controller';
import userRoutes from './controllers/user.controller';
import appointmentRoutes from './controllers/appointment.controller';
import reportRoutes from './controllers/reports.controller';
import patientRoutes from './controllers/patients.controller';
import revenueRoutes from './controllers/revenue,controller';
import invoiceRoutes from './controllers/invoice.controller'
import paymentRoutes from './controllers/payment.controller';

dotenv.config();
const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const allowedOrigins = [
  process.env.CORS_ORIGIN_LOCAL,
  process.env.CORS_ORIGIN_DEV,
].map(o => o?.replace(/\/$/, '')).filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);

      callback(new Error(`CORS not allowed for origin: ${origin}`));
    },
    credentials: true,
  })
);

/**
 * API Routes
 */
app.use('/', authRoutes);
app.use('/user', userRoutes);
app.use('/appointment', appointmentRoutes);
app.use('/reports', reportRoutes);
app.use('/patients', patientRoutes);
app.use('/revenue', revenueRoutes);
app.use('/invoice', invoiceRoutes);
app.use('/payment', paymentRoutes);


app.get('/', (request, response) =>
  response.json({
    ok: true,
    timestamp: new Date().toISOString(),
  })
);

if (process.env.NODE_ENV === 'development') {
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

export default app;
