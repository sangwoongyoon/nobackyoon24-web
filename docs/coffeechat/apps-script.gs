/**
 * 노빠꾸 빌딩 커피챗 — 신청 접수 (구글 시트 + Gmail 알림)
 *
 * 설치: https://script.google.com/create → 이 코드 전체 붙여넣기 → 저장
 *       → 상단에서 setup 함수 선택 후 ▶ 실행 (최초 1회, 권한 허용)
 *         → 구글 드라이브에 '노빠꾸 빌딩 커피챗 신청자' 시트가 자동 생성됨 (실행 로그에 주소 표시)
 *       → 배포 → 새 배포 → 웹 앱 (실행: 나 / 액세스: 모든 사용자) → URL 복사
 */

const SHEET_NAME = "신청자";
const NOTIFY_EMAIL = ""; // 비우면 시트 주인 Gmail로 발송

// [신청 정보] — 홈페이지가 자동으로 채우는 칸
const AUTO_COLS = [
  "신청번호", "신청일시", "성함", "연락처", "나이대", "가능한 날", "시간대",
  "유입 플랫폼", "유입 광고 소재", "캠페인", "질문지 작성", "답변 분량(자)",
  "현재 직업", "사회생활 경력", "영업 경험", "공인중개사", "관심도", "질문지 링크", "가장 큰 성과", "힘들었던 순간과 극복",
  "관심 계기", "3년 뒤 모습", "해본 것", "묻고 싶은 질문", "제가 배울 수 있는 것", "합류 상담", "알게 된 경로",
];
// [관리] — 대표님이 직접 채우는 칸 (드롭다운 포함)
const MANAGE_COLS = {
  "연락 여부": ["미연락", "연락완료", "부재"],
  "참석 확정": ["대기", "확정", "취소"],
  "커피챗 진행일": null,
  "담당 진행자": null,
  "실제 참석": ["참석", "노쇼"],
  "커피챗 결과": ["면접 희망", "보류", "종료"],
  "면접 진행": ["예정", "완료", "안함"],
  "최종 채용": ["채용", "불합격", "본인 고사"],
  "배정 팀": null,
  "비고": null,
};
const SURVEY_URL = "https://nobackyoon24.com/coffeechat/survey?id="; // 만날 분께 보낼 질문지
const SURVEY_MAP = {
  job: "현재 직업", career: "사회생활 경력", sales: "영업 경험", license: "공인중개사",
  best: "가장 큰 성과", hard: "힘들었던 순간과 극복", why: "관심 계기", vision: "3년 뒤 모습",
  tried: "해본 것", questions: "묻고 싶은 질문", give: "제가 배울 수 있는 것",
  recruit: "합류 상담", source: "알게 된 경로",
};

function headers_() { return AUTO_COLS.concat(Object.keys(MANAGE_COLS)); }

// 시트 찾기: 저장된 시트 → (없으면) 새로 만들기
function ss_() {
  const props = PropertiesService.getScriptProperties();
  const saved = props.getProperty("SHEET_ID");
  if (saved) return SpreadsheetApp.openById(saved);
  const bound = SpreadsheetApp.getActiveSpreadsheet && SpreadsheetApp.getActiveSpreadsheet();
  const ss = bound || SpreadsheetApp.create("노빠꾸 빌딩 커피챗 신청자");
  props.setProperty("SHEET_ID", ss.getId());
  return ss;
}

function sheet_() {
  const ss = ss_();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    const def = ss.getSheetByName("시트1") || ss.getSheetByName("Sheet1");
    if (def && ss.getSheets().length > 1) ss.deleteSheet(def);
  }
  return sh;
}

