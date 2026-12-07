// Skipper & Walrus — приёмник заказов из анкеты https://skipperandwalrus.github.io/order/
// Живёт в Google-таблице «Skipper & Walrus — заказы по меркам» (Расширения → Apps Script).
// Каждый заказ: строка в листе «Заказы», фото собаки в папку на Google Диске, письмо на почту.

const EMAIL = 'skipperandwalrus@gmail.com';
const SHEET_NAME = 'Заказы';
const PHOTO_FOLDER = 'Skipper & Walrus — фото собак из заказов';
const HEADERS = ['Дата', 'Статус', 'Кличка', 'Пол', 'Такса', 'Модели', 'Итого €', 'Получение', 'Оплата',
  'Владелец', 'Телефон', 'Instagram', 'Facebook', 'E-mail',
  'Вес, кг', 'Шея', 'Грудь', 'Длина спины', 'Талия', 'Ошейник → лапы', 'Между лапами', 'Длина живота', 'Обхват лапы',
  'Фото', 'Язык анкеты'];
const MEAS = ['neck', 'chest', 'back', 'waist', 'collar', 'between', 'belly', 'leg'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return out({ ok: true }); // ловушка для ботов: людям это поле не видно

    const sheet = getSheet();
    let photoUrl = '';
    if (d.photo && String(d.photo).indexOf('data:image/') === 0) {
      const m = String(d.photo).match(/^data:(image\/\w+);base64,(.+)$/);
      if (m) {
        const blob = Utilities.newBlob(Utilities.base64Decode(m[2]), m[1],
          (d.name || 'dog') + ' ' + Utilities.formatDate(new Date(), 'Europe/Riga', 'yyyy-MM-dd HH-mm') + '.jpg');
        photoUrl = getFolder().createFile(blob).getUrl();
      }
    }

    const m = d.meas || {};
    sheet.appendRow([
      new Date(), 'Новый', d.name, d.sex, d.type, d.items, d.total, d.delivery, d.payment,
      d.owner, d.phone ? "'" + d.phone : '', d.ig, d.fb, d.email,
      d.weightKg
    ].concat(MEAS.map(k => m[k] === undefined ? '' : m[k])).concat([photoUrl, d.lang]));

    const subject = 'Новый заказ: ' + (d.name || '') + ' — ' + (d.itemsShort || '') + ' · €' + d.total;
    MailApp.sendEmail({
      to: EMAIL,
      subject: subject,
      body: (d.text || '') + (photoUrl ? '\n\nФото: ' + photoUrl : '') +
        '\n\nТаблица: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
    });
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out({ ok: true, service: 'Skipper & Walrus orders' });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#F1F0EB');
    sh.getRange('A:A').setNumberFormat('dd.mm.yyyy hh:mm');
  }
  return sh;
}

function getFolder() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Запустить один раз вручную: создаёт заголовки, папку для фото и спрашивает разрешения.
function setup() {
  getSheet();
  getFolder();
  MailApp.getRemainingDailyQuota();
}
