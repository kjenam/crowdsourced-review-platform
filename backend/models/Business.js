import mongoose from 'mongoose';

const businessSchema = new mongoose.Schema({
  placeId: { type: String, unique: true, sparse: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  address: String,
  location: {
    lat: Number,
    lng: Number
  },
  phoneNumber: String,
  photoUrl: String,
  photoReference: String,
  averageRating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Business', businessSchema);
