import CoffeeChatForm from "@/components/CoffeeChatForm";
import VideoGallery from "@/components/VideoGallery";
import { coffeechat as c } from "@/data/coffeechat";
import { seminar } from "@/data/seminar";

export const metadata = {
  title: "노빠꾸 빌딩 커피챗",
  description: `${c.hero.title.join(" ")} ${c.hero.sub}`,
  openGraph: { title: "노빠꾸 빌딩 커피챗", description: c.hero.sub, url: "/coffeechat" },
};

const IVORY = "bg-[#F7F3EA]";
const INK = "text-[#3A2E22]";
const SUB = "text-[#6B5E4E]";

function Head({ en, title }) {
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.2em] text-[#5E6B3A]">{en}</p>
      <h2 className={`mt-2 text-2xl font-extrabold leading-snug sm:text-3xl ${INK}`}>{title}</h2>
    </div>
  );
}

export default function CoffeeChatPage() {
  return (
    <div className={IVORY}>
      {/* HERO — 사진 없이 타이포 중심 (카페 사진 촬영 후 교체 예정) */}
      <section className="relative overflow-hidden pb-14 pt-12 sm:pb-24 sm:pt-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FFF8E8] blur-2xl sm:h-[28rem] sm:w-[28rem]" />
        <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" stroke="#5E6B3A" strokeWidth="2.4" strokeLinecap="round"
          className="pointer-events-none absolute -bottom-6 right-2 h-40 w-40 opacity-25 sm:right-16 sm:h-72 sm:w-72 sm:opacity-40">
          <path d="M24 52h58v18c0 16-13 28-29 28S24 86 24 70V52z" />
          <path d="M82 58h6c7 0 11 5 11 11s-4 11-11 11h-8" />
          <path d="M14 106h80" />
          <path d="M42 40c-4-6 4-10 0-16M54 40c-4-6 4-10 0-16M66 40c-4-6 4-10 0-16" />
        </svg>
        <div className="container-x relative max-w-3xl">
          <p className="text-xs font-bold tracking-[0.2em] text-[#5E6B3A]">{c.hero.eyebrow}</p>
          <h1 className={`mt-5 [word-break:keep-all] text-[38px] font-extrabold leading-[1.22] sm:text-6xl ${INK}`}>
            {c.hero.title.map((t) => (
              <span key={t} className="block">{t}</span>
            ))}
          </h1>
          <p className={`mt-6 max-w-xl [word-break:keep-all] text-lg leading-relaxed ${SUB}`}>{c.hero.sub}</p>
          <div className="mt-7 flex flex-wrap gap-2 text-sm font-semibold">
            {["☕ 회당 1~2명", "🕒 30~40분", "📍 신사동 · 방배동", "무료"].map((t) => (
              <span key={t} className={`rounded-full border border-[#D9CDB6] bg-white/70 px-3.5 py-1.5 ${INK}`}>{t}</span>
            ))}
          </div>
          <a href="#apply" className="mt-9 inline-flex w-full items-center justify-center rounded-xl bg-[#5E6B3A] px-10 py-4 text-base font-extrabold text-white transition hover:bg-[#4B5630] sm:w-auto">
            커피챗 신청하기
          </a>
        </div>
      </section>

      {/* WHY */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x max-w-3xl">
          <Head en="WHY" title={c.why.title} />
          {c.why.body.map((p) => (
            <p key={p} className={`mt-5 text-[17px] leading-[1.85] ${SUB}`}>{p}</p>
          ))}
        </div>
      </section>

      {/* QUESTIONS */}
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <Head en="QUESTIONS" title="이런 이야기를 나눠요" />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.questions.map((q) => (
              <div key={q} className={`rounded-2xl bg-white px-5 py-4 text-[15px] font-semibold shadow-sm ${INK}`}>
                <span className="mr-2 text-[#5E6B3A]">Q.</span>
                {q}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOST */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid items-center gap-8 sm:grid-cols-[220px_1fr]">
          <div className="mx-auto aspect-square w-44 overflow-hidden rounded-full bg-[#EDE6D6] sm:w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.host.photo} alt={c.host.name} className="h-[170%] w-full max-w-none object-cover object-top" />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xs font-bold tracking-[0.2em] text-[#5E6B3A]">HOST</p>
            <p className={`mt-2 text-2xl font-extrabold ${INK}`}>{c.host.name}</p>
            <p className={`mt-1 text-sm ${SUB}`}>{c.host.role}</p>
            {c.host.lines.map((l) => (
              <p key={l} className={`mt-3 leading-relaxed ${INK}`}>{l}</p>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section className="bg-[#3F4A26] py-14 text-white sm:py-20">
        <div className="container-x">
          <p className="text-xs font-bold tracking-[0.2em] text-[#D9CDB6]">STORIES</p>
          <h2 className="mt-2 text-2xl font-extrabold leading-snug sm:text-3xl">먼저 이야기 나눈 사람들</h2>
          <p className="mt-3 text-white/70">채용세미나에서 만나 지금 함께 일하는 동료들의 이야기예요.</p>
          <div className="mt-8">
            <VideoGallery videos={seminar.videos.slice(0, 4).map(({ thumbnail, ...v }) => v)} />
          </div>
        </div>
      </section>

      {/* INFO */}
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <Head en="INFO" title="이렇게 진행해요" />
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {c.info.map((i) => (
              <div key={i.label} className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-xs font-bold text-[#5E6B3A]">{i.label}</p>
                <p className={`mt-1.5 font-bold leading-snug ${INK}`}>{i.value}</p>
              </div>
            ))}
          </div>
          <p className={`mt-6 rounded-2xl border border-[#D9CDB6] bg-white/60 p-5 text-sm leading-relaxed ${SUB}`}>{c.recruitNote}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x max-w-3xl">
          <Head en="FAQ" title="자주 묻는 질문" />
          <div className="mt-8 divide-y divide-[#EADFCB]">
            {c.faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className={`flex cursor-pointer list-none items-center justify-between font-bold ${INK}`}>
                  {f.q}
                  <span className="text-[#5E6B3A] transition group-open:rotate-45">＋</span>
                </summary>
                <p className={`mt-3 leading-relaxed ${SUB}`}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* APPLY */}
      <section id="apply" className="scroll-mt-16 py-14 sm:py-20">
        <div className="container-x max-w-2xl">
          <Head en="APPLY" title="커피 한잔 신청하기" />
          <p className={`mb-8 mt-3 ${SUB}`}>1분이면 끝나요. 이력서 같은 건 필요 없습니다.</p>
          <CoffeeChatForm />
        </div>
      </section>
    </div>
  );
}
