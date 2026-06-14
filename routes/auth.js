const router = require('express').Router();
const bcrypt = require('bcryptjs');
const db = require('../data/store');

router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  res.render('login', { title: 'Login — EduHub', tab: req.query.tab || 'login', next: req.query.next || '/' });
});

router.post('/login', (req, res) => {
  const { email, password, next } = req.body;
  const user = db.findUserByEmail(email);
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    req.flash('error', 'Invalid email or password.');
    return res.redirect('/auth/login');
  }
  req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
  req.flash('success', `Welcome back, ${user.name.split(' ')[0]}!`);
  res.redirect(next && next.startsWith('/') ? next : '/dashboard');
});

router.post('/register', (req, res) => {
  const { name, email, password, confirm } = req.body;
  if (password !== confirm) {
    req.flash('error', 'Passwords do not match.');
    return res.redirect('/auth/login?tab=register');
  }
  if (db.findUserByEmail(email)) {
    req.flash('error', 'An account with that email already exists.');
    return res.redirect('/auth/login?tab=register');
  }
  const user = db.createUser({ name, email, password });
  req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
  req.flash('success', 'Account created! Welcome to EduHub.');
  res.redirect('/dashboard');
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

module.exports = router;
