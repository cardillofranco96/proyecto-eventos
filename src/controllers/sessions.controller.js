import { generateToken } from '../utils/jwt.js';

export function getSessions(req, res) {
  res.status(200).json({
    status: 'success',
    message: 'Ruta de sessions inicializada'
  });
}

export function register(req, res) {
  return res.status(201).json({ status: 'success', payload: req.user });
}

export function login(req, res) {
  const token = generateToken(req.user);
  res.cookie('currentUser', token, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 3600000,
    secure: process.env.NODE_ENV === 'production'
  });

  return res.status(200).json({
    status: 'success',
    message: 'Login correcto'
  });
}

export function current(req, res) {
  return res.status(200).json({ status: 'success', payload: req.user });
}

export function logout(req, res) {
  res.clearCookie('currentUser', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  });

  return res.status(200).json({
    status: 'success',
    message: 'Sesión cerrada'
  });
}