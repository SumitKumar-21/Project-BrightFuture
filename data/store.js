const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

const users = [
  { id:'user_demo',  name:'Demo Student', email:'demo@eduhub.com',  passwordHash: bcrypt.hashSync('demo123',10),  role:'user',  savedResources:['r1','r5','r8'], createdAt:'2026-01-01' },
  { id:'user_admin', name:'Admin',        email:'admin@eduhub.com', passwordHash: bcrypt.hashSync('admin123',10), role:'admin', savedResources:[],               createdAt:'2026-01-01' },
];

const exams = [
  { id:'jee',     shortName:'IIT JEE',  name:'JEE (Joint Entrance Examination)',          icon:'⚙️',  colorClass:'primary',   standard:'Class 12',   description:"Mains & Advanced — India's premier engineering entrance exam for IITs, NITs, and IIITs.", subjects:['Physics','Chemistry','Mathematics'], totalResources:0 },
  { id:'ioe',     shortName:'IOE',  name:'IOE (Institute Of Engineering) Entrance ',          icon:'📕',  colorClass:'primary',   standard:'Class 12',   description:"Entrance Examinition to get into Nepali Engineering Institues", subjects:['Physics','Chemistry','Mathematics','English'], totalResources:0 },
  { id:'cee',     shortName:'CEE',       name:'Common Entrance Examiniation', icon:'🩺', colorClass:'success',   standard:'Class 12',   description:'Medical entrance exam for MBBS, BDS, and AYUSH courses across Nepal.',                  subjects:['Physics','Chemistry','Biology','MAT'], totalResources:0 },
  { id:'neet',    shortName:'NEET',     name:'NEET (National Eligibility cum Entrance Test)',icon:'🩺', colorClass:'success',   standard:'Class 12',   description:'Medical entrance exam for MBBS, BDS, and AYUSH courses across India.',                  subjects:['Physics','Chemistry','Biology'], totalResources:0 },
  { id:'compex',  shortName:'Compex',     name:'Compex Scholarship Scheme',                icon:'📖', colorClass:'success',   standard:'Class 12', description:'The gateway to Indina Engineering Institute with full Scholarship for 4 years',                  subjects:['Physic','Chemistry','Maths','English','Biology'], totalResources:0 },
  { id:'board10', shortName:'Class 10', name:'Board Exams — Class 10',                     icon:'📚', colorClass:'warning',   standard:'Class 10',   description:'CBSE & State board preparation for Class 10 students.',                               subjects:['Mathematics','Science','Social Science','English','Nepali','Computer Science','Health Education'], totalResources:0 },
  { id:'board12', shortName:'Class 12', name:'Board Exams — Class 12',                     icon:'🎓', colorClass:'primary',   standard:'Class 12',   description:'CBSE & State board preparation for Class 12 students.',                               subjects:['Physics','Chemistry','Mathematics','Biology','Accountancy','Economics','Computer Science '], totalResources:0 },
];

