/**
 * Dal:Z 프로토타입 사용성 기록 수집 (구글 시트 + 앱스 스크립트)
 * setup 을 한 번 실행하면 '관리자' 탭 B1 에 관리자 비밀번호가 만들어져요. (바꾸고 싶으면 B1 을 고치면 돼요)
 * 시트에 'events'(모든 기록 한 줄씩)와 'sessions'(접속 1회당 한 줄) 탭이 자동으로 생겨요.
 */
const SHEET_ID = '1QLbodXN55AY5x8OfLYKFfmMwSYHvDlm0BZWXFhxgUq4';

function setup() {
  sheet_('sessions', ['받은 시각', 'session', '시작', '기기', '화면 크기', 'ph', 'user agent']);
  sheet_('events', ['받은 시각', 'session', 'seq', 't_ms', 'screen', 'type', 'detail', 'x', 'y', 'content_y', 'hit']);
  const a = sheet_('관리자', ['관리자 비밀번호', '']);
  if (!a.getRange('B1').getValue()) a.getRange('B1').setValue(Utilities.getUuid().replace(/-/g, '').slice(0, 10));
}
function adminKey_() {
  const a = SpreadsheetApp.openById(SHEET_ID).getSheetByName('관리자');
  return a ? String(a.getRange('B1').getValue()).trim() : '';
}

function safe_(v) { // 시트 수식으로 해석되지 않게
  if (v === null || v === undefined) return '';
  if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
  return v;
}
function sheet_(name, header) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(header);
  return sh;
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.type === 'colors') { // 관리자만: 지도 건물 색 저장 ('관리자' 탭 B4)
      const k = adminKey_();
      if (!k || d.key !== k) return out_({ error: 'key' });
      const a = SpreadsheetApp.openById(SHEET_ID).getSheetByName('관리자');
      a.getRange('A4').setValue('지도 건물 색');
      a.getRange('B4').setValue(JSON.stringify(d.pal || {}));
      return out_({ ok: true });
    }
    const sid = String(d.sid || '').slice(0, 40);
    if (!sid) return out_({ ok: false });
    const now = new Date();
    if (d.meta) {
      const m = d.meta;
      sheet_('sessions', ['받은 시각', 'session', '시작', '기기', '화면 크기', 'ph', 'user agent'])
        .appendRow([now, sid, safe_(m.start), m.mobile ? 'mobile' : 'pc', safe_((m.vw || '') + 'x' + (m.vh || '')), m.ph || '', safe_(String(m.ua || '').slice(0, 200))]);
    }
    const rows = (d.ev || []).slice(0, 500).map(function (r) {
      return [now, sid, r[0], r[1], safe_(r[2]), safe_(r[3]), safe_(String(r[4] == null ? '' : r[4]).slice(0, 300)),
        r[5] == null ? '' : r[5], r[6] == null ? '' : r[6], r[7] == null ? '' : r[7], r[8] == null ? '' : r[8]];
    });
    if (rows.length) {
      const sh = sheet_('events', ['받은 시각', 'session', 'seq', 't_ms', 'screen', 'type', 'detail', 'x', 'y', 'content_y', 'hit']);
      sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    }
    return out_({ ok: true, n: rows.length });
  } finally {
    lock.releaseLock();
  }
}

// 관리자 창이 기록을 읽어 갈 때: ?key=관리자비밀번호
function doGet(e) {
  if (e && e.parameter && e.parameter.colors) { // 누구나 읽기: 지도 건물 색
    const a = SpreadsheetApp.openById(SHEET_ID).getSheetByName('관리자');
    let pal = {};
    try { pal = JSON.parse(String(a.getRange('B4').getValue() || '{}')); } catch (err) {}
    return out_({ pal: pal });
  }
  const k = adminKey_();
  if (!k || !e || !e.parameter || e.parameter.key !== k) return out_({ error: 'key' });
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const by = {};
  const se = ss.getSheetByName('sessions');
  if (se && se.getLastRow() > 1) {
    se.getRange(2, 1, se.getLastRow() - 1, 7).getValues().forEach(function (r) {
      const sid = String(r[1]); if (!by[sid]) by[sid] = { sid: sid, start: String(r[2]).replace(/^'/, ''), mobile: r[3] === 'mobile', ph: Number(r[5]) || 874, ua: String(r[6]), ev: [], seen: {} };
    });
  }
  const ev = ss.getSheetByName('events');
  if (ev && ev.getLastRow() > 1) {
    ev.getRange(2, 1, ev.getLastRow() - 1, 11).getValues().forEach(function (r) {
      const sid = String(r[1]); const s = by[sid] || (by[sid] = { sid: sid, start: '', mobile: true, ph: 874, ua: '', ev: [], seen: {} });
      const k = String(r[2]); if (s.seen[k]) return; s.seen[k] = 1;
      const un = function (v) { return typeof v === 'string' ? v.replace(/^'/, '') : v; };
      const row = [Number(r[3]), un(r[4]), un(r[5]), un(String(r[6]))];
      if (r[5] === 'touch') row.push(Number(r[7]), Number(r[8]), Number(r[9]), Number(r[10]));
      s.ev.push(row);
    });
  }
  const sessions = Object.keys(by).map(function (k) { const s = by[k]; delete s.seen; s.ev.sort(function (a, b) { return a[0] - b[0]; }); return s; });
  return out_({ sessions: sessions });
}
