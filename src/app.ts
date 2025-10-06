import express from 'express';
import statusRoutes from './routes/statusRoutes';
import employeeRoutes from './routes/employeeRoutes';
import leaveRequestRoutes from './routes/leaveRequestRoutes';
import applicationRoutes from './routes/applicationRoutes';

const app = express();
app.use(express.json());

app.use('/v1/status', statusRoutes);
app.use('/v1/employees', employeeRoutes);
app.use('/v1/leave_requests', leaveRequestRoutes);
app.use('/v1/applications', applicationRoutes);

export default app;