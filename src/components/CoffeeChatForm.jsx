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

// 커피챗 신청 — 1단계(기본 신청) → 2단계(사전 질문지, 한 화면에 한 묶음씩)
// 시안 단계: 실제 전송 없이 화면만 넘어감 (구글시트 연동은 결정 후 연결)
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
    return <label className="block">{label}<input value={value || ""} onChange={(e) => onChange(e.target.value)} className={input} placeholder={f.placeholder} /></label>;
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

export default function CoffeeChatForm({ initialStage = "apply" }) {
  const [stage, setStage] = useState(initialStage); // apply | intro | 0..n-1 | done
  const [basic, setBasic] = useState({ name: "", phone: "", age: "", slot: [], time: [] });
  const [agree, setAgree] = useState(false);
  const [ans, setAns] = useState({});
  const [id] = useState(() => `CC${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`);
  const [honey, setHoney] = useState("");
  const [src, setSrc] = useState({});
  useEffect(() => setSrc(utm()), []);
  const total = survey.steps.length;
  const top = useRef(null);
  const first = useRef(true);
  // 단계가 바뀌면 폼 맨 위로 스크롤 (모바일에서 다음 질문이 바로 보이게)
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage]);
  const toggle = (k, v) => setBasic((b) => ({ ...b, [k]: b[k].includes(v) ? b[k].filter((x) => x !== v) : [...b[k], v] }));
  const card = "rounded-2xl bg-white p-6 shadow-sm sm:p-8";

  // 1단계: 기본 신청
  if (stage === "apply") {
    const ok = basic.name && basic.phone && basic.age && basic.slot.length && agree;
    return (
      <form className={`${card} space-y-5`} onSubmit={(e) => {
        e.preventDefault();
        if (!ok) return;
        const slotLabel = basic.slot.map((x) => coffeechat.slots.find((s) => s.id === x)?.label + " " + coffeechat.slots.find((s) => s.id === x)?.place);
        send({ stage: "apply", id, name: basic.name, phone: basic.phone, age: basic.age, slot: slotLabel, time: basic.time, website: honey, ...src });
        track("coffeechat_apply", "Lead", { content_name: "커피챗 신청" });
        setStage("intro");
      }}>
        {/* 스팸 방지용 숨은 칸 (사람에겐 안 보임) */}
        <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} name="website" className="hidden" aria-hidden="true" />
        <label className="block"><span className={`text-sm font-bold ${INK}`}>성함</span>
          <input value={basic.name} onChange={(e) => setBasic({ ...basic, name: e.target.value })} className={input} placeholder="홍길동" />
        </label>
        <label className="block"><span className={`text-sm font-bold ${INK}`}>연락처</span>
          <input value={basic.phone} inputMode="tel" onChange={(e) => setBasic({ ...basic, phone: e.target.value })} className={input} placeholder="010-0000-0000" />
        </label>
        <div>
          <p className={`text-sm font-bold ${INK}`}>나이대</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {coffeechat.ages.map((a) => (
              <button type="button" key={a} onClick={() => setBasic({ ...basic, age: a })} className={chip(basic.age === a)}>{a}</button>
            ))}
          </div>
        </div>
        <div>
          <p className={`text-sm font-bold ${INK}`}>가능한 날 (복수 선택)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {coffeechat.slots.map((s) => (
              <button type="button" key={s.id} onClick={() => toggle("slot", s.id)} className={chip(basic.slot.includes(s.id))}>{s.label} · {s.place}</button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {coffeechat.times.map((t) => (
              <button type="button" key={t} onClick={() => toggle("time", t)} className={chip(basic.time.includes(t))}>{t}</button>
            ))}
          </div>
        </div>
        <label className={`flex items-start gap-3 text-sm ${SUB}`}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#5E6B3A]" />
          <span>[필수] 커피챗 진행을 위한 개인정보(성함·연락처·나이대·직업 및 답변 내용) 수집·이용에 동의합니다. 수집일로부터 1년 보관 후 파기합니다. <a href="/privacy" target="_blank" className="underline">자세히</a></span>
        </label>
        <button type="submit" disabled={!ok} className={btn}>커피챗 신청하기</button>
      </form>
    );
  }

  // 신청 완료 + 질문지 안내
  if (stage === "intro") {
    return (
      <div className={card}>
        <p className="text-3xl">☕</p>
        <p className={`mt-3 text-xl font-extrabold ${INK}`}>{basic.name || "신청자"}님, 신청이 접수됐어요</p>
        <div className={`mt-5 space-y-3 rounded-xl bg-[#F7F3EA] p-5 text-[15px] leading-relaxed ${INK}`}>
          {survey.intro.map((p) => <p key={p}>{p}</p>)}
          <p className={`text-right text-sm font-bold ${SUB}`}>— 윤상웅</p>
        </div>
        <p className={`mt-5 text-sm ${SUB}`}>약 7~10분 · 질문지를 작성해주신 분부터 일정을 잡아드려요.</p>
        <button onClick={() => setStage(0)} className={`${btn} mt-4`}>사전 질문지 작성하기</button>
        <button onClick={() => setStage("done")} className={`mt-3 w-full py-2 text-sm ${SUB} underline`}>나중에 할게요</button>
      </div>
    );
  }

  if (stage === "done") {
    return (
      <div className={`${card} text-center`}>
        <p className="text-4xl">🙌</p>
        <p className={`mt-4 text-xl font-extrabold ${INK}`}>정성껏 적어주셔서 감사합니다</p>
        <p className={`mt-2 leading-relaxed ${SUB}`}>꼼꼼히 읽고, 1~2일 안에 직접 연락드릴게요.</p>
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
