import { PhoneButton } from "@/components/common/PhoneButton";
import { ExternalLinkButton } from "@/components/common/ExternalLinkButton";

export function ContactCTA() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
      <h2 className="text-lg font-bold text-slate-900">연락처</h2>
      <p className="text-sm text-slate-500">궁금하신 사항은 아래로 연락해 주세요.</p>
      <div className="flex flex-col gap-3">
        <PhoneButton phone="010-4722-5319" label="인솔자 임길원 010-4722-5319" />
        <PhoneButton phone="010-2637-3411" label="가이드 권희수 010-2637-3411" />
        <ExternalLinkButton href="http://pf.kakao.com/_gIxlNb/chat" label="카카오채널 아트프렌즈" />
      </div>
    </div>
  );
}
