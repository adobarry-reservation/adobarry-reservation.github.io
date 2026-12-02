// ===== 設定ファイル：ここだけ書き換えれば動きます =====
window.ADOBARRY_CONFIG = {
  // Google Apps Script（gas/Code.gs）を「ウェブアプリ」として公開したURLを貼り付けてください。
  // 空のままだと送信はテストモード（実際には送られません）になります。
  ENDPOINT: "https://script.google.com/macros/s/AKfycbyFqIARIvQHy1d6SlHr-whyYykNJM12X9qkPU1aP_h34sEf6LsX5Riz9__A2l7-8XfbqA/exec",

  // 予約完了画面に出す LINE 公式アカウントのURL（例: https://lin.ee/xxxxxxx）
  LINE_URL: "https://lin.ee/R7waOBQ",

  // 予約可能な最短日（今日から何日後か）
  MIN_DAYS_AHEAD: 2,

  // 到着時間の選択肢
  TIME_SLOTS: ["8〜9時", "12〜14時", "15〜18時"],

  // 1種類あたりの最大台数
  MAX_QTY: 10,

  // 期間限定の割引（UNTIL の日の23:59までにこのフォームから申し込むと合計から割引）
  // やめる時は CAMPAIGN: null にする
  CAMPAIGN: { UNTIL: "2026-11-15", RATE: 0.10, LABEL: "Web予約限定 10%OFF" },

  // リピート割（SMSのリンク ?src=sms から来た場合だけ、UNTIL までの申し込みに適用）
  // やめる時は REPEAT: null にする
  REPEAT: { UNTIL: "2026-12-31", RATE: 0.10, LABEL: "リピート割 10%OFF" }
};