const resources = [
  { id:'r1',  title:'JEE Physics — Mechanics Complete Notes',           description:"Comprehensive notes covering Kinematics, Newton's Laws, Work-Energy, Rotational Motion.", examId:'jee',     subject:'Physics',               standard:'Class 12',   type:'Notes',               author:'Prof. R. Sharma',    uploadDate:'2026-05-20', downloads:4820, pages:148,  duration:null,     tags:['mechanics','kinematics','newton'] },
  { id:'r2',  title:'JEE Chemistry — Organic Chemistry Handbook',        description:'Quick-reference handbook for all organic reactions and named reactions for JEE.',          examId:'jee',     subject:'Chemistry',             standard:'Class 12',   type:'Notes',               author:'Dr. A. Verma',       uploadDate:'2026-05-15', downloads:3910, pages:92,   duration:null,     tags:['organic','reactions','mechanisms'] },
  { id:'r3',  title:'JEE Mains 2025 — Previous Year Paper (Jan)',        description:'Complete solved question paper of JEE Mains January 2025 session.',                        examId:'jee',     subject:'Mathematics',           standard:'Class 12',   type:'Previous Year Paper', author:'EduHub Team',        uploadDate:'2026-01-30', downloads:7240, pages:40,   duration:null,     tags:['2025','solved','paper'] },
  { id:'r4',  title:'JEE Mathematics — Calculus Video Series',           description:'20-lecture video series covering Differential & Integral Calculus.',                        examId:'jee',     subject:'Mathematics',           standard:'Class 12',   type:'Video Lecture',       author:'Prof. K. Iyer',      uploadDate:'2026-04-10', downloads:5560, pages:null, duration:'18h 30m', tags:['calculus','integration'] },
  { id:'r5',  title:'NEET Biology — Human Physiology Notes',             description:'Detailed chapter-wise notes on Human Physiology for NEET aspirants.',                       examId:'neet',    subject:'Biology',               standard:'Class 12',   type:'Notes',               author:'Dr. P. Nair',        uploadDate:'2026-05-01', downloads:6130, pages:124,  duration:null,     tags:['physiology','biology'] },
  { id:'r6',  title:'NEET 2025 Official Syllabus',                       description:'Complete updated syllabus for NEET 2025 as released by NTA.',                              examId:'neet',    subject:'Physics',               standard:'Class 12',   type:'Syllabus',            author:'NTA (Official)',     uploadDate:'2026-01-05', downloads:9800, pages:18,   duration:null,     tags:['official','syllabus','2025'] },
  { id:'r7',  title:'NEET Physics — Electrostatics Practice Paper',      description:'50 MCQs based on Electrostatics and Current Electricity.',                                  examId:'neet',    subject:'Physics',               standard:'Class 12',   type:'Practice Paper',      author:'EduHub Team',        uploadDate:'2026-04-22', downloads:3100, pages:20,   duration:null,     tags:['electrostatics','mcq'] },
  { id:'r8',  title:'UPSC — Indian Polity by M. Laxmikanth Summary',     description:"Crisp chapter-wise summary of Laxmikanth's Indian Polity.",                               examId:'upsc',    subject:'Polity',                standard:'Graduation', type:'Notes',               author:'IAS Prep Cell',      uploadDate:'2026-03-12', downloads:8450, pages:210,  duration:null,     tags:['polity','constitution','laxmikanth'] },
  { id:'r9',  title:'UPSC — Ancient & Medieval History Notes',           description:'Concise notes covering Indus Valley to Mughal Empire.',                                    examId:'upsc',    subject:'History',               standard:'Graduation', type:'Notes',               author:'Dr. S. Mishra',      uploadDate:'2026-02-28', downloads:5670, pages:176,  duration:null,     tags:['history','ancient','medieval'] },
  { id:'r10', title:'UPSC Prelims 2024 — GS Paper 1 Solved',            description:'Solved GS Paper 1 of UPSC Prelims 2024 with explanations.',                               examId:'upsc',    subject:'History',               standard:'Graduation', type:'Previous Year Paper', author:'EduHub Team',        uploadDate:'2024-06-10', downloads:11200,pages:35,   duration:null,     tags:['2024','gs1','solved'] },
  { id:'r11', title:'SSC CGL — Quantitative Aptitude Shortcuts',         description:'Speed math tricks and shortcuts for SSC CGL Quantitative Aptitude.',                        examId:'ssc',     subject:'Quantitative Aptitude', standard:'Graduation', type:'Notes',               author:'Math Wizard',        uploadDate:'2026-04-05', downloads:4400, pages:80,   duration:null,     tags:['shortcuts','tricks','aptitude'] },
  { id:'r12', title:'SSC CGL 2024 — Previous Year Full Paper',           description:'SSC CGL 2024 Tier 1 complete solved paper with answer key.',                              examId:'ssc',     subject:'General Awareness',     standard:'Graduation', type:'Previous Year Paper', author:'EduHub Team',        uploadDate:'2024-09-20', downloads:6780, pages:28,   duration:null,     tags:['2024','tier1','solved'] },
  { id:'r13', title:'CAT — Data Interpretation Caselet Practice Set',    description:'30 high-difficulty DI caselets with detailed solutions.',                                  examId:'cat',     subject:'Data Interpretation',   standard:'Graduation', type:'Practice Paper',      author:'CAT Guru',           uploadDate:'2026-05-10', downloads:3220, pages:60,   duration:null,     tags:['DI','caselets','practice'] },
  { id:'r14', title:'GATE CS — Data Structures & Algorithms Notes',      description:'Complete DSA notes for GATE CS with previous year questions.',                              examId:'gate',    subject:'Computer Science',      standard:'Graduation', type:'Notes',               author:'Prof. T. Mehta',     uploadDate:'2026-03-30', downloads:3870, pages:196,  duration:null,     tags:['DSA','algorithms','CS'] },
  { id:'r15', title:'Class 10 — Science NCERT Chapter-wise Notes',       description:'All chapters of Class 10 NCERT Science with key points and Q&A.',                         examId:'board10', subject:'Science',               standard:'Class 10',   type:'Notes',               author:'EduHub Team',        uploadDate:'2026-04-18', downloads:12400,pages:240,  duration:null,     tags:['NCERT','science','class10'] },
  { id:'r16', title:'Class 12 Physics — Wave Optics Video Lecture',      description:'In-depth video lecture on Wave Optics for Class 12 CBSE.',                                 examId:'board12', subject:'Physics',               standard:'Class 12',   type:'Video Lecture',       author:'Dr. R. Kulkarni',    uploadDate:'2026-05-05', downloads:4010, pages:null, duration:'3h 45m',  tags:['optics','waves','CBSE'] },
  { id:'r17', title:'JEE Advanced 2024 — Full Paper Solutions',          description:'Step-by-step solutions for both papers of JEE Advanced 2024.',                              examId:'jee',     subject:'Physics',               standard:'Class 12',   type:'Previous Year Paper', author:'EduHub Expert Team', uploadDate:'2024-06-15', downloads:14300,pages:68,   duration:null,     tags:['advanced','2024','solved'] },
  { id:'r18', title:'NEET Chemistry — Periodic Table & Chemical Bonding', description:'Notes on Periodic Table trends and Chemical Bonding for NEET.',                           examId:'neet',    subject:'Chemistry',             standard:'Class 12',   type:'Notes',               author:'Dr. L. Sen',         uploadDate:'2026-05-12', downloads:2980, pages:56,   duration:null,     tags:['periodic table','bonding'] },
];

