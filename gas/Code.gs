/**
 * 茨城県立古河第一高等学校同窓会
 * 出欠フォーム GAS バックエンド
 *
 * 【デプロイ手順】
 * 1. Google Apps Script (script.google.com) で新規プロジェクトを作成
 * 2. このファイルの内容を貼り付け
 * 3. SPREADSHEET_ID を対象のスプレッドシートIDに変更
 * 4. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *    - 次のユーザーとして実行: 自分
 *    - アクセスできるユーザー: 全員
 * 5. 発行された「ウェブアプリのURL」を eventPageContent.ts の gasFormUrl に設定
 */

// ▼ スプレッドシートのIDに変更してください（URLの /d/ の後の文字列）
const SPREADSHEET_ID = '1BiSdgDnoG70XLPb8eE6m9E9Fe0A1JZr1NH43jEbcvt8';
const SHEET_NAME = '出欠管理';

const ERA_OPTIONS = ['昭', '平', '令'];
const COURSE_OPTIONS = ['普', '商', '流', '会', '情'];
const ATTENDANCE_OPTIONS = ['します', 'できません'];
const MAX_LENGTH = {
  name: 80,
  postalCode: 8,
  address: 200,
  comment: 1000,
  graduationYear: 4,
  graduationRound: 3,
  guestName: 80,
  guestYear: 4,
};
const FORMULA_PREFIX_PATTERN = /^[=+\-@]/;
const BOT_FIELD_NAME = 'website';
const MIN_FILL_MILLISECONDS = 1500;
const MAX_FORM_AGE_MILLISECONDS = 24 * 60 * 60 * 1000;
const DUPLICATE_WINDOW_SECONDS = 10 * 60;

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return buildResponse({ success: false, message: '不正なリクエストです。' });
    }

    const rawData = JSON.parse(e.postData.contents);
    const data = validatePayload(rawData);

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);

    try {
      let sheet = ss.getSheetByName(SHEET_NAME);

      if (!sheet) {
        sheet = ss.insertSheet(SHEET_NAME);
      }

      ensureHeader(sheet);
      rejectDuplicateSubmission(data);
      sheet.appendRow([
        new Date(),
        data.name,
        data.graduationEra,
        data.graduationYear,
        data.graduationRound,
        data.graduationCourse,
        data.attendance,
        data.postalCode,
        data.address,
        data.addressChanged ? '変更あり' : '',
        data.comment,
        data.guest1Name,
        data.guest1Era,
        data.guest1Year,
        data.guest2Name,
        data.guest2Era,
        data.guest2Year,
        data.privacyConsent ? '同意済み' : '',
      ]);
      markSubmissionFingerprint(data);
    } finally {
      lock.releaseLock();
    }

    return buildResponse({ success: true, message: '出欠のご連絡を受け付けました。' });
  } catch (err) {
    console.error('RSVP submission failed', err);
    const message = isUserError(err) && err.message
      ? err.message
      : '送信に失敗しました。時間をおいて再度お試しください。';
    return buildResponse({ success: false, message: message });
  }
}

function doGet() {
  return buildResponse({ status: 'ok' });
}

function ensureHeader(sheet) {
  if (sheet.getLastRow() !== 0) {
    return;
  }

  sheet.appendRow([
    '受付日時',
    '氏名',
    '卒業元号',
    '卒業年',
    '高校回期',
    '学科',
    '総会出席',
    '郵便番号',
    '住所',
    '住所変更',
    'コメント',
    'ゲスト1氏名',
    'ゲスト1卒業元号',
    'ゲスト1卒業年',
    'ゲスト2氏名',
    'ゲスト2卒業元号',
    'ゲスト2卒業年',
    '個人情報同意',
  ]);
  sheet.getRange(1, 1, 1, 18).setFontWeight('bold');
}

