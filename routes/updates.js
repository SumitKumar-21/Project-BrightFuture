const router = require('express').Router();
const db = require('../data/store');

router.get('/', (req, res) => {
  const { exam, category } = req.query;
  const filters = {};
  if (exam)     filters.exam     = exam;
  if (category) filters.category = category;
  res.render('updates', {
    title: 'Updates & Notifications — EduHub',
    updates: db.getUpdates(filters),
    exams: db.getExams(),
    categories: db.categories,
    filters: { exam: exam||'', category: category||'' },
  });
});

module.exports = router;