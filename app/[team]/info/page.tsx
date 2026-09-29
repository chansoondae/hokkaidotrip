import { PhoneButton } from "@/components/common/PhoneButton";
import { ExternalLinkButton } from "@/components/common/ExternalLinkButton";

const sections = [
  {
    emoji: "💴",
    title: "환전",
    content: "패키지 여행으로 숙박·식사·교통이 대부분 포함되어 있어 현금 쓸 일은 많지 않습니다. 개인 쇼핑이나 간식, 매너팁 정도만 준비하시면 되며, 1인 기준 1만~3만엔 정도면 충분합니다. 대부분의 상점·편의점에서 신용카드와 트래블카드(트래블월렛·트래블로그 등)를 쓸 수 있습니다.",
  },
  {
    emoji: "📱",
    title: "유심/로밍",
    content: "국내 통신사 데이터 로밍 또는 인천공항 유심 수령을 추천합니다. 일본 전역에서 데이터 사용이 가능한 상품을 선택하세요. 공항 수령 시 당일 출발 2시간 전까지 신청해야 합니다.",
  },
  {
    emoji: "🛡️",
    title: "여행자보험",
    content: "여행자보험은 투어 비용에 포함되어 있지 않습니다. 출발 전 개별적으로 가입해 주세요. (인천공항 또는 보험사 앱·온라인으로 간편하게 가입할 수 있습니다.)",
  },
  {
    emoji: "🔐",
    title: "귀중품 보관",
    content: "여권은 항상 안전하게 보관하세요. 호텔 룸 세이프(금고)나 프런트에 맡기는 것을 권장합니다. 분실 시 대사관 연락처: 주일 한국대사관 +81-3-3452-7611",
  },
  {
    emoji: "👕",
    title: "옷차림",
    content: "10월 중순 홋카이도는 한국의 11월 초~중순 날씨와 비슷합니다. 삿포로 낮 기온은 12~16°C, 아침저녁은 5°C 안팎이며, 해발이 높은 토마무·비에이는 영하 가까이 내려가고 첫눈이 내리기도 합니다. 경량 패딩이나 두꺼운 코트, 니트·기모 이너를 꼭 챙기시고, 목도리·장갑도 있으면 좋습니다. 이른 아침·밤의 물의 교회 관람 때는 특히 춥습니다. 야외 활동이 많으니 편한 신발은 필수이며, 가을비에 대비해 접이식 우산도 준비하세요. 2일차 오후에 리조트 수영장(미나미나 비치)을 이용하니 수영복도 꼭 챙기세요.",
  },
  {
    emoji: "⛪",
    title: "물의 교회 안내",
    content: "안도 다다오가 설계한 호시노 리조트 토마무의 물의 교회는 결혼식이 없는 시간대에 일반 개방합니다.\n· 아침: 6:30 ~ 7:30 (입장 마감 7:15)\n· 저녁: 20:30 ~ 21:30 (입장 마감 21:25)\n※ 운해 테라스는 2026년 영업이 10월 13일에 종료되어 이번 일정에서는 이용할 수 없습니다.\n※ 영업 기간·시간은 사전 예고 없이 변경될 수 있으니 현지에서 다시 확인해 주세요.",
  },
  {
    emoji: "🍽️",
    title: "식사",
    content: "1일차 조식·중식은 불포함으로 개별 부담입니다. 신치토세 공항 내 음식점을 이용하세요.\n4일차 중식도 공항 내 개별 부담입니다.\n알레르기나 식사 제한이 있으신 분은 사전에 인솔자에게 알려주세요.",
  },
  {
    emoji: "📞",
    title: "비상연락처",
    content: "인솔자 임길원: 010-4722-5319\n가이드 권희수: 010-2637-3411\n주일 한국대사관: +81-3-3452-7611\n일본 긴급: 110(경찰) / 119(소방·구급)",
  },
];

export default function InfoPage() {
  return (
    <div className="space-y-4 px-4 py-6">
      <h1 className="text-2xl font-bold">여행 정보</h1>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-neutral-100 space-y-3">
        <h2 className="text-lg font-bold">📞 연락처</h2>
        <div className="flex flex-col gap-3">
          <PhoneButton phone="010-4722-5319" label="인솔자 임길원 010-4722-5319" />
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
