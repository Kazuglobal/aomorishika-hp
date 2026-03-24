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

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // 必須項目チェック
    if (!data.name || !data.attendance || !data.postalCode || !data.address || !data.privacyConsent) {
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

    sheet.appendRow([
      new Date(),
      String(data.name || '').trim(),
      String(data.graduationEra || '').trim(),
      String(data.graduationYear || '').trim(),
      String(data.graduationRound || '').trim(),
      String(data.graduationCourse || '').trim(),
      String(data.attendance || '').trim(),
      String(data.postalCode || '').trim(),
      String(data.address || '').trim(),
      data.addressChanged ? '変更あり' : '',
      String(data.comment || '').trim(),
      String(data.guest1Name || '').trim(),
      String(data.guest1Era || '').trim(),
      String(data.guest1Year || '').trim(),
      String(data.guest2Name || '').trim(),
      String(data.guest2Era || '').trim(),
      String(data.guest2Year || '').trim(),
      data.privacyConsent ? '同意済み' : '',
    ]);

    return buildResponse({ success: true, message: '出欠のご連絡を受け付けました。' });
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
