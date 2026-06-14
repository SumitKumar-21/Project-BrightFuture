const router = require('express').Router();
const db = require('../data/store');

router.get('/', (req, res) => {
  res.render('index', {
    title: 'EduHub — Exam Preparation Hub',
    exams: db.getExams(),
    updates: db.getUpdates().slice(0, 4),
  });
});

router.get('/exams', (req, res) => {
  res.render('exams', {
    title: 'All Exams — EduHub',
    exams: db.getExams(),
  });
});

module.exports = router;