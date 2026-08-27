const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  accountId: { type: String, required: true, unique: true, index: true },
  userName: { type: String, required: true },
  password: { type: String, required: true },
  lastLoginDateTime: { type: Date, default: null, index: true },
  userId: { type: String, required: true, index: true }
}, { timestamps: true });
module.exports = mongoose.model('AccountLogin', schema);
