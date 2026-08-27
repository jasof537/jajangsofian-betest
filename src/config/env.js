require('dotenv').config();
module.exports = {
  port: Number(process.env.PORT || 3000),
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/db_jajangsofian_betest',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379'
};
