const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: {
    type: String, required: true, unique: true, trim: true
  },
  email: {
    type: String, required: true, unique: true, lowercase: true
  },
  password: {
    type: String, required: true, minlength: 6
  }
}, { timestamps: true });

// Hash password trước khi lưu
UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// So sánh password
UserSchema.methods.comparePassword = async function (inputPassword) {
  return bcrypt.compare(inputPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);