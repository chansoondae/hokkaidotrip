import { notFound } from "next/navigation";
import { DayHeader } from "@/components/day/DayHeader";
import { TransportBadge } from "@/components/day/TransportBadge";
import { TimelineItem } from "@/components/day/TimelineItem";
import { MealInfo } from "@/components/day/MealInfo";
import { HotelCard } from "@/components/day/HotelCard";

const HOTEL_TOMAMU = "호시노 리조트 토마무 더 타워";
const HOTEL_TOMAMU_MAPS = "https://www.google.com/maps/search/?api=1&query=Hoshino+Resort+Tomamu+The+Tower";
const HOTEL_GRANBELL = "삿포로 호텔 바이 그랑벨";
const HOTEL_GRANBELL_MAPS = "https://www.google.com/maps/search/?api=1&query=Sapporo+Hotel+by+Granbell";

const dayData: Record<number, {
  dayNumber: number;
  date: string;
  weekday: string;
  region: string;
  transport: string;
  summary: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  accommodation: string;
  hotelMapsUrl: string;
  weather?: string;
  spots: {
    time: string;
    name: string;
    description: string;
    address?: string;
    imagePath?: string;
    mapsUrl?: string;
  }[];
}> = {
  1: {
    dayNumber: 1,
    date: "7월 16일",
    weekday: "목요일",
    region: "신치토세 / 토마무",
    transport: "KE  인천 10:05 → 신치토세 12:50",
    summary: "신치토세 도착 → 팜 토마타 → 호시노 리조트 토마무 체크인",
    weather: "⛅ 최고 28°C / 최저 18°C · 아침 소나기 후 맑음 · 강수확률 55% · 자외선 매우 강함",
    breakfast: "불포함",
    lunch: "공항 런치",
    dinner: "호텔식",
    accommodation: HOTEL_TOMAMU,
    hotelMapsUrl: HOTEL_TOMAMU_MAPS,
    spots: [
      {
        time: "~12:50",
        name: "신치토세 공항 도착 (대한항공 KE)",
        description: "✈️ 대한항공 KE  인천 10:05 → 신치토세 12:50\n\n입국 수속 후 바로 이동합니다.",
        address: "Bibi, Chitose, Hokkaido",
        imagePath: "/images/spot-1-1.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=New+Chitose+Airport+Hokkaido",
      },
      {
        time: "13:00",
        name: "점심 (기내/개별)",
        description: "🍱 시간 관계상 공항 도착 후 바로 이동합니다.\n· 대한항공: 기내식 제공\n· 티웨이 등 LCC: 기내에서 개별 해결 후 이동",
        address: "Bibi, Chitose, Hokkaido",
        imagePath: "/images/spot-1-2.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=New+Chitose+Airport+Hokkaido",
      },
      {
        time: "13:45",
        name: "공항 출발",
        description: "전용버스로 팜 토마타로 이동합니다.",
        imagePath: "/images/spot-1-3.jpg",
      },
      {
        time: "16:30",
        name: "팜 토마타",
        description: "🌸 홋카이도의 아름다운 꽃밭 팜 토마타를 방문합니다. 여름철 라벤더와 다양한 꽃들이 만발한 아름다운 경관을 감상합니다.",
        address: "Nakafurano, Sorachi District, Hokkaido",
        imagePath: "/images/spot-1-4.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Farm+Tomita+Nakafurano+Hokkaido",
      },
      {
        time: "17:00",
        name: "토마무로 이동",
        description: "호시노 리조트 토마무로 이동합니다.",
        imagePath: "/images/spot-1-5.jpg",
      },
      {
        time: "18:30",
        name: "호시노 리조트 토마무 더 타워 체크인 & 저녁식사",
        description: "🏨 홋카이도의 대자연 속 리조트 호시노 리조트 토마무 더 타워에 체크인합니다.\n\n체크인 후 호텔 내에서 저녁 식사를 즐깁니다.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/spot-1-6.jpg",
        mapsUrl: HOTEL_TOMAMU_MAPS,
      },
    ],
  },
  2: {
    dayNumber: 2,
    date: "7월 17일",
    weekday: "금요일",
    region: "토마무 / 비에이",
    transport: "🚌 전용버스 이동",
    summary: "운해 테라스 → 흰수염 폭포 → 청의 호수 → 비에이 점심 → 크리스마스 나무 → 사계채의 언덕 → 토마무",
    weather: "☀️ 최고 32°C / 최저 19°C · 매우 덥고 습함, 맑음 · 강수확률 3% · 자외선 매우 강함",
    breakfast: "호텔식",
    lunch: "비에이 코에루",
    dinner: "호텔식",
    accommodation: HOTEL_TOMAMU,
    hotelMapsUrl: HOTEL_TOMAMU_MAPS,
    spots: [
      {
        time: "4:30 ~ 8:00",
        name: "운해 테라스 개방 시간",
        description: "☁️ 운해 테라스 개방시간: 4:30 ~ 8:00\n일출 시간: 4:04\n\n구름 위에 떠오르는 장관의 운해를 감상합니다. 토마무 리조트의 하이라이트로, 날씨 조건이 맞으면 웅장한 운해를 볼 수 있습니다.\n\n⛪ 물의 교회 (水の教会) 일반 개방\n안도 다다오가 설계한 유리 벽 너머로 연못과 십자가가 보이는 명건축입니다.\n· 아침: 6:30 ~ 7:30 (입장 마감 7:15)\n· 저녁: 20:30 ~ 21:30 (입장 마감 21:25)\n※ 영업 기간·시간은 사전 예고 없이 변경될 수 있습니다.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/spot-2-1.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Unkai+Terrace+Tomamu+Hokkaido",
      },
      {
        time: "6:00 ~ 8:30",
        name: "호텔 조식",
        description: "호텔 내 레스토랑에서 조식을 즐깁니다.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        mapsUrl: HOTEL_TOMAMU_MAPS,
      },
      {
        time: "8:30",
        name: "출발",
        description: "전용버스로 비에이 방면으로 출발합니다.",
      },
      {
        time: "10:30",
        name: "흰수염 폭포",
        description: "💦 흰수염 폭포(白ひげの滝)\n\n에메랄드빛 비에이강 위로 쏟아지는 아름다운 폭포입니다. 파란 빛깔의 강물과 어우러져 환상적인 경관을 자랑합니다.",
        address: "Shirogane, Biei, Kamikawa District, Hokkaido",
        imagePath: "/images/spot-2-3.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shirahige+Falls+Biei+Hokkaido",
      },
      {
        time: "11:40",
        name: "청의 호수",
        description: "💎 청의 호수(青い池)\n\n세계 각지에서 여행자들이 찾아오는 비에이의 상징, 청의 호수입니다. 코발트블루 빛깔의 신비로운 호수와 하얀 자작나무가 어우러진 몽환적인 풍경을 감상합니다.",
        address: "Shirogane, Biei, Kamikawa District, Hokkaido",
        imagePath: "/images/spot-2-4.JPG",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Blue+Pond+Biei+Hokkaido",
      },
      {
        time: "13:00",
        name: "비에이 코에루 (점심)",
        description: "🍽️ 비에이 코에루(biei koeru)에서 점심 식사를 즐깁니다.",
        address: "Biei, Kamikawa District, Hokkaido",
        imagePath: "/images/spot-2-6.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=biei+koeru+Hokkaido",
      },
      {
        time: "14:20",
        name: "크리스마스 나무",
        description: "🎄 크리스마스 나무(クリスマスツリーの木)\n\n비에이의 밭 한가운데 우뚝 서 있는 한 그루의 나무로, 크리스마스 트리를 닮아 붙여진 이름입니다. 광활한 홋카이도 대지와 어우러진 목가적인 풍경을 감상합니다.",
        address: "Biei, Kamikawa District, Hokkaido",
        imagePath: "/images/spot-2-7.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Christmas+Tree+Biei+Hokkaido",
      },
      {
        time: "15:20",
        name: "사계채의 언덕",
        description: "🌈 사계채의 언덕(四季彩の丘)\n\n형형색색의 꽃들이 물결치는 비에이의 대표 꽃밭입니다. 7월은 라벤더, 해바라기, 루피너스 등 다양한 꽃이 만발하는 최성수기로, 홋카이도의 여름을 만끽할 수 있습니다.",
        address: "Shikisai no Oka, Biei, Kamikawa District, Hokkaido",
        imagePath: "/images/spot-3-4.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shikisai+no+Oka+Biei+Hokkaido",
      },
      {
        time: "18:00",
        name: "호시노 리조트 토마무 더 타워 귀환",
        description: "리조트로 복귀합니다.\n\n일몰 시간: 19:20",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/spot-1-5.jpg",
        mapsUrl: HOTEL_TOMAMU_MAPS,
      },
      {
        time: "19:00",
        name: "저녁식사 (호텔)",
        description: "호텔 내 레스토랑에서 저녁 식사를 즐깁니다.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/spot-1-6.jpg",
        mapsUrl: HOTEL_TOMAMU_MAPS,
      },
    ],
  },
  3: {
    dayNumber: 3,
    date: "7월 18일",
    weekday: "토요일",
    region: "토마무 / 삿포로",
    transport: "🚌 전용버스 이동",
    summary: "운해 테라스 → 체크아웃 → 에니와시 이치에 (해산물 가마메시) → 두대불전 → 홋카이도 도립 근대 미술관 → 삿포로 호텔 바이 그랑벨 체크인 → 규사브 규스키 젠 (저녁)",
    weather: "🌧️ 최고 27°C / 최저 21°C · 흐리고 소나기 · 강수확률 96% · 우산 필수",
    breakfast: "호텔식",
    lunch: "에니와시 이치에 (해산물 가마메시 솥밥)",
    dinner: "규사브 규스키 젠까지",
    accommodation: HOTEL_GRANBELL,
    hotelMapsUrl: HOTEL_GRANBELL_MAPS,
    spots: [
      {
        time: "4:30 ~ 8:00",
        name: "운해 테라스 개방 시간",
        description: "☁️ 운해 테라스 개방시간: 4:30 ~ 8:00\n일출 시간: 4:05\n\n마지막으로 운해 테라스에서 환상적인 운해를 감상합니다.\n\n⛪ 물의 교회 (水の教会) 일반 개방\n안도 다다오가 설계한 유리 벽 너머로 연못과 십자가가 보이는 명건축입니다.\n· 아침: 6:30 ~ 7:30 (입장 마감 7:15)\n· 저녁: 20:30 ~ 21:30 (입장 마감 21:25)\n※ 영업 기간·시간은 사전 예고 없이 변경될 수 있습니다.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/spot-2-1.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Unkai+Terrace+Tomamu+Hokkaido",
      },
      {
        time: "6:00 ~ 9:30",
        name: "호텔 조식",
        description: "호텔 내 레스토랑에서 조식을 즐깁니다.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        mapsUrl: HOTEL_TOMAMU_MAPS,
      },
      {
        time: "10:00",
        name: "호시노 리조트 토마무 더 타워 체크아웃",
        description: "체크아웃 후 전용버스로 삿포로 방면으로 이동합니다.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/spot-1-6.jpg",
        mapsUrl: HOTEL_TOMAMU_MAPS,
      },
      {
        time: "11:30",
        name: "에니와시 이치에 (점심)",
        description: "🍱 해산물 가마메시 (솥밥) — 21명 예약\n\n에니와시의 인기 식당 이치에에서 홋카이도의 신선한 해산물로 만든 가마메시(솥밥) 점심 식사를 즐깁니다.",
        address: "Eniwa, Hokkaido",
        imagePath: "/images/spot-3-lunch.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ichie+Eniwa+Hokkaido",
      },
      {
        time: "13:15",
        name: "두대불전",
        description: "홋카이도의 역사 유적지 두대불전(頭大仏殿)을 방문합니다. 삿포로 마코마나이 타키노 영원에 위치한 대불로, 거대한 라벤더 밭 너머로 불상의 머리 부분만 보이는 독특한 광경이 인상적입니다.",
        address: "Makomanai, Minami Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-3-7.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Makomanai+Takino+Cemetery+Head+of+Buddha+Sapporo",
      },
      {
        time: "14:40",
        name: "홋카이도 도립 근대 미술관",
        description: "🎨 홋카이도 도립 근대 미술관\n\n홋카이도를 대표하는 미술관으로, 홋카이도 출신 작가들의 작품을 비롯해 국내외 근현대 미술 작품을 소장하고 있습니다.",
        address: "Kita 1 Nishi 17, Chuo Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-3-6.JPG",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hokkaido+Museum+of+Modern+Art+Sapporo",
      },
      {
        time: "16:00",
        name: "삿포로 호텔 바이 그랑벨 체크인",
        description: "🏨 삿포로 시내 호텔 바이 그랑벨에 체크인합니다. 짐을 풀고 저녁 식사 장소로 이동합니다.",
        address: "Minami 2 Nishi 6, Chuo Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-4-2.jpg",
        mapsUrl: HOTEL_GRANBELL_MAPS,
      },
      {
        time: "17:00",
        name: "규사브 규스키 젠까지 (저녁) · 버스 운행 종료",
        description: "🥩 규사브 규스키 젠까지에서 저녁 식사를 즐깁니다.\n\n⚠️ 전용버스는 스스키노역 주변까지 운행 후 종료됩니다.",
        address: "Susukino, Chuo Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-4-4.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gyusabu+Gyusuki+Zenkaido+Sapporo",
      },
      {
        time: "저녁 이후",
        name: "🌙 삿포로 자유 시간",
        description: "저녁 식사 후 각자 자유롭게 삿포로 시내를 즐겨보세요!\n\n🍺 스스키노 (すすきの)\n삿포로 최대의 번화가로 음식점, 바, 클럽이 밀집해 있습니다. 홋카이도산 해산물 이자카야, 삿포로 맥주 등 밤 문화를 즐기기 좋습니다.\n\n🗼 오도리 공원 · 삿포로 TV 타워\n오도리 공원은 삿포로 도심을 동서로 가로지르는 1.5km 길이의 공원입니다. 여름 저녁에는 시민들의 산책 명소이며, 끝자락에 위치한 삿포로 TV 타워(높이 147m)에서는 삿포로 야경을 한눈에 감상할 수 있습니다. (전망대 입장료 별도)\n\n🍜 라멘 요코초\n스스키노 인근에 위치한 라멘 전문 골목으로, 홋카이도 미소·버터콘·쇼유 라멘 등 다양한 삿포로 라멘을 맛볼 수 있습니다.\n\n🍦 파르페 문화\n삿포로는 밤에 파르페를 즐기는 '파르페 문화'로 유명합니다. 스스키노 주변에 전문점이 많으니 야식으로 추천합니다.\n\n※ 호텔(삿포로 호텔 바이 그랑벨)까지는 도보 또는 지하철로 쉽게 이동 가능합니다.",
        imagePath: "/images/spot-4-5.jpg",
        address: "Susukino / Odori, Chuo Ward, Sapporo, Hokkaido",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Susukino+Sapporo",
      },
      {
        time: "",
        name: "오도리 공원 · TV 타워",
        description: "🗼 삿포로 TV 타워와 오도리 공원의 야경",
        imagePath: "/images/spot-4-6.jpg",
        address: "Odori Nishi, Chuo Ward, Sapporo, Hokkaido",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sapporo+TV+Tower+Odori",
      },
    ],
  },
  4: {
    dayNumber: 4,
    date: "7월 19일",
    weekday: "일요일",
    region: "삿포로 / 귀국",
    transport: "KE  신치토세 14:05 → 인천 17:05",
    summary: "호텔 조식 → 삿포로역 → 신치토세 공항 이동 → 귀국",
    weather: "🌧️ 최고 25°C / 최저 21°C · 종일 비 · 강수확률 94% · 우산 필수",
    breakfast: "호텔식",
    lunch: "공항 개별",
    dinner: "기내식",
    accommodation: "귀국",
    hotelMapsUrl: "",
    spots: [
      {
        time: "조식 후 ~ 11:00",
        name: "삿포로역 자유 쇼핑",
        description: "🛍️ 삿포로역은 홋카이도 최대의 쇼핑 허브입니다. 귀국 전 마지막 쇼핑을 즐겨보세요!\n\n💼 짐은 호텔 로비에 맡기고 11:00까지 호텔로 돌아오시면 됩니다.\n\n🏬 JR 타워 스텔라 플레이스 (JRタワー ステラプレイス)\n삿포로역 직결 대형 쇼핑몰. 패션·잡화·음식점이 집결해 있으며 6층 레스토랑가에서 조식 대용 식사도 가능합니다. 최상층 전망 공간(무료)에서 삿포로 시내를 한눈에!\n\n🏬 다이마루 삿포로점 (大丸札幌店)\n역 직결 백화점. 지하 식품관에서 홋카이도 과자·치즈·버터 등 다양한 식품 기념품을 구입하기 좋습니다.\n\n🏬 아피아 (APIA) / 파세오 (PASEO)\n삿포로역 지하에 연결된 쇼핑몰. 의류·화장품·잡화 등 다양한 브랜드 숍이 있습니다.\n\n🍫 추천 홋카이도 기념품\n· 로이즈 생초콜릿 (ROYCE') — 냉장 보관 필요, 공항보다 역 구매가 편리\n· 시로이 코이비토 (白い恋人) — 홋카이도 대표 과자\n· 마루세이 버터샌드 (六花亭)\n· 홋카이도 치즈·버터 제품\n\n🛂 면세 (Tax Free) 안내\n일본은 여권 제시 시 소비세(10%) 면세 혜택을 받을 수 있습니다.\n· 면세 대상: 같은 매장에서 하루 5,000엔 이상 구매 시\n· 식품·음료·의약품 등 소모품은 5,000엔~500,000엔 미만\n· 의류·잡화·가전 등 일반물품은 5,000엔 이상\n· 다이마루·JR 타워 스텔라 플레이스 등 면세 카운터에서 여권 제시 후 처리\n· 면세품은 일본 내 개봉 불가 (세관 봉투 그대로 출국)\n⚠️ 여권을 반드시 지참하세요!",
        address: "Kita 6 Nishi 3, Kita Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-4-3.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sapporo+Station+JR+Tower",
      },
      {
        time: "11:00",
        name: "삿포로 호텔 바이 그랑벨 체크아웃",
        description: "호텔 로비에서 짐을 찾고 체크아웃합니다.",
        address: "Minami 2 Nishi 6, Chuo Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-4-2.jpg",
        mapsUrl: HOTEL_GRANBELL_MAPS,
      },
      {
        time: "11:00~",
        name: "삿포로역 → 신치토세 공항 이동 (기차)",
        description: "🚃 JR 홋카이도 쾌속 에어포트(快速エアポート)로 신치토세 공항으로 이동합니다.\n\n약 37분 소요.\n· 일반 운임(자유석): 1,230엔\n· 지정석(U시트) 추가요금: 1,000엔 → 총 2,230엔",
        address: "Kita 6 Nishi 3, Kita Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-4-7.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sapporo+Station+Hokkaido",
      },
      {
        time: "14:05",
        name: "신치토세 공항 출발 (대한항공 KE)",
        description: "✈️ 대한항공 KE  신치토세 14:05 → 인천 17:05\n\n3박 4일의 홋카이도 여행을 마칩니다.",
        address: "Bibi, Chitose, Hokkaido",
        imagePath: "/images/spot-1-1.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=New+Chitose+Airport+Hokkaido",
      },
    ],
  },
};

