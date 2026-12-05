const express = require('express');
const User = require('../models/user');
const passport = require('passport');

const router = express.Router();

router.post('/register', async (req, res, next) => {
  const { email, password } = req.body || {};
  const normalizedEmail =
    typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ message: 'Enter a valid email address.' });
  }

  if (typeof password !== 'string' || password.length < 15) {
    return res.status(400).json({
      message: 'Use a password with at least 15 characters.'
    });
  }

  try {
    // Wait for MongoDB's unique email index before creating accounts.
    await User.init();

    // The plugin hashes the password and saves the account.
    await User.register(new User({ email: normalizedEmail }), password);

    return res.status(201).json({ message: 'Account created.' });
  } catch (error) {
    if (error.name === 'UserExistsError' || error.code === 11000) {
      return res.status(409).json({ message: 'That email is already registered.' });
    }

    return next(error);
  }
});

router.post(
  '/login',
  (req, res, next) => {
    const { email, password } = req.body || {};

    if (typeof email !== 'string' || !email.trim() ||
        typeof password !== 'string' || !password) {
      return res.status(400).json({ message: 'Enter your email and password.' });
    }

    req.body.email = email.trim().toLowerCase();
    next();
  },
  passport.authenticate('local'),
  (req, res) => {
    res.json({ message: 'Logged in.', email: req.user.email });
  }
);

router.get('/login', (req, res) => {
  if (req.isAuthenticated()) {
    return res.redirect('/home');
  }

  return res.render('login', { title: 'Login' });
});

router.get('/register', (req, res) => {
  if (req.isAuthenticated()) {
    return res.redirect('/home');
  }

  return res.render('register', { title: 'Register' });
});

router.post('/logout', (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(401).send('You are already signed out.');
  }

  req.logout((error) => {
    if (error) {
      return next(error);
    }

    return res.redirect(303, '/home');
  });
});

module.exports = router;