/** 최초 1회 실행: 제목줄·드롭다운·서식 세팅 */
function setup() {
  const sh = sheet_();
  const h = headers_();
  // 새 칸이 생기면 기존 데이터를 밀어서 끼워 넣기 (데이터 보존)
  if (sh.getLastColumn() > 0) {
    let cur = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
    h.forEach((name, i) => {
      if (cur.indexOf(name) === -1 && i > 0 && i < cur.length) {
        sh.insertColumnBefore(i + 1);
        cur.splice(i, 0, name);
      }
    });
    sh.getRange(2, 1, Math.max(sh.getMaxRows() - 1, 1), sh.getMaxColumns()).clearDataValidations();
  }
  sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight("bold").setWrap(true);
  sh.getRange(1, 1, 1, AUTO_COLS.length).setBackground("#EADFCB");
  sh.getRange(1, AUTO_COLS.length + 1, 1, h.length - AUTO_COLS.length).setBackground("#C9D1B0");
  sh.setFrozenRows(1);
  sh.setFrozenColumns(3);
  Object.entries(MANAGE_COLS).forEach(([name, opts]) => {
    if (!opts) return;
    const col = h.indexOf(name) + 1;
    const rule = SpreadsheetApp.newDataValidation().requireValueInList(opts, true).setAllowInvalid(false).build();
    sh.getRange(2, col, sh.getMaxRows() - 1, 1).setDataValidation(rule);
  });
  const dateCol = h.indexOf("커피챗 진행일") + 1;
  sh.getRange(2, dateCol, sh.getMaxRows() - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireDate().build());
  Logger.log("✅ 시트 준비 완료: " + ss_().getUrl());
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || "{}");
    if (d.website) return ok_(); // 스팸 봇 (숨은 칸을 채운 경우)
    const sh = sheet_();
    const h = headers_();
    const clean = (v) => String(Array.isArray(v) ? v.join(", ") : v || "").replace(/^[=+\-@]/, "'$&").slice(0, 2000);

    if (d.stage === "apply") {
      if (!d.name || !d.phone) return ok_();
      const row = h.map(() => "");
      const set = (k, v) => (row[h.indexOf(k)] = clean(v));
      const id = /^CC[A-Z0-9]{6,20}$/.test(d.id || "") ? d.id
        : "CC" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase(); // 메타 신청서는 여기서 번호 발급
      set("신청번호", id); set("질문지 링크", SURVEY_URL + id);
      row[h.indexOf("신청일시")] = new Date();
      set("성함", d.name); set("연락처", d.phone); set("나이대", d.age);
      set("가능한 날", d.slot); set("시간대", d.time);
      set("현재 직업", d.job); set("공인중개사", d.license); set("관심도", d.interest);
      set("유입 플랫폼", d.utm_source); set("유입 광고 소재", d.utm_content); set("캠페인", d.utm_campaign);
      set("질문지 작성", "미작성"); set("연락 여부", "미연락"); set("참석 확정", "대기");
      sh.appendRow(row);
      notify_("[신규 커피챗 신청]", [
        "공인중개사: " + clean(d.license),
        "하는 일: " + clean(d.job),
        "관심도: " + clean(d.interest),
        "유입 경로: " + (clean(d.utm_source) || "직접 방문") + (d.utm_content ? " · " + clean(d.utm_content) : ""),
        "",
        "※ 성함·연락처는 시트에서 확인하세요.",
      ]);
    }

    if (d.stage === "survey") {
      const ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues().flat().map(String);
      const r = ids.indexOf(String(d.id));
      if (r < 0) return ok_();
      const rowNum = r + 2;
      Object.entries(SURVEY_MAP).forEach(([k, col]) => {
        if (d.answers && d.answers[k] != null) sh.getRange(rowNum, h.indexOf(col) + 1).setValue(clean(d.answers[k]));
      });
      sh.getRange(rowNum, h.indexOf("질문지 작성") + 1).setValue("완료");
      // 성의 판단용: 서술형 답변 글자 수 합계
      const a = d.answers || {};
      const len = ["best", "hard", "why", "vision", "questions", "give"].reduce((n, k) => n + String(a[k] || "").trim().length, 0);
      sh.getRange(rowNum, h.indexOf("답변 분량(자)") + 1).setValue(len);
      // 알림 메일은 신청 1건당 1통만 (질문지 완료는 시트의 "질문지 작성" 칸에서 확인)
    }
    return ok_();
  } finally {
    lock.releaseLock();
  }
}

function notify_(title, lines) {
  const to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
  const url = ss_().getUrl();
  MailApp.sendEmail(to, title, lines.concat(["", "시트 열기: " + url]).join("\n"));
}

function ok_() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