export function generateStaticParams() {
  return [{ day: "1" }, { day: "2" }, { day: "3" }, { day: "4" }];
}

export default async function DayPage({ params }: { params: Promise<{ day: string }> }) {
  const { day: dayParam } = await params;
  const dayNum = parseInt(dayParam, 10);
  const data = dayData[dayNum];

  if (!data) notFound();

  return (
    <div className="space-y-6 px-4 py-6">
      <DayHeader
        dayNumber={data.dayNumber}
        date={data.date}
        weekday={data.weekday}
        region={data.region}
        summary={data.summary}
        weather={data.weather}
      />
      <TransportBadge transport={data.transport} />

      <section className="space-y-0">
        {data.spots.map((spot, i) => (
          <TimelineItem
            key={i}
            time={spot.time}
            name={spot.name}
            description={spot.description}
            address={spot.address}
            imagePath={spot.imagePath}
            mapsUrl={spot.mapsUrl}
            isLast={i === data.spots.length - 1}
          />
        ))}
      </section>

      <MealInfo
        breakfast={data.breakfast}
        lunch={data.lunch}
        dinner={data.dinner}
      />

      {data.accommodation !== "귀국" && (
        <HotelCard
          name={data.accommodation}
          mapsUrl={data.hotelMapsUrl}
        />
      )}
    </div>
  );
}
