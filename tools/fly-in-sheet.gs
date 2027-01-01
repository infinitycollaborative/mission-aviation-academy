// Keeps the Fly-In sign-up sheet. The website adds one row for each sign-up.
// 1. In the Google Sheet: Extensions, Apps Script. Delete what is there, paste all of this, Save.
// 2. Choose setUp in the menu at the top and click Run. Google asks for permission once.
// 3. Deploy, New deployment, Web app. Execute as: Me. Who has access: Anyone. Deploy.
// 4. Copy the web app link and save it in Vercel as FLY_IN_SHEET_URL. Keep the link private.
var HEADS = ['Signed up', 'First name', 'Last name', 'Email', 'Phone', 'Helping as', 'Jobs', 'When', 'Age',
  'Pilot can', 'Aircraft', 'Organization', 'Sponsor level', 'Message', 'Status', 'Assigned to', 'Notes'];
var JOBS = ['parking', 'check-in', 'welcome', 'flight-signup', 'ramp-escort', 'ramp-safety', 'simulator', 'stem', 'mentor', 'breakfast', 'vip-host', 'auction', 'photo', 'tech', 'timekeeper', 'supplies', 'setup', 'cleanup', 'station-lead', 'floater'];
var ROLES = ['volunteer', 'pilot', 'sponsor', 'partner', 'donor', 'vendor'];

// Safe to run again: it never clears the All sign-ups tab.
function setUp() {
  var book = SpreadsheetApp.getActive();
  function tab(name) { return book.getSheetByName(name) || book.insertSheet(name); }
  function style(sheet, columns) {
    sheet.getRange(1, 1, 1, columns).setBackground('#0D2240').setFontColor('#FFFFFF').setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  var all = tab('All sign-ups');
  all.getRange(1, 1, 1, HEADS.length).setValues([HEADS]);
  style(all, HEADS.length);
  all.getRange('A2:A').setNumberFormat('mmm d, h:mm am/pm');
  all.getRange('E2:E').setNumberFormat('@');
  all.getRange('O2:O').setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['New', 'Contacted', 'Confirmed', 'Declined'], true).build());
  all.setColumnWidths(4, 1, 220);
  all.setColumnWidths(6, 3, 200);
  all.setColumnWidths(11, 4, 200);

  [['Volunteers', 'volunteer', 'B,C,D,E,G,H,I,O,P,Q'],
   ['Pilots', 'pilot', 'B,C,D,E,H,J,K,N,O,Q'],
   ['Sponsors and partners', 'sponsor|partner|donor|vendor', 'B,C,D,E,F,L,M,N,O,Q']].forEach(function (v) {
    var sheet = tab(v[0]);
    sheet.getRange('A1').setFormula("=QUERY('All sign-ups'!A1:Q, \"select " + v[2] + " where F matches '.*(" + v[1] + ").*'\", 1)");
    style(sheet, 10);
    sheet.setColumnWidths(3, 1, 220);
    sheet.setColumnWidths(5, 4, 180);
  });

  var sum = tab('Summary');
  var rows = [['Who signed up', 'Count']];
  ROLES.forEach(function (r) { rows.push([r.charAt(0).toUpperCase() + r.slice(1), "=COUNTIF('All sign-ups'!F2:F, \"*" + r + "*\")"]); });
  rows.push(['Volunteer job', 'People who picked it']);
  JOBS.forEach(function (j) { rows.push([j, "=COUNTIF('All sign-ups'!G2:G, \"*" + j + "*\")"]); });
  sum.getRange(1, 1, rows.length, 2).setValues(rows);
  style(sum, 2);
  sum.getRange(ROLES.length + 2, 1, 1, 2).setBackground('#0D2240').setFontColor('#FFFFFF').setFontWeight('bold');
  sum.setColumnWidth(1, 220).setColumnWidth(2, 180);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActive().getSheetByName('All sign-ups');
    var heads = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    data['Signed up'] = new Date();
    data['Status'] = 'New';
    var row = heads.map(function (h) {
      var v = data[h];
      if (v === undefined || v === null) return '';
      // Text that starts like a formula is kept as plain text.
      return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v;
    });
    var names = sheet.getRange('A1:A').getValues();
    var next = names.length;
    while (next > 1 && !names[next - 1][0]) next--;
    if (next + 1 > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 200);
    sheet.getRange(next + 1, 1, 1, row.length).setValues([row]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
