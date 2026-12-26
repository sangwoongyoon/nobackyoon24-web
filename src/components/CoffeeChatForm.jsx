"use client";

import { useEffect, useRef, useState } from "react";
import { coffeechat, survey } from "@/data/coffeechat";
import { track } from "@/lib/track";

// 구글 시트로 전송 (응답은 기다리지 않음 — 화면은 바로 다음 단계로)
function send(data) {
  if (!coffeechat.endpoint) return;
  try {
    fetch(coffeechat.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data), keepalive: true });
  } catch (e) {}
}

// 광고 유입 정보(UTM) — 첫 방문 때 주소창에서 읽어 저장
function utm() {
  const keys = ["utm_source", "utm_campaign", "utm_content"];
  const out = {};
  try {
    const q = new URLSearchParams(window.location.search);
    keys.forEach((k) => {
      const v = q.get(k);
      if (v) sessionStorage.setItem(k, v);
      out[k] = v || sessionStorage.getItem(k) || "";
    });
  } catch (e) {}
  return out;
}

// 커피챗 신청(CoffeeChatForm) — 짧은 신청서. 통화 후 만날 분께만 질문지(CoffeeChatSurvey) 링크를 보냄
const INK = "text-[#3A2E22]";
const SUB = "text-[#6B5E4E]";
const input =
  "mt-1.5 w-full rounded-xl border border-[#D9CDB6] bg-white px-4 py-3 text-[15px] outline-none focus:border-[#5E6B3A]";
