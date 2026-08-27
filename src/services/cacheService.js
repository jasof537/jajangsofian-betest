const redis = require('../config/redis');
const PREFIX = 'user-info:';
async function get(key) { try { return await redis.get(PREFIX + key); } catch { return null; } }
async function set(key, value, ttl = 60) { try { await redis.set(PREFIX + key, JSON.stringify(value), 'EX', ttl); } catch {} }
async function del(key) { try { await redis.del(PREFIX + key); } catch {} }
module.exports = { get, set, del };
