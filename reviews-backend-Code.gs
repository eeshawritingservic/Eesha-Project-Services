/**
 * Eesha Writing Services — Client Reviews backend (Google Apps Script)
 * ---------------------------------------------------------------------
 * Visitors post reviews from the website / app. They are saved in this
 * Google Sheet and appear on the website at once. Only you (the owner)
 * can hide, edit, reply to or delete them — from the website's Owner panel
 * (website link + #admin) or directly in this sheet.
 *
 * SETUP (once): see README.md → "Client reviews — one-time setup".
 *   1. Change ADMIN_PASSWORD below to your own secret password.
 *   2. Deploy → New deployment → type "Web app"
 *        Execute as: Me      Who has access: Anyone
 *   3. Copy the Web app URL into reviews-config.json on GitHub.
 */

const ADMIN_PASSWORD = 'CHANGE-ME';   // ← put your own password here (at least 6 characters)

const SHEET_NAME = 'Reviews';
const HEAD = ['id', 'date', 'name', 'course', 'college', 'service', 'rating', 'text', 'status', 'reply', 'updated'];
const TZ = 'Asia/Kolkata';
const LIMITS = { name: 60, course: 40, college: 80, service: 60, text: 600, reply: 400 };

/* ---------------- web entry points ---------------- */

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'list';
  if (action === 'list') return out_({ ok: true, reviews: rows_().filter(r => r.status === 'published').map(pub_) });
  return out_({ ok: true, service: 'Eesha Writing Services reviews' });
}

function doPost(e) {
  let b;
  try { b = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return out_({ ok: false, error: 'Bad request' }); }
  try {
    switch (b.action) {
      case 'submit':    return out_(submit_(b));
      case 'login':
      case 'adminList': return out_(admin_(b, () => ({ ok: true, reviews: rows_().map(pub_), autoPublish: autoPublish_() })));
      case 'update':    return out_(admin_(b, () => locked_(() => update_(b))));
      case 'delete':    return out_(admin_(b, () => locked_(() => remove_(b))));
      case 'setAuto':   return out_(admin_(b, () => {
        props_().setProperty('AUTO_PUBLISH', b.value ? 'yes' : 'no');
        return { ok: true, autoPublish: !!b.value };
      }));
    }
    return out_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return out_({ ok: false, error: 'Server error: ' + err.message });
  }
}

/* ---------------- visitor: post a review ---------------- */

function submit_(b) {
  if (b.website) return { ok: true, review: null };          // hidden spam-trap field was filled by a bot
  const r = {
    name: clean_(b.name, LIMITS.name),
    course: clean_(b.course, LIMITS.course),
    college: clean_(b.college, LIMITS.college),
    service: clean_(b.service, LIMITS.service),
    rating: Math.round(Number(b.rating)),
    text: clean_(b.text, LIMITS.text, true)
  };
  if (!r.name) return { ok: false, error: 'Please enter your name.' };
  if (!(r.rating >= 1 && r.rating <= 5)) return { ok: false, error: 'Please choose a star rating.' };
  if (r.text.length < 10) return { ok: false, error: 'Please write a few words about your experience.' };
  if (b.consent !== true) return { ok: false, error: 'Please tick the permission box.' };

  // simple flood protection: at most 20 new reviews per 10 minutes for the whole site
  const cache = CacheService.getScriptCache();
  const n = Number(cache.get('subs') || 0);
  if (n >= 20) return { ok: false, error: 'Many reviews are arriving right now. Please try again in a few minutes.' };
  cache.put('subs', String(n + 1), 600);

  return locked_(() => {
    const low = r.text.toLowerCase();
    if (rows_().some(x => String(x.text).toLowerCase() === low)) {
      return { ok: false, error: 'This review has already been posted. Thank you!' };
    }
    const now = new Date();
    const row = {
      id: Utilities.getUuid().slice(0, 13),
      date: Utilities.formatDate(now, TZ, 'yyyy-MM-dd'),
      name: r.name, course: r.course, college: r.college, service: r.service,
      rating: r.rating, text: r.text,
      status: autoPublish_() ? 'published' : 'hidden',
      reply: '',
      updated: Utilities.formatDate(now, TZ, "yyyy-MM-dd HH:mm")
    };
    sheet_().appendRow(HEAD.map(k => safe_(row[k])));
    return { ok: true, review: pub_(row) };
  });
}

