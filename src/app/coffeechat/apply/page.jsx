import Link from "next/link";
import CoffeeChatForm from "@/components/CoffeeChatForm";
import { coffeechat as c } from "@/data/coffeechat";

// 광고 전용 바로 신청 페이지 — 광고 링크는 여기로 (/coffeechat/apply?utm_...)
export const metadata = {
  title: "커피챗 신청",
  description: c.hero.sub,
  robots: { index: false }, // 검색 노출은 소개 페이지(/coffeechat)로
};

export default function CoffeeChatApplyPage() {
  return (
    <div className="min-h-[80vh] bg-[#F7F3EA] pb-16 pt-8 sm:pt-14">
      <div id="apply" className="container-x max-w-2xl scroll-mt-16">
        <p className="text-xs font-bold tracking-[0.2em] text-[#5E6B3A]">NOBACK BUILDING COFFEE CHAT</p>
        <h1 className="mt-3 text-[28px] font-extrabold leading-snug text-[#3A2E22] [word-break:keep-all] sm:text-4xl">
          빌딩중개가 궁금하다면,
          <br />
          커피 한잔 어떠세요?
        </h1>
        <div className="mb-6 mt-4 flex flex-wrap gap-2 text-sm font-semibold text-[#3A2E22]">
          {["☕ 회당 1~2명", "🕒 30~40분", "📍 신사동 · 방배동", "무료"].map((t) => (
            <span key={t} className="rounded-full border border-[#D9CDB6] bg-white/70 px-3 py-1">{t}</span>
          ))}
        </div>
        <CoffeeChatForm />
        <p className="mt-5 text-center text-sm text-[#6B5E4E]">
          커피챗이 어떤 자리인지 궁금하다면{" "}
          <Link href="/coffeechat" className="font-bold text-[#5E6B3A] underline">소개 보기</Link>
        </p>
      </div>
    </div>
  );
}
