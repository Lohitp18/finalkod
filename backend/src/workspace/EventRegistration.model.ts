import { Schema, model } from 'mongoose';

const EventRegistrationSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    usn: { type: String, required: true },
    paymentMode: { type: String, enum: ['cash', 'online'], required: true },
    utr: { type: String },
    ticketNumber: { type: String },
    eventName: { type: String },
  },
  { timestamps: true }
);

export const EventRegistrationModel = model('EventRegistration', EventRegistrationSchema);