const updates = [
  { id:'u1', title:'JEE Mains 2026 Session 2 — Application Window Open', content:'NTA has opened the application window for JEE Mains 2026 Session 2. Last date: July 5, 2026.',           date:'2026-06-10', examId:'jee',     category:'Important Date',  isImportant:true },
  { id:'u2', title:'NEET 2026 Admit Cards Released',                       content:'NEET UG 2026 admit cards are now available. Exam is scheduled for July 20, 2026.',                        date:'2026-06-08', examId:'neet',    category:'Admit Card',      isImportant:true },
  { id:'u3', title:'UPSC Civil Services Prelims 2026 — Result Declared',   content:'UPSC has declared the Prelims 2026 result. Check the official UPSC website.',                             date:'2026-06-05', examId:'upsc',    category:'Result',          isImportant:true },
  { id:'u4', title:'SSC CGL 2026 Notification Released',                   content:'SSC has released the official notification for CGL 2026. Total vacancies: 17,727.',                       date:'2026-06-01', examId:'ssc',     category:'Notification',    isImportant:false },
  { id:'u5', title:'New Study Material Added — JEE Physics Mechanics',     content:"We've added 3 new video lectures and 2 practice paper sets for JEE Physics Mechanics.",                  date:'2026-05-28', examId:'jee',     category:'Notification',    isImportant:false },
  { id:'u6', title:'GATE 2027 Syllabus Update — CS Paper',                 content:'IIT Bombay released the updated syllabus for GATE 2027 CS paper with ML topic additions.',               date:'2026-05-22', examId:'gate',    category:'Syllabus Update', isImportant:false },
  { id:'u7', title:'CAT 2026 — Official Notification Expected in July',    content:'IIM Calcutta is expected to release the official CAT 2026 notification in the last week of July.',        date:'2026-05-18', examId:'cat',     category:'Important Date',  isImportant:false },
  { id:'u8', title:'CBSE Class 10 & 12 Board Results 2026 Announced',      content:'CBSE has declared Class 10 and Class 12 board exam results for 2026. Check cbseresults.nic.in.',         date:'2026-05-13', examId:'board12', category:'Result',          isImportant:true },
];

