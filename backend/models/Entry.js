const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
    },
    mood: {
      type: String,
      enum: ['😊', '😐', '😔', '😡', '😴'],
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Done'],
      default: 'Pending',
    },
    notes: {
      type: String, // Optional field for extra notes/reflection
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Entry', entrySchema);
