const mongoose = require("mongoose")

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  localOfStorage: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
    default: 'default-thumbnail.jpg'
  },
  duration: {
    type: Number, // em segundos
    required: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    required: true
  },
  tags: [String],
  level: {
    type: String,
    enum: ['iniciante', 'intermediario', 'avancado'],
    default: 'iniciante'
  },
  chunksNumber: {
    type: Number ,
    required: true
  },
  videoSize: {
    type: Number,
    required: true
  },
  statistics: {
    views: {
      type: Number,
      default: 0
    },
    likes: {
      type: Number,
      default: 0
    },
    comments: {
      type: Number,
      default: 0
    }
  },
  PublicationDate: Date,
}, {
  timestamps: true
});

module.exports = mongoose.model('Video', videoSchema);