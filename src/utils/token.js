// src/utils/token.js
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

exports.createAccessToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: process.env.ACCESS_TOKEN_EXP || '15m' });

exports.createRefreshToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: process.env.REFRESH_TOKEN_EXP || '7d' });

exports.verifyToken = (token) => jwt.verify(token, JWT_SECRET);
