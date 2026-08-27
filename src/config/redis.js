const Redis = require('ioredis');
const { redisUrl } = require('./env');
const redis = new Redis(redisUrl, { lazyConnect: true, maxRetriesPerRequest: 1 });
module.exports = redis;
