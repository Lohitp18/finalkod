import { Schema, model } from 'mongoose';

const FoodRegistrationSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    usn: { type: String, required: true },
    paymentMode: { type: String, enum: ['cash', 'online'], required: true },
    utr: { type: String },
    ticketNumber: { type: String },
    itemName: { type: String },
  },
  { timestamps: true }
);

export const FoodRegistrationModel = model('FoodRegistration', FoodRegistrationSchema);


