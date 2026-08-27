module.exports = (err, req, res, next) => {
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err.code === 11000) return res.status(409).json({ message: `Duplicate value for ${Object.keys(err.keyPattern).join(', ')}` });
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
};
