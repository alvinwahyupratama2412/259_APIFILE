const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        message: 'Authorization token tidak ditemukan.'
      });
    }

    const [scheme, token] = authorization.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({
        message: 'Format token tidak valid. Gunakan Bearer Token.'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET.trim());
    req.user = decoded;

    return next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token tidak valid atau telah kedaluwarsa.'
    });
  }
}

module.exports = authMiddleware;
