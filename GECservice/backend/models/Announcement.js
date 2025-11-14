const mongoose = require('mongoose');

const AnnouncementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, default: 'Update' }, // e.g., Update, Schedule
  date: { type: Date }, // optional date/time for events
  time: { type: String }, // optional display string for time
  location: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Announcement', AnnouncementSchema);