exams.forEach(e => { e.totalResources = resources.filter(r => r.examId === e.id).length; });

// ─── Helpers ──────────────────────────────────────────────────────────────────
function findUserByEmail(email) { return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null; }
function findUserById(id)       { return users.find(u => u.id === id) || null; }
function createUser({ name, email, password }) {
  const user = { id:'user_'+uuidv4().slice(0,8), name, email, passwordHash: bcrypt.hashSync(password,10), role:'user', savedResources:[], createdAt: new Date().toISOString().slice(0,10) };
  users.push(user);
  return user;
}
function updateUserSaved(userId, resourceId) {
  const user = findUserById(userId);
  if (!user) return;
  const idx = user.savedResources.indexOf(resourceId);
  if (idx === -1) user.savedResources.push(resourceId);
  else user.savedResources.splice(idx, 1);
}

function getResources(filters = {}) {
  let list = [...resources];
  if (filters.exam)    list = list.filter(r => r.examId   === filters.exam);
  if (filters.subject) list = list.filter(r => r.subject  === filters.subject);
  if (filters.standard)list = list.filter(r => r.standard === filters.standard);
  if (filters.type)    list = list.filter(r => r.type     === filters.type);
  if (filters.search)  { const q = filters.search.toLowerCase(); list = list.filter(r => r.title.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q) || r.tags.some(t => t.includes(q))); }
  return list;
}
function getResourceById(id) { return resources.find(r => r.id === id) || null; }
function createResource(data) {
  const res = { id:'r_'+uuidv4().slice(0,8), ...data, downloads:0, uploadDate: new Date().toISOString().slice(0,10) };
  resources.push(res);
  const exam = exams.find(e => e.id === res.examId);
  if (exam) exam.totalResources++;
  return res;
}
function updateResource(id, data) {
  const idx = resources.findIndex(r => r.id === id);
  if (idx === -1) return null;
  return Object.assign(resources[idx], data);
}
function deleteResource(id) {
  const idx = resources.findIndex(r => r.id === id);
  if (idx === -1) return false;
  const [rem] = resources.splice(idx, 1);
  const exam = exams.find(e => e.id === rem.examId);
  if (exam) exam.totalResources = Math.max(0, exam.totalResources - 1);
  return true;
}

function getUpdates(filters = {}) {
  let list = [...updates];
  if (filters.exam)     list = list.filter(u => u.examId   === filters.exam);
  if (filters.category) list = list.filter(u => u.category === filters.category);
  return list;
}
function getUpdateById(id)  { return updates.find(u => u.id === id) || null; }
function createUpdate(data) { const u = { id:'u_'+uuidv4().slice(0,8), ...data }; updates.push(u); return u; }
function updateUpdate(id, data) {
  const idx = updates.findIndex(u => u.id === id);
  if (idx === -1) return null;
  return Object.assign(updates[idx], data);
}
function deleteUpdate(id) {
  const idx = updates.findIndex(u => u.id === id);
  if (idx === -1) return false;
  updates.splice(idx, 1);
  return true;
}

function getExams()      { return [...exams]; }
function getExamById(id) { return exams.find(e => e.id === id) || null; }

const standards     = ['Class 10','Class 11','Class 12','Graduation','Post-Graduation'];
const resourceTypes = ['Notes','Video Lecture','Practice Paper','Previous Year Paper','Syllabus'];
const categories    = ['Notification','Result','Admit Card','Syllabus Update','Important Date'];

module.exports = {
  findUserByEmail, findUserById, createUser, updateUserSaved,
  getResources, getResourceById, createResource, updateResource, deleteResource,
  getUpdates, getUpdateById, createUpdate, updateUpdate, deleteUpdate,
  getExams, getExamById,
  standards, resourceTypes, categories,
};