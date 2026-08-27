const UserInfo = require('../models/UserInfo');
const cache = require('./cacheService');
async function list({ page=1, limit=20, search, role, sortBy='fullName', sortOrder='asc' }) {
  const filter = {};
  if (search) filter.$or = [{ fullName: new RegExp(search, 'i') }, { emailAddress: new RegExp(search, 'i') }, { accountNumber: new RegExp(search, 'i') }];
  if (role) filter.role = role;
  const safeSort = ['fullName','accountNumber','registrationNumber','role','createdAt'].includes(sortBy) ? sortBy : 'fullName';
  const sort = { [safeSort]: sortOrder === 'desc' ? -1 : 1 };
  const skip = (Number(page)-1) * Number(limit);
  const [items,total] = await Promise.all([UserInfo.find(filter).sort(sort).skip(skip).limit(Number(limit)).lean(), UserInfo.countDocuments(filter)]);
  return { items, page:Number(page), limit:Number(limit), total, totalPages:Math.ceil(total/Number(limit)) };
}
async function getById(userId) {
  const cached = await cache.get(userId); if (cached) return JSON.parse(cached);
  const item = await UserInfo.findOne({ userId }).lean();
  if (item) await cache.set(userId, item);
  return item;
}
async function getByAccountNumber(accountNumber) { return UserInfo.findOne({ accountNumber }).lean(); }
async function getByRegistrationNumber(registrationNumber) { return UserInfo.findOne({ registrationNumber }).lean(); }
async function create(data) { const item = await UserInfo.create(data); await cache.del(item.userId); return item.toObject(); }
async function update(userId, data) { const item = await UserInfo.findOneAndUpdate({userId}, data, {new:true, runValidators:true}).lean(); if (item) await cache.del(userId); return item; }
async function remove(userId) { const item = await UserInfo.findOneAndDelete({userId}).lean(); if (item) await cache.del(userId); return item; }
module.exports = { list, getById, getByAccountNumber, getByRegistrationNumber, create, update, remove };
