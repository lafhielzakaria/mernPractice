import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
  {
    brand: { type: String, required: [true, 'Car brand is required'], trim: true },
    model: { type: String, required: [true, 'Car model is required'], trim: true },
    year: { type: Number, required: [true, 'Car year is required'], min: 1886 },
    color: { type: String, trim: true },
    price: { type: Number, required: [true, 'Car price is required'], min: 0 },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
  },
  { timestamps: true }
);

export default mongoose.model('Car', carSchema);
