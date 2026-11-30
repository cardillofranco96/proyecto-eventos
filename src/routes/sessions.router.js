import { Router } from 'express';
import passport from 'passport';
import {
	current,
	getSessions,
	login,
	logout,
	register
} from '../controllers/sessions.controller.js';

const router = Router();

function authenticate(strategy) {
  return (req, res, next) => {
    passport.authenticate(strategy, { session: false }, (error, user, info) => {
      if (error) {
        return next(error);
      }

      if (!user) {
        return res.status(info?.statusCode || 401).json({
          status: 'error',
          message: info?.message || 'No autenticado'
        });
      }

      req.user = user;
      return next();
    })(req, res, next);
  };
}

router.get('/', getSessions);
router.post('/register', authenticate('register'), register);
router.post('/login', authenticate('login'), login);
router.get('/current', authenticate('current'), current);
router.post('/logout', logout);

export default router;