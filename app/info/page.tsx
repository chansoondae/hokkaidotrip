import { PhoneButton } from "@/components/common/PhoneButton";
import { ExternalLinkButton } from "@/components/common/ExternalLinkButton";

const sections = [
  {
    emoji: "💴",
    title: "환전",
    content: "일본은 현금 사용이 많습니다. 엔화로 환전하여 준비하세요. 공항 환전보다 시중 은행이나 환전소가 유리할 수 있습니다. 1인 기준 5만엔~10만엔 정도 준비 권장합니다.",
  },
  {
    emoji: "📱",
    title: "유심/로밍",
    content: "국내 통신사 데이터 로밍 또는 인천공항 유심 수령을 추천합니다. 일본 전역에서 데이터 사용이 가능한 상품을 선택하세요. 공항 수령 시 당일 출발 2시간 전까지 신청해야 합니다.",
  },
  {
    emoji: "🛡️",
    title: "여행자보험",
    content: "여행자보험은 투어 비용에 포함되어 있습니다. 별도 가입하실 필요 없습니다.",
  },
  {
    emoji: "🔐",
    title: "귀중품 보관",
    content: "여권은 항상 안전하게 보관하세요. 호텔 룸 세이프(금고)나 프런트에 맡기는 것을 권장합니다. 분실 시 대사관 연락처: 주일 한국대사관 +81-3-3452-7611",
  },
  {
    emoji: "👕",
    title: "옷차림",
    content: "7월 중순 홋카이도는 본주에 비해 서늘합니다. 낮 기온은 22~27°C 정도이나 아침저녁은 서늘할 수 있어 얇은 겉옷을 꼭 챙기세요. 운해 테라스(새벽 4~5시)는 특히 춥습니다 — 패딩이나 두꺼운 재킷 필수입니다. 야외 활동이 많으니 편한 신발 필수입니다. 자외선이 강하므로 선크림, 모자도 준비하세요.",
  },
  {
    emoji: "☁️",
    title: "운해 테라스 안내",
    content: "운해 테라스 개방 시간: 4:30 ~ 8:00\n곤돌라를 타고 올라가는 리조트 시설입니다. 날씨에 따라 운해가 보이지 않을 수 있습니다.\n새벽에 올라가는 만큼 따뜻한 복장이 반드시 필요합니다.\n자세한 내용은 호시노 리조트 토마무 프런트에서 확인하세요.",
  },
  {
    emoji: "🍽️",
    title: "식사",
    content: "1일차 조식·중식은 불포함으로 개별 부담입니다. 신치토세 공항 내 음식점을 이용하세요.\n4일차 중식도 공항 내 개별 부담입니다.\n알레르기나 식사 제한이 있으신 분은 사전에 인솔자에게 알려주세요.",
  },
  {
    emoji: "📞",
    title: "비상연락처",
    content: "인솔자 차순: 010-5663-5153\n가이드 권희수: 010-2637-3411\n주일 한국대사관: +81-3-3452-7611\n일본 긴급: 110(경찰) / 119(소방·구급)",
  },
];

export default function InfoPage() {
  return (
    <div className="space-y-4 px-4 py-6">
      <h1 className="text-2xl font-bold">여행 정보</h1>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-neutral-100 space-y-3">
        <h2 className="text-lg font-bold">📞 연락처</h2>
        <div className="flex flex-col gap-3">
          <PhoneButton phone="010-5663-5153" label="인솔자 차순 010-5663-5153" />
          <PhoneButton phone="010-2637-3411" label="가이드 권희수 010-2637-3411" />
          <ExternalLinkButton href="http://pf.kakao.com/_gIxlNb/chat" label="카카오채널 아트프렌즈" />
        </div>
      </div>

      <div className="space-y-3">
        {sections.map((s) => (
          <div key={s.title} className="bg-white rounded-2xl p-4 shadow-sm border border-neutral-100 space-y-2">
            <h3 className="font-semibold text-base flex items-center gap-2">
              <span>{s.emoji}</span>
              {s.title}
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line">{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
