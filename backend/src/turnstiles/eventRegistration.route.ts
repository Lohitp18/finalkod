import { Router, Request, Response } from 'express';
import { EventRegistrationModel } from '../workspace/EventRegistration.model';

export const eventRegistrationRouter = Router();

eventRegistrationRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { name, phone, usn, paymentMode, utr, ticketNumber, eventName } = req.body as {
      name: string;
      phone: string;
      usn: string;
      paymentMode: 'cash' | 'online';
      utr?: string;
      ticketNumber?: string;
      eventName?: string;
    };

    if (!name || !phone || !usn || !paymentMode) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    if (paymentMode === 'online' && !utr) {
      return res.status(400).json({ message: 'UTR is required for online payments' });
    }

    const created = await EventRegistrationModel.create({
      name,
      phone,
      usn,
      paymentMode,
      utr: paymentMode === 'online' ? utr : undefined,
      ticketNumber,
      eventName,
    });

    return res.status(201).json({ id: created._id });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
});


