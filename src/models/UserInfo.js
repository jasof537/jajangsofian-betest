const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true, index: true },
  fullName: { type: String, required: true, trim: true },
  accountNumber: { type: String, required: true, unique: true, index: true },
  emailAddress: { type: String, required: true, unique: true, lowercase: true, trim: true },
  registrationNumber: { type: String, required: true, unique: true, index: true },
  role: { type: String, enum: ['ADMIN', 'USER'], required: true, index: true }
}, { timestamps: true });
schema.index({ role: 1, fullName: 1 });
module.exports = mongoose.model('UserInfo', schema);