function validatePayload(rawData) {
  if (!rawData || typeof rawData !== 'object' || Array.isArray(rawData)) {
    throw userError('不正なリクエストです。');
  }

  if (normalizeText(rawData[BOT_FIELD_NAME], 200) !== '') {
    throw userError('送信に失敗しました。時間をおいて再度お試しください。');
  }

  const submittedAt = Number(rawData.submittedAt);
  if (!Number.isFinite(submittedAt)) {
    throw userError('送信情報が不足しています。フォームを開き直して再度お試しください。');
  }

  const elapsed = Date.now() - submittedAt;
  if (elapsed < MIN_FILL_MILLISECONDS || elapsed > MAX_FORM_AGE_MILLISECONDS) {
    throw userError('フォームの有効期限が切れています。ページを再読み込みして再度お試しください。');
  }

  const name = requireText(rawData.name, MAX_LENGTH.name, 'ご芳名を入力してください。');
  const attendance = requireOneOf(rawData.attendance, ATTENDANCE_OPTIONS, '総会への出欠を選択してください。');
  const postalCode = requirePattern(
    rawData.postalCode,
    /^[0-9]{3}-?[0-9]{4}$/,
    MAX_LENGTH.postalCode,
    '郵便番号は 123-4567 形式で入力してください。'
  );
  const address = requireText(rawData.address, MAX_LENGTH.address, '住所を入力してください。');

  if (rawData.privacyConsent !== true) {
    throw userError('個人情報の取り扱いへの同意が必要です。');
  }

  return {
    name: sanitizeForSheet(name),
    graduationEra: optionalOneOf(rawData.graduationEra, ERA_OPTIONS),
    graduationYear: optionalPattern(rawData.graduationYear, /^([0-9]{1,4}|元)$/, MAX_LENGTH.graduationYear, '卒業年の形式が不正です。'),
    graduationRound: optionalPattern(rawData.graduationRound, /^[0-9]{1,3}$/, MAX_LENGTH.graduationRound, '高校回期の形式が不正です。'),
    graduationCourse: optionalOneOf(rawData.graduationCourse, COURSE_OPTIONS),
    attendance: sanitizeForSheet(attendance),
    postalCode: sanitizeForSheet(postalCode),
    address: sanitizeForSheet(address),
    addressChanged: rawData.addressChanged === true,
    comment: sanitizeForSheet(optionalText(rawData.comment, MAX_LENGTH.comment)),
    guest1Name: sanitizeForSheet(optionalText(rawData.guest1Name, MAX_LENGTH.guestName)),
    guest1Era: optionalOneOf(rawData.guest1Era, ERA_OPTIONS),
    guest1Year: optionalPattern(rawData.guest1Year, /^([0-9]{1,4}|元)$/, MAX_LENGTH.guestYear, 'ゲスト1卒業年の形式が不正です。'),
    guest2Name: sanitizeForSheet(optionalText(rawData.guest2Name, MAX_LENGTH.guestName)),
    guest2Era: optionalOneOf(rawData.guest2Era, ERA_OPTIONS),
    guest2Year: optionalPattern(rawData.guest2Year, /^([0-9]{1,4}|元)$/, MAX_LENGTH.guestYear, 'ゲスト2卒業年の形式が不正です。'),
    privacyConsent: true,
  };
}

function rejectDuplicateSubmission(data) {
  const cache = CacheService.getScriptCache();
  const cacheKey = buildFingerprintKey(data);

  if (cache.get(cacheKey)) {
    throw userError('同じ内容の送信が短時間に繰り返されています。時間をおいて再度お試しください。');
  }
}

function markSubmissionFingerprint(data) {
  CacheService.getScriptCache().put(buildFingerprintKey(data), '1', DUPLICATE_WINDOW_SECONDS);
}

function buildFingerprintKey(data) {
  const fingerprint = JSON.stringify([
    data.name,
    data.attendance,
    data.postalCode,
    data.address,
    data.guest1Name,
    data.guest2Name,
  ]);
  const digest = Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, fingerprint)
  );
  return 'rsvp:' + digest;
}

function requireText(value, maxLength, errorMessage) {
  const text = normalizeText(value, maxLength);
  if (!text) {
    throw userError(errorMessage);
  }
  return text;
}

function optionalText(value, maxLength) {
  return normalizeText(value, maxLength);
}

function requirePattern(value, pattern, maxLength, errorMessage) {
  const text = requireText(value, maxLength, errorMessage);
  if (!pattern.test(text)) {
    throw userError(errorMessage);
  }
  return text;
}

function optionalPattern(value, pattern, maxLength, errorMessage) {
  const text = optionalText(value, maxLength);
  if (!text) {
    return '';
  }
  if (!pattern.test(text)) {
    throw userError(errorMessage);
  }
  return sanitizeForSheet(text);
}

function requireOneOf(value, allowedValues, errorMessage) {
  const text = requireText(value, 20, errorMessage);
  if (allowedValues.indexOf(text) === -1) {
    throw userError(errorMessage);
  }
  return text;
}

function optionalOneOf(value, allowedValues) {
  const text = optionalText(value, 20);
  if (!text) {
    return '';
  }
  if (allowedValues.indexOf(text) === -1) {
    throw userError('不正な入力値が含まれています。');
  }
  return sanitizeForSheet(text);
}

function normalizeText(value, maxLength) {
  if (value === null || value === undefined) {
    return '';
  }

  const text = String(value)
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();

  if (text.length > maxLength) {
    throw userError('入力内容が長すぎます。');
  }

  return text;
}

function sanitizeForSheet(value) {
  if (!value) {
    return '';
  }
  return FORMULA_PREFIX_PATTERN.test(value) ? "'" + value : value;
}

function userError(message) {
  const err = new Error(message);
  err.isUserError = true;
  return err;
}

function isUserError(err) {
  return Boolean(err && err.isUserError === true);
}

function buildResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
