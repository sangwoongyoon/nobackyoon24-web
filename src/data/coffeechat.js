// =====================================================================
//  노빠꾸 빌딩 커피챗 — 페이지 문구·운영 정보 (여기만 고치면 페이지에 반영)
// =====================================================================
export const coffeechat = {
  name: "노빠꾸 빌딩 커피챗",
  status: "open", // open | paused
  // 구글 Apps Script 웹 앱 주소 (docs/coffeechat/apps-script.gs 배포 후 붙여넣기). 비어 있으면 전송 안 함
  endpoint: "https://script.google.com/macros/s/AKfycbxGCnGX0zyH_PiLsWvG9HO45kkMzTdOIokPrnWmOxDknJvF_6wnRaZDE8oeKPMob2Vx/exec",

  hero: {
    eyebrow: "NOBACK BUILDING COFFEE CHAT",
    title: ["빌딩중개가 궁금하다면,", "커피 한잔 어떠세요?"],
    sub: "현직 빌딩중개인과 나누는 가볍고 솔직한 이야기. 커피는 제가 사겠습니다.",
  },

  why: {
    title: "왜 커피챗을 하냐면요",
    body: [
      "빌딩중개 일을 8년 하다 보니 주변에서 비슷한 질문을 정말 많이 받습니다. 무슨 일을 하는지, 수입은 어떤지, 첫 계약까지 얼마나 걸리는지.",
      "검색으로는 잘 안 나오는 이야기라, 차라리 커피 한잔하면서 편하게 답해드리려고 합니다. 거창한 강의나 세미나가 아닙니다.",
    ],
  },

  questions: [
    "빌딩중개인은 하루를 어떻게 보내요?",
    "수입 구조는 어떻게 돼요?",
    "첫 계약까지 보통 얼마나 걸려요?",
    "자격증 없이도 시작할 수 있어요?",
    "영업 경력이 도움이 되나요?",
    "아파트·상가 중개랑 뭐가 달라요?",
  ],

  host: {
    name: "윤상웅",
    role: "원빌딩부동산중개 상무 · 빌딩중개 8년차",
    photo: "/images/seminar/mentor-yoonsangwoong.webp",
    lines: ["인맥 없이 빌딩중개를 시작했습니다.", "같이 일하던 후배 7명이 지금은 각자 팀을 이끌고 있어요."],
  },

  // 신청서 '가능한 일정' 선택지 = 운영 장소·시간대
  slots: [
    { id: "weekday", label: "평일", place: "강남구 신사동", desc: "회사 근처 카페" },
    { id: "weekend", label: "주말", place: "서초구 방배동", desc: "방배역 인근 카페" },
  ],
  times: ["오전", "점심", "오후", "저녁 이후"],
  ages: ["20대", "30대 초반", "30대 후반", "40대 초반", "40대 후반"],

  info: [
    { label: "인원", value: "회당 1~2명" },
    { label: "시간", value: "30~40분" },
    { label: "장소", value: "평일 신사동 · 주말 방배동" },
    { label: "비용", value: "무료 (커피는 제가 삽니다)" },
  ],

  faq: [
    { q: "당장 이직 생각이 없어도 되나요?", a: "물론입니다. 빌딩중개가 어떤 일인지 궁금한 것만으로 충분해요." },
    { q: "자격증이 없어도 신청할 수 있나요?", a: "네. 자격증 유무와 관계없이 누구나 신청할 수 있습니다." },
    { q: "신청하면 어떻게 진행되나요?", a: "남겨주신 연락처로 직접 연락드려 날짜와 장소를 정합니다." },
    { q: "채용과 관련이 있나요?", a: "커피챗 자체는 채용 면접이 아닙니다. 대화 후 서로 원하면 원빌딩 합류 상담으로 이어질 수 있고, 원치 않으면 그걸로 끝입니다." },
  ],

  recruitNote:
    "커피챗은 채용 면접이 아닙니다. 다만 대화 후 서로 원하는 경우, 원빌딩부동산중개 합류 상담으로 이어질 수 있습니다.",
};

// ---- 사전 질문지 (신청 후 이어서 작성) ----
export const survey = {
  intro: [
    "저도 시간을 내서 8년간 쌓은 경험과 노하우, 그리고 앞으로의 비전을 솔직하게 나누려고 합니다.",
    "그만큼 여러분의 이야기도 구체적으로 듣고 싶습니다. 저 역시 좋은 분들을 만나며 배우고, 함께 성장하길 원합니다.",
    "의지든 경험이든 한쪽만 주고받는 관계는 오래가지 못하니까요. 정성껏 적어주신 만큼, 저도 더 깊이 있는 대화를 준비하겠습니다.",
  ],
  steps: [
    {
      title: "지금의 나",
      fields: [
        { id: "job", type: "text", label: "현재 하시는 일과 업종", required: true, placeholder: "예) 수입차 딜러, 상가 중개, 취업 준비" },
        { id: "career", required: true, type: "single", label: "사회생활 경력", options: ["1년 미만", "1~3년", "3~7년", "7년 이상"] },
        { id: "sales", required: true, type: "multi", label: "영업 경험 (복수 선택)", options: ["개인 고객 영업", "법인 영업", "중개업", "없음"] },
        { id: "license", required: true, type: "single", label: "공인중개사 자격", options: ["보유", "준비 중", "없음"] },
      ],
    },
    {
      title: "경험",
      fields: [
        { id: "best", type: "long", label: "지금까지 가장 성과를 냈던 경험을 숫자와 함께 적어주세요", placeholder: "예) 월 계약 ○건, 목표 대비 ○○% 달성, 팀 내 1등" },
        { id: "hard", type: "long", label: "가장 힘들었던 순간과, 그걸 어떻게 넘겼는지", placeholder: "솔직하게 적어주세요" },
      ],
    },
    {
      title: "의지",
      fields: [
        { id: "why", type: "long", label: "빌딩중개에 관심을 갖게 된 계기는?" },
        { id: "vision", type: "long", label: "3년 뒤, 어떤 모습이고 싶으세요?" },
        { id: "tried", type: "multi", label: "빌딩중개를 위해 직접 알아보거나 해본 것", options: ["유튜브", "책", "세미나", "현직자 만남", "아직 없음"] },
      ],
    },
    {
      title: "커피챗",
      fields: [
        { id: "questions", type: "long", label: "커피챗에서 꼭 묻고 싶은 질문", placeholder: "편하게 적어주세요" },
        { id: "give", type: "long", label: "반대로, 제가 당신에게서 배울 수 있는 게 있다면? (선택)" },
        { id: "recruit", type: "single", label: "커피챗 후 합류 상담", options: ["원해요", "대화 후 결정할게요", "아니요"] },
        { id: "source", type: "single", label: "저를 어디서 알게 되셨나요?", options: ["인스타", "유튜브", "스레드", "블로그", "지인", "기타"] },
      ],
    },
  ],
};
