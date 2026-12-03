const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  // Invalid MongoDB ObjectId
  if (err.name === 'CastError') {
    return res.status(404).json({ success: false, message: 'Resource not found' });
  }

  // Duplicate unique field (e.g. email)
  if (err.code === 11000) {
    return res.status(400).json({ success: false, message: 'Duplicate value: email already exists' });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(e => e.message).join(', ');
    return res.status(400).json({ success: false, message });
  }

  res.status(500).json({ success: false, message: err.message || 'Server error' });
};

module.exports = errorHandler;
