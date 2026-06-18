import mongoose from 'mongoose';

const scanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false, // Make false for anonymous scans
  },
  originalImage: {
    type: String,
    required: true,
  },
  heatmapImage: {
    type: String,
  },
  prediction: {
    type: String,
    enum: ['Authentic', 'Deepfake', 'Manipulated'],
    required: true,
  },
  confidenceScore: {
    type: Number,
    required: true,
  },
  isFake: {
    type: Boolean,
    required: true,
  },
  anomalies: [{
    type: String,
  }],
  scanTimeMs: {
    type: Number,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Scan', scanSchema);
