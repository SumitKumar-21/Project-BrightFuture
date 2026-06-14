const router = require('express').Router();
const db = require('../data/store');
const { requireLogin } = require('../middleware/auth');

router.get('/', requireLogin, (req, res) => {
  const user = db.findUserById(req.session.user.id);
  const savedResources = db.getResources().filter(r => user.savedResources.includes(r.id));
  res.render('dashboard', {
    title: 'Dashboard — EduHub',
    dbUser: user,
    savedResources,
    exams: db.getExams(),
    updates: db.getUpdates().slice(0, 3),
  });
});

module.exports = router;