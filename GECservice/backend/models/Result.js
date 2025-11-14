const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
  participantName: { type: String, required: true },
  event: { type: String, required: true },
  position: { type: String }, // e.g., 1st Place
  score: { type: String } // e.g., 95/100
}, { timestamps: true });

module.exports = mongoose.model('Result', ResultSchema);
