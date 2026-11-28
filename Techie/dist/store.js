import {students, normalize} from './core.js';

// No database or network requests. Existing keys retain earlier local records.
export const remote = false;
const sessionKey = 'techie-session';
const recordKey = student => 'techie-' + student.id;

export async function login(last, dob) {
  const student = students.find(s => normalize(s.last) === normalize(last) && s.dob === dob);
  if (!student) throw Error('Last name and date of birth do not match.');
  sessionStorage.setItem(sessionKey, JSON.stringify({student}));
  return student;
}

export function session() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(sessionKey));
    return students.find(s => s.id === saved?.student?.id) || null;
  } catch { return null; }
}

export function logout() { sessionStorage.removeItem(sessionKey); }

// JSON turns records into text for localStorage; parsing restores their structure.
export async function load(student) {
  return JSON.parse(localStorage.getItem(recordKey(student)) || '{"attempts":[],"slides":{}}');
}

export async function saveSlides(student, slides) {
  const data = await load(student);
  data.slides = slides;
  localStorage.setItem(recordKey(student), JSON.stringify(data));
}

// Preserve the first submitted grade and append later practice attempts.
export async function submit(student, entry) {
  const data = await load(student);
  if (data.attempts.some(a => a.id === entry.id)) return data;
  const saved = {...entry, official: !data.attempts.some(a => a.quiz === entry.quiz)};
  data.attempts.push(saved);
  localStorage.setItem(recordKey(student), JSON.stringify(data));
  return data;
}
