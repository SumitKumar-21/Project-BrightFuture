const router = require('express').Router();
const db = require('../data/store');
const { requireLogin } = require('../middleware/auth');

const GUEST_LIMIT = 6;

router.get('/', (req, res) => {
  const { exam, subject, standard, type, search } = req.query;
  const filters = {};
  if (exam)    filters.exam    = exam;
  if (subject) filters.subject = subject;
  if (standard)filters.standard= standard;
  if (type)    filters.type    = type;
  if (search)  filters.search  = search;

  const allFiltered = db.getResources(filters);
  const isGuest = !req.session.user;
  const visible  = isGuest ? allFiltered.slice(0, GUEST_LIMIT) : allFiltered;

  const selectedExam = exam ? db.getExamById(exam) : null;
  const availableSubjects = selectedExam ? selectedExam.subjects : [...new Set(db.getResources().map(r => r.subject))];

  res.render('library', {
    title: 'Library — EduHub',
    resources: visible,
    hiddenCount: isGuest ? Math.max(0, allFiltered.length - GUEST_LIMIT) : 0,
    exams: db.getExams(),
    standards: db.standards,
    resourceTypes: db.resourceTypes,
    availableSubjects,
    filters: { exam: exam||'', subject: subject||'', standard: standard||'', type: type||'', search: search||'' },
    totalFiltered: allFiltered.length,
  });
});

router.get('/:id', requireLogin, (req, res) => {
  const resource = db.getResourceById(req.params.id);
  if (!resource) { req.flash('error','Resource not found.'); return res.redirect('/library'); }
  const exam = db.getExamById(resource.examId);
  const user = db.findUserById(req.session.user.id);
  res.render('library-detail', {
    title: resource.title + ' — EduHub',
    resource, exam,
    isSaved: user ? user.savedResources.includes(resource.id) : false,
  });
});

router.post('/:id/save', requireLogin, (req, res) => {
  db.updateUserSaved(req.session.user.id, req.params.id);
  res.redirect('back');
});

router.post('/:id/download', requireLogin, (req, res) => {
  const resource = db.getResourceById(req.params.id);
  if (resource) resource.downloads++;
  req.flash('success', 'Download started! (Demo — no actual file served.)');
  res.redirect('back');
});

module.exports = router;