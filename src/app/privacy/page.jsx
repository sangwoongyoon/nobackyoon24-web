import PageHero from "@/components/PageHero";
import { site } from "@/data/site";

export const metadata = { title: "개인정보처리방침" };

// =====================================================================
//  개인정보처리방침 (2026-12-05 커피챗 반영)
// =====================================================================
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="개인정보처리방침" />

      <section className="section">
        <article className="container-x max-w-3xl space-y-8 text-sm leading-relaxed text-ink/90">
          <p>
            {site.legal.officeName}(이하 &lsquo;회사&rsquo;)는 이용자의 개인정보를 중요하게 생각하며,
            「개인정보 보호법」 등 관련 법령을 준수합니다. 본 방침은 회사가 제공하는 웹사이트(
            {site.domain})에서의 개인정보 처리에 관한 사항을 안내합니다.
          </p>

          <div>
            <h2 className="text-lg font-bold text-brand">1. 수집하는 개인정보 항목</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>문의·상담: (필수) 성함, 연락처 / (선택) 이메일, 문의 내용에 포함된 정보</li>
              <li>
                커피챗 신청: (필수) 성함, 연락처, 나이대, 참석 가능 일정, 현재 직업, 사회생활 경력, 영업 경험,
                공인중개사 자격 여부 / (선택) 시간대, 경험·관심 계기·향후 목표 등 사전 질문지 답변, 합류 상담 희망
                여부, 유입 경로
              </li>
              <li>자동 수집: 광고 유입 정보(어느 광고·채널에서 방문했는지), 방문 기록(Google Analytics, Meta 픽셀)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand">2. 개인정보의 수집 및 이용 목적</h2>
            <p className="mt-2">
              문의·상담 응대, 중개 서비스 제공, 커피챗 일정 안내 및 진행, 희망자에 한한 채용(합류) 상담, 문의·신청
              이력 관리를 목적으로만 이용하며, 목적 외로 이용하지 않습니다.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand">3. 보유 및 이용 기간</h2>
            <p className="mt-2">
              문의 및 커피챗 신청 정보는 <b>수집일로부터 1년간</b> 보관한 뒤 지체 없이 파기합니다. 이용자가 그
              전에 삭제를 요청하면 즉시 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안
              보관합니다.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand">4. 개인정보의 제3자 제공</h2>
            <p className="mt-2">
              회사는 이용자의 동의 없이 개인정보를 외부에 제공하지 않습니다. 다만 법령에 근거하거나
              수사기관의 적법한 요청이 있는 경우는 예외로 합니다.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand">5. 개인정보 처리의 위탁 및 보관 장소</h2>
            <p className="mt-2">
              회사는 신청 정보의 보관과 접수 알림을 위해 Google LLC의 서비스(Google 스프레드시트·Gmail)를
              이용합니다. 해당 정보는 Google의 서버(국외 포함)에 저장되며, 접근 권한은 개인정보 보호책임자에게만
              있습니다. 보관 기간은 위 3항과 같습니다.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand">6. 개인정보의 파기</h2>
            <p className="mt-2">
              보유 기간이 경과하거나 처리 목적이 달성된 개인정보는 재생이 불가능한 방법으로 지체 없이
              파기합니다.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand">7. 이용자의 권리</h2>
            <p className="mt-2">
              이용자는 언제든지 자신의 개인정보에 대한 열람·정정·삭제·처리정지를 요청할 수 있으며,
              아래 보호책임자에게 연락하시면 지체 없이 조치합니다.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand">8. 개인정보 보호책임자</h2>
            <p className="mt-2">
              성명: {site.legal.privacyOfficer}
              <br />
              연락처: {site.legal.phone}
              <br />
              이메일: {site.contact.email}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand">9. 고지의 의무</h2>
            <p className="mt-2">
              본 개인정보처리방침의 내용 추가·삭제 및 수정이 있을 시에는 시행 전 웹사이트를 통해
              공지합니다.
            </p>
            <p className="mt-4 text-muted">시행일: 2026년 12월 5일</p>
          </div>
        </article>
      </section>
    </>
  );
}
