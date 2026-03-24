/**
 * 青森歯科医療専門学校 歯科衛生士科同窓会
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
const SPREADSHEET_ID = '1DJTQHUSWW2dULwHqOhUYRY3sERdoKviuTfGC1X7ozik';
const SHEET_NAME = '出欠回答';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // 必須項目チェック
    if (!data.name || !data.graduationYear || !data.attendance || !data.email) {
      return buildResponse({ success: false, message: '必須項目が入力されていません。' });
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);

    // シートが存在しなければ作成
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // ヘッダー行がなければ追加
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['受信日時', 'お名前', '卒業期', 'ご出欠', 'メールアドレス', 'メッセージ']);
      sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
    }

    sheet.appendRow([
      new Date(),
      data.name.trim(),
      data.graduationYear.trim(),
      data.attendance,
      data.email.trim(),
      (data.message || '').trim(),
    ]);

    return buildResponse({ success: true, message: '回答を受け付けました。' });
  } catch (err) {
    return buildResponse({ success: false, message: 'サーバーエラーが発生しました: ' + err.message });
  }
}

function doGet() {
  return buildResponse({ status: 'ok' });
}

function buildResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
