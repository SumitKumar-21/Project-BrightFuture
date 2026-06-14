const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'eduhub-secret-key-change-in-prod',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }
}));

app.use(flash());

// Make user and flash available in all views
app.use((req, res, next) => {
  res.locals.user    = req.session.user || null;
  res.locals.success = req.flash('success');
  res.locals.error   = req.flash('error');
  next();
});

app.use('/',         require('./routes/index'));
app.use('/auth',     require('./routes/auth'));
app.use('/library',  require('./routes/library'));
app.use('/updates',  require('./routes/updates'));
app.use('/dashboard',require('./routes/dashboard'));
app.use('/admin',    require('./routes/admin'));

app.use((req, res) => res.status(404).render('404', { title: 'Page Not Found' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`EduHub running at http://localhost:${PORT}`));