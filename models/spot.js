const mongoose = require('mongoose');

const levels = ['Low', 'Medium', 'High'];

const spotSchema = new mongoose.Schema({
  location: { type: String, required: true, trim: true, maxlength: 120 },
  noiseLevel: { type: String, required: true, enum: levels },
  crowdLevel: { type: String, required: true, enum: levels },
  powerOutlets: {
    type: String,
    required: true,
    enum: ['None', 'Some', 'Lots']
  },
  expiresAt: {
    type: Date,
    required: true,
    default: () => new Date(Date.now() + 60 * 60 * 1000)
  }
}, { timestamps: true });

spotSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Spot', spotSchema);