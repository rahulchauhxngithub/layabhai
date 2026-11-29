import { Router } from 'express';
import mongoose from 'mongoose';

const router = Router();

// "Are you alive?" check. Hosting services and monitors call this.
router.get('/', (req, res) => {
  const dbStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const dbOk = mongoose.connection.readyState === 1;

  res.status(dbOk ? 200 : 503).json({
    success: dbOk,
    status: dbOk ? 'ok' : 'degraded',
    uptimeSeconds: Math.round(process.uptime()),
    database: dbStates[mongoose.connection.readyState],
    time: new Date().toISOString(),
  });
});

export default router;
