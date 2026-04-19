const mongoose = require('mongoose');
const bcrypt = require("bcrypt")

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ['owner', 'mester', 'adm', 'aluno'],
    required: true
  },

  profilePic: {
    type: String,
    default: 'default-avatar.png'
  },
  courses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post'
  }],
  wasCreatedAt: {
    type: Date,
    default: Date.now
  },
  active: {
    type: Boolean,
    default: false
  }}, {
  timestamps: true
});

userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};


module.exports = mongoose.model('User', userSchema);