import Counter from '../models/Counter.js';

export const generateOrderId = async () => {
  const year = new Date().getFullYear();
  const counterId = `order_${year}`;

  const counter = await Counter.findOneAndUpdate(
    { _id: counterId },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  const padded = String(counter.seq).padStart(6, '0');
  return `CHP-${year}-${padded}`;
};
