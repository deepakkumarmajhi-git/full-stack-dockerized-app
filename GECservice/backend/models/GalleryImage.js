const mongoose = require('mongoose');

const GalleryImageSchema = new mongoose.Schema({
  title: { type: String },
  year: { type: Number }, // e.g., 2025
  // Either store a URL (string) OR binary image Buffer:
  imageUrl: { type: String }, 
  imageData: {
    data: Buffer,
    contentType: String
  },
  filename: { type: String } // original filename if uploaded
}, { timestamps: true });

module.exports = mongoose.model('GalleryImage', GalleryImageSchema);