/* ---------------- owner actions ---------------- */

function admin_(b, fn) {
  if (!ADMIN_PASSWORD || ADMIN_PASSWORD === 'CHANGE-ME' || ADMIN_PASSWORD.length < 6) {
    return { ok: false, auth: false, error: 'Owner password is not set yet. Open the Apps Script, change ADMIN_PASSWORD, then deploy a new version.' };
  }
  const cache = CacheService.getScriptCache();
  const fails = Number(cache.get('admfail') || 0);
  if (fails >= 8) return { ok: false, auth: false, error: 'Too many wrong passwords. Please wait 15 minutes and try again.' };
  if (String(b.password || '') !== ADMIN_PASSWORD) {
    cache.put('admfail', String(fails + 1), 900);
    return { ok: false, auth: false, error: 'Wrong password.' };
  }
  return fn();
}

function update_(b) {
  const sh = sheet_(), at = find_(b.id);
  if (!at) return { ok: false, error: 'Review not found (it may have been deleted).' };
  const f = b.fields || {};
  const set = {};
  ['name', 'course', 'college', 'service'].forEach(k => { if (k in f) set[k] = clean_(f[k], LIMITS[k]); });
  if ('text' in f) set.text = clean_(f.text, LIMITS.text, true);
  if ('reply' in f) set.reply = clean_(f.reply, LIMITS.reply, true);
  if ('rating' in f) {
    const n = Math.round(Number(f.rating));
    if (!(n >= 1 && n <= 5)) return { ok: false, error: 'Rating must be 1 to 5.' };
    set.rating = n;
  }
  if ('status' in f) {
    if (f.status !== 'published' && f.status !== 'hidden') return { ok: false, error: 'Bad status.' };
    set.status = f.status;
  }
  if ('name' in set && !set.name) return { ok: false, error: 'Name cannot be empty.' };
  if ('text' in set && !set.text) return { ok: false, error: 'Review text cannot be empty.' };
  set.updated = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
  Object.keys(set).forEach(k => sh.getRange(at, HEAD.indexOf(k) + 1).setValue(safe_(set[k])));
  return { ok: true };
}

function remove_(b) {
  const at = find_(b.id);
  if (!at) return { ok: true };
  sheet_().deleteRow(at);
  return { ok: true };
}

/* ---------------- helpers ---------------- */

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, sh.getMaxRows(), HEAD.length).setNumberFormat('@');   // keep everything as plain text
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function rows_() {
  const sh = sheet_();
  const last = sh.getLastRow();
  if (last < 2) return [];
  const vals = sh.getRange(2, 1, last - 1, HEAD.length).getValues();
  return vals.map((v, i) => {
    const o = { _row: i + 2 };
    HEAD.forEach((k, j) => {
      let x = v[j];
      if (x instanceof Date) x = Utilities.formatDate(x, TZ, k === 'updated' ? 'yyyy-MM-dd HH:mm' : 'yyyy-MM-dd');
      o[k] = String(x == null ? '' : x).trim();
    });
    o.status = o.status === 'hidden' ? 'hidden' : 'published';   // a blank status typed in the sheet counts as published
    return o;
  }).filter(o => o.id && o.name && o.text)
    .sort((a, b) => (b.date.localeCompare(a.date)) || (b._row - a._row));
}

function pub_(r) {
  return {
    id: r.id, date: r.date, name: r.name, course: r.course, college: r.college, service: r.service,
    rating: Math.min(5, Math.max(1, Math.round(Number(r.rating)) || 5)),
    text: r.text, reply: r.reply || '', status: r.status
  };
}

function find_(id) {
  if (!id) return 0;
  const sh = sheet_(), last = sh.getLastRow();
  if (last < 2) return 0;
  const ids = sh.getRange(2, 1, last - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return i + 2;
  return 0;
}

function clean_(s, max, multiline) {
  let t = String(s == null ? '' : s).replace(/\r\n?/g, '\n');
  t = multiline ? t.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').replace(/\n{3,}/g, '\n\n')
                : t.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ');
  return t.trim().slice(0, max);
}

// stop text that starts with = + - @ from being treated as a spreadsheet formula
function safe_(v) { return (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v; }

function locked_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function props_() { return PropertiesService.getScriptProperties(); }
function autoPublish_() { return props_().getProperty('AUTO_PUBLISH') !== 'no'; }

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
