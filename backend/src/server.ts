import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import { eventRegistrationRouter } from './turnstiles/eventRegistration.route';
import { foodRegistrationRouter } from './turnstiles/foodRegistration.route';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URI as string;
const port = Number(process.env.PORT || 5000);

async function connectToDatabase(): Promise<void> {
  if (!mongoUri) {
    throw new Error('MONGO_URI is not set');
  }
  await mongoose.connect(mongoUri);
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.use('/api/register/event', eventRegistrationRouter);
app.use('/api/register/food', foodRegistrationRouter);

connectToDatabase()
  .then(() => {
    app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('Failed to start server:', err);
    process.exit(1);
  });


