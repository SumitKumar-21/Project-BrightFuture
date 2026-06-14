const router = require('express').Router();
const db = require('../data/store');
const { requireAdmin } = require('../middleware/auth');

router.use(requireAdmin);

router.get('/', (req, res) => {
  res.render('admin/index', {
    title: 'Admin — EduHub',
    resourceCount: db.getResources().length,
    updateCount: db.getUpdates().length,
    examCount: db.getExams().length,
  });
});

// ── Resources CRUD ─────────────────────────────────────────────────────────────
router.get('/resources', (req, res) => {
  res.render('admin/resources', {
    title: 'Manage Resources — Admin',
    resources: db.getResources(),
    exams: db.getExams(),
    standards: db.standards,
    resourceTypes: db.resourceTypes,
    editing: null,
  });
});

router.post('/resources', (req, res) => {
  const { title, description, examId, subject, standard, type, author, pages, duration, tags } = req.body;
  db.createResource({ title, description, examId, subject, standard, type, author,
    pages: pages ? parseInt(pages) : null,
    duration: duration || null,
    tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [],
  });
  req.flash('success', 'Resource created.');
  res.redirect('/admin/resources');
});

router.get('/resources/:id/edit', (req, res) => {
  const resource = db.getResourceById(req.params.id);
  if (!resource) { req.flash('error','Resource not found.'); return res.redirect('/admin/resources'); }
  res.render('admin/resources', {
    title: 'Edit Resource — Admin',
    resources: db.getResources(),
    exams: db.getExams(),
    standards: db.standards,
    resourceTypes: db.resourceTypes,
    editing: resource,
  });
});

router.put('/resources/:id', (req, res) => {
  const { title, description, examId, subject, standard, type, author, pages, duration, tags } = req.body;
  db.updateResource(req.params.id, { title, description, examId, subject, standard, type, author,
    pages: pages ? parseInt(pages) : null,
    duration: duration || null,
    tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [],
  });
  req.flash('success', 'Resource updated.');
  res.redirect('/admin/resources');
});

router.delete('/resources/:id', (req, res) => {
  db.deleteResource(req.params.id);
  req.flash('success', 'Resource deleted.');
  res.redirect('/admin/resources');
});

// ── Updates CRUD ───────────────────────────────────────────────────────────────
router.get('/updates', (req, res) => {
  res.render('admin/updates', {
    title: 'Manage Updates — Admin',
    updates: db.getUpdates(),
    exams: db.getExams(),
    categories: db.categories,
    editing: null,
  });
});

router.post('/updates', (req, res) => {
  const { title, content, examId, category, date, isImportant } = req.body;
  db.createUpdate({ title, content, examId: examId||null, category, date, isImportant: !!isImportant });
  req.flash('success', 'Update created.');
  res.redirect('/admin/updates');
});

router.get('/updates/:id/edit', (req, res) => {
  const update = db.getUpdateById(req.params.id);
  if (!update) { req.flash('error','Update not found.'); return res.redirect('/admin/updates'); }
  res.render('admin/updates', {
    title: 'Edit Update — Admin',
    updates: db.getUpdates(),
    exams: db.getExams(),
    categories: db.categories,
    editing: update,
  });
});

router.put('/updates/:id', (req, res) => {
  const { title, content, examId, category, date, isImportant } = req.body;
  db.updateUpdate(req.params.id, { title, content, examId: examId||null, category, date, isImportant: !!isImportant });
  req.flash('success', 'Update saved.');
  res.redirect('/admin/updates');
});

router.delete('/updates/:id', (req, res) => {
  db.deleteUpdate(req.params.id);
  req.flash('success', 'Update deleted.');
  res.redirect('/admin/updates');
});

module.exports = router;
