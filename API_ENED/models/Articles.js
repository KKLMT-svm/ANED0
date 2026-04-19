const mongoose = require('mongoose');
const bcrypt = require("bcrypt")

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  summary: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
    default: 'default-thumbnail.jpg'
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    required: true,
  },
  content: String,
  tags: [String],
  statistics: {
    views: {
      type: Number,
      default: 0
    },

    coments: {
      type: Number,
      default: 0
    }
  },
  postedAtDate: Date,
}, {
  timestamps: true
});

module.exports = mongoose.model('Article', articleSchema);