const chip = (on) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition ${
    on ? "border-[#5E6B3A] bg-[#5E6B3A] text-white" : "border-[#D9CDB6] bg-white text-[#3A2E22]"
  }`;
const btn = "w-full rounded-xl bg-[#5E6B3A] py-4 text-base font-extrabold text-white transition hover:bg-[#4B5630] disabled:opacity-40";

function Field({ f, value, onChange }) {
  const label = (
    <span className={`text-sm font-bold ${INK}`}>
      {f.label}
      {f.required ? <span className="ml-1 text-[#B5562E]">*</span> : null}
    </span>
  );
  if (f.type === "text")
    return <label className="block">{label}<input inputMode={f.inputMode} value={value || ""} onChange={(e) => onChange(e.target.value)} className={input} placeholder={f.placeholder} /></label>;
  if (f.type === "long")
    return <label className="block">{label}<textarea rows={4} value={value || ""} onChange={(e) => onChange(e.target.value)} className={input} placeholder={f.placeholder} /></label>;
  const multi = f.type === "multi";
  const list = multi ? value || [] : value;
  return (
    <div>
      {label}
      <div className="mt-2 flex flex-wrap gap-2">
        {f.options.map((o) => {
          const on = multi ? list.includes(o) : list === o;
          return (
            <button key={o} type="button" className={chip(on)}
              onClick={() => onChange(multi ? (on ? list.filter((x) => x !== o) : [...list, o]) : o)}>
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Progress({ step, total }) {
  return (
    <div className="mb-6">
      <div className={`mb-2 flex justify-between text-xs font-bold ${SUB}`}>
        <span>사전 질문지</span>
        <span>{step} / {total}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[#EADFCB]">
        <div className="h-full rounded-full bg-[#5E6B3A] transition-all" style={{ width: `${(step / total) * 100}%` }} />
      </div>
    </div>
  );
}

const card = "rounded-2xl bg-white p-6 shadow-sm sm:p-8";

// 단계가 바뀌면 폼 맨 위로 스크롤 (모바일에서 다음 화면이 바로 보이게)
function useScrollTop(stage) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage]);
}

export default function CoffeeChatForm() {
  const [done, setDone] = useState(false);
  const [basic, setBasic] = useState({ name: "", phone: "", license: "", job: "", interest: "" });
  const [agree, setAgree] = useState(false);
  const [id] = useState(() => `CC${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`);
  const [honey, setHoney] = useState("");
  const [src, setSrc] = useState({});
  useEffect(() => setSrc(utm()), []);
  useScrollTop(done);
  const put = (k) => (v) => setBasic((b) => ({ ...b, [k]: v }));

  if (done) {
    return (
      <div className={`${card} text-center`}>
        <p className="text-4xl">☕</p>
        <p className={`mt-4 text-xl font-extrabold ${INK}`}>{basic.name}님, 신청해주셔서 감사합니다</p>
        <p className={`mt-3 leading-relaxed ${SUB}`}>
          1~2일 안에 윤상웅이 직접 전화드릴게요.
          <br />
          5분 정도 짧게 통화하고 날짜를 잡겠습니다.
        </p>
      </div>
    );
  }

  const ok = basic.name.trim() && basic.phone.trim() && basic.license && basic.job.trim() && basic.interest && agree;
  return (
    <form className={`${card} space-y-6`} onSubmit={(e) => {
      e.preventDefault();
      if (!ok) return;
      send({ stage: "apply", id, ...basic, website: honey, ...src });
      track("coffeechat_apply", "Lead", { content_name: "커피챗 신청" });
      setDone(true);
    }}>
      <Field f={{ type: "single", label: "공인중개사 자격증이 있으신가요?", required: true, options: coffeechat.licenses }} value={basic.license} onChange={put("license")} />
      <Field f={{ type: "text", label: "지금 어떤 일을 하고 계신가요?", required: true, placeholder: "예) 원룸·상가 중개, 회사원, 쉬는 중" }} value={basic.job} onChange={put("job")} />
      <Field f={{ type: "single", label: "빌딩 매매 중개에 얼마나 관심이 있으신가요?", required: true, options: coffeechat.interests }} value={basic.interest} onChange={put("interest")} />
      <Field f={{ type: "text", label: "성함", required: true, placeholder: "홍길동" }} value={basic.name} onChange={put("name")} />
      <Field f={{ type: "text", label: "연락처", required: true, placeholder: "010-0000-0000", inputMode: "tel" }} value={basic.phone} onChange={put("phone")} />
      <label className={`flex items-start gap-3 text-sm ${SUB}`}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#5E6B3A]" />
        <span>[필수] 커피챗 진행을 위한 개인정보(성함·연락처·자격증 여부·직업·관심도 및 사전 질문지 답변) 수집·이용에 동의합니다. 수집일로부터 1년 보관 후 파기합니다. <a href="/privacy" target="_blank" className="underline">자세히</a></span>
      </label>
      <button type="submit" disabled={!ok} className={btn}>커피챗 신청하기</button>
      <p className={`text-center text-xs ${SUB}`}>지금 다니시는 회사에는 연락하지 않습니다.</p>
      {/* 스팸 방지용 숨은 칸 (사람에겐 안 보임) */}
      <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} name="website" className="hidden" aria-hidden="true" />
    </form>
  );
}

// 사전 질문지 — 신청번호(id)가 붙은 링크로만 작성 가능
export function CoffeeChatSurvey({ id }) {
  const [stage, setStage] = useState("intro"); // intro | 0..n-1 | done
  const [ans, setAns] = useState({});
  useScrollTop(stage);
  const total = survey.steps.length;

  if (!/^CC[A-Z0-9]{6,20}$/.test(id || "")) {
    return (
      <div className={`${card} text-center`}>
        <p className={`text-lg font-extrabold ${INK}`}>링크를 다시 확인해주세요</p>
        <p className={`mt-2 leading-relaxed ${SUB}`}>보내드린 링크를 그대로 눌러주세요. 계속 안 열리면 저에게 바로 답장 주세요.</p>
      </div>
    );
  }

  if (stage === "intro") {
    return (
      <div className={card}>
        <div className={`space-y-3 text-[15px] leading-relaxed ${INK}`}>
          {survey.intro.map((p) => <p key={p}>{p}</p>)}
          <p className={`text-right text-sm font-bold ${SUB}`}>— 윤상웅</p>
        </div>
        <button onClick={() => setStage(0)} className={`${btn} mt-6`}>질문 5개 작성하기</button>
      </div>
    );
  }

  if (stage === "done") {
    return (
      <div className={`${card} text-center`}>
        <p className="text-4xl">🙌</p>
        <p className={`mt-4 text-xl font-extrabold ${INK}`}>정성껏 적어주셔서 감사합니다</p>
        <p className={`mt-2 leading-relaxed ${SUB}`}>꼼꼼히 읽고 준비하겠습니다. 커피챗에서 뵙겠습니다.</p>
      </div>
    );
  }

  // 질문지 단계
  const s = survey.steps[stage];
  const ok = s.fields.every((f) => !f.required || (ans[f.id] && String(ans[f.id]).trim()));
  return (
    <div className={card}>
      <Progress step={stage + 1} total={total} />
      <p className={`text-lg font-extrabold ${INK}`}>{s.title}</p>
      <div className="mt-5 space-y-6">
        {s.fields.map((f) => <Field key={f.id} f={f} value={ans[f.id]} onChange={(v) => setAns({ ...ans, [f.id]: v })} />)}
      </div>
      <div className="mt-8 flex gap-3">
        {stage > 0 && <button onClick={() => setStage(stage - 1)} className={`w-1/3 rounded-xl border border-[#D9CDB6] py-4 font-bold ${INK}`}>이전</button>}
        <button disabled={!ok} onClick={() => {
          if (stage + 1 < total) return setStage(stage + 1);
          send({ stage: "survey", id, answers: ans });
          track("coffeechat_survey", null, {});
          setStage("done");
        }} className={btn}>
          {stage + 1 < total ? "다음" : "제출하기"}
        </button>
      </div>
    </div>
  );
}
