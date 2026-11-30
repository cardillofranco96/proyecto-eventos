import { Strategy as CustomStrategy } from 'passport-custom';
import {
  LoginError,
  loginUser,
  registerUser,
  RegistrationError
} from '../services/sessions.service.js';
import { verifyToken } from '../utils/jwt.js';

function handleStrategyError(error, done) {
  if (error instanceof RegistrationError || error instanceof LoginError) {
    return done(null, false, {
      statusCode: error.statusCode,
      message: error.message
    });
  }

  return done(error);
}

export function configurePassport(passport) {
  passport.use(
    'register',
    new CustomStrategy(async (req, done) => {
      try {
        return done(null, await registerUser(req.body));
      } catch (error) {
        return handleStrategyError(error, done);
      }
    })
  );

  passport.use(
    'login',
    new CustomStrategy(async (req, done) => {
      try {
        return done(null, await loginUser(req.body));
      } catch (error) {
        return handleStrategyError(error, done);
      }
    })
  );

  passport.use(
    'current',
    new CustomStrategy((req, done) => {
      const token = req.cookies?.currentUser;
      if (!token) {
        return done(null, false, { message: 'No autenticado' });
      }

      try {
        const payload = verifyToken(token);
        if (
          !payload ||
          typeof payload.id !== 'string' ||
          typeof payload.email !== 'string' ||
          typeof payload.role !== 'string'
        ) {
          return done(null, false, { message: 'No autenticado' });
        }

        return done(null, {
          id: payload.id,
          email: payload.email,
          role: payload.role
        });
      } catch {
        return done(null, false, { message: 'No autenticado' });
      }
    })
  );
}
