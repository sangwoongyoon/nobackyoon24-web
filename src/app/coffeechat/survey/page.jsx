import { CoffeeChatSurvey } from "@/components/CoffeeChatForm";

// 사전 질문지 — 통화 후 만나기로 한 분께만 보내는 링크 (/coffeechat/survey?id=신청번호, 시트의 '질문지 링크' 칸)
export const metadata = {
  title: "커피챗 사전 질문지",
  robots: { index: false },
};

export default async function CoffeeChatSurveyPage({ searchParams }) {
  const { id } = (await searchParams) || {};
  return (
    <div className="min-h-[80vh] bg-[#F7F3EA] pb-16 pt-8 sm:pt-14">
      <div id="apply" className="container-x max-w-2xl scroll-mt-16">
        <p className="text-xs font-bold tracking-[0.2em] text-[#5E6B3A]">NOBACK BUILDING COFFEE CHAT</p>
        <h1 className="mb-6 mt-3 text-[28px] font-extrabold leading-snug text-[#3A2E22] [word-break:keep-all] sm:text-4xl">
          만나기 전에,
          <br />
          조금만 들려주세요
        </h1>
        <CoffeeChatSurvey id={String(id || "")} />
      </div>
    </div>
  );
}
