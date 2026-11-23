import { app } from './app';

const PORT = process.env.PORT ?? 3000;

app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`);
});

/*C12
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes';
import usersRoutes from './routes/users.routes';
import childrenRoutes from './routes/children.routes';
import activitiesRoutes from './routes/activities.routes';
import completionsRoutes from './routes/completions.routes';
import activityTemplatesRoutes from './routes/activity-templates.routes';

import { errorHandler } from './middlewares/error.middleware';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/children', childrenRoutes);
app.use('/activities', activitiesRoutes);
app.use('/completions', completionsRoutes);
app.use('/activity-templates', activityTemplatesRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use(errorHandler);

const PORT = process.env.PORT ?? 3000;

app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`);
});

export default app;*/
