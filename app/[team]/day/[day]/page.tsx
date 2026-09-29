import { notFound } from "next/navigation";
import { DayHeader } from "@/components/day/DayHeader";
import { TransportBadge } from "@/components/day/TransportBadge";
import { TimelineItem } from "@/components/day/TimelineItem";
import { MealInfo } from "@/components/day/MealInfo";
import { HotelCard } from "@/components/day/HotelCard";
import { TRIP_DAYS, getTripDay, isTeamId } from "@/lib/teams";

const HOTEL_TOMAMU = "호시노 리조트 토마무 더 타워";
const HOTEL_TOMAMU_MAPS = "https://www.google.com/maps/search/?api=1&query=Hoshino+Resort+Tomamu+The+Tower";
const HOTEL_GRANBELL = "삿포로 호텔 바이 그랑벨";
const HOTEL_GRANBELL_MAPS = "https://www.google.com/maps/search/?api=1&query=Sapporo+Hotel+by+Granbell";

const dayData: Record<number, {
  dayNumber: number;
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
    region: "신치토세 / 토마무",
    transport: "KE  인천 10:05 → 신치토세 12:50",
    summary: "신치토세 도착 → 팜 토마타 → 호시노 리조트 토마무 체크인 → 물의 교회 (저녁)",
    weather: "🍂 평년 기준 최고 14°C / 최저 3°C (후라노·토마무) · 쌀쌀함, 두꺼운 겉옷 필수 · 출발 전 예보를 확인하세요",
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
        description: "🍂 후라노의 대표 농원 팜 토미타를 방문합니다. 라벤더와 여름 꽃 시즌은 끝났지만, 수확을 마친 꽃밭 너머로 단풍이 물든 도카치다케 연봉의 가을 풍경을 감상할 수 있습니다. 라벤더 소프트아이스크림과 라벤더 향 기념품도 즐겨보세요.",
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
      {
        time: "20:30 ~ 21:30",
        name: "물의 교회 (저녁 개방)",
        description: "⛪ 안도 다다오가 설계한 물의 교회(水の教会)는 연못 위에 십자가가 서 있고, 유리 벽 너머로 자연이 펼쳐지는 명건축입니다.\n\n조명이 비치는 밤의 물의 교회는 낮과는 전혀 다른 신비로운 분위기를 자아냅니다. 밤에는 기온이 영하 가까이 내려가니 따뜻하게 입고 오세요.\n· 저녁 개방: 20:30 ~ 21:30 (입장 마감 21:25)\n\n※ 영업 기간·시간은 사전 예고 없이 변경될 수 있으니 현지에서 다시 확인해 주세요.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/water-church-night-1.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Church+on+the+Water+Tomamu+Hokkaido",
      },
    ],
  },
  2: {
    dayNumber: 2,
    region: "토마무 / 비에이",
    transport: "🚌 전용버스 이동",
    summary: "물의 교회 (아침) → 흰수염 폭포 → 청의 호수 → 비에이 점심 → 토마무 귀환 · 온천·수영장 자유 이용 → 물의 교회 (저녁)",
    weather: "🍂 평년 기준 최고 13°C / 최저 1°C (비에이·토마무) · 아침 서리·첫눈 가능 · 출발 전 예보를 확인하세요",
    breakfast: "호텔식",
    lunch: "비에이 코에루",
    dinner: "호텔식",
    accommodation: HOTEL_TOMAMU,
    hotelMapsUrl: HOTEL_TOMAMU_MAPS,
    spots: [
      {
        time: "6:30 ~ 7:30",
        name: "물의 교회 (아침 개방)",
        description: "⛪ 안도 다다오가 설계한 물의 교회(水の教会)는 연못 위에 십자가가 서 있고, 유리 벽 너머로 자연이 펼쳐지는 명건축입니다.\n\n아침 햇살 속 단풍이 물든 숲과 잔잔한 수면이 어우러진 고요한 풍경을 감상합니다.\n· 아침 개방: 6:30 ~ 7:30 (입장 마감 7:15)\n\n※ 영업 기간·시간은 사전 예고 없이 변경될 수 있으니 현지에서 다시 확인해 주세요.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/water-church-morning-1.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Church+on+the+Water+Tomamu+Hokkaido",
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
        description: "💦 흰수염 폭포(白ひげの滝)\n\n에메랄드빛 비에이강 위로 쏟아지는 아름다운 폭포입니다. 10월 중순에는 계곡을 둘러싼 단풍과 푸른 강물이 어우러진 가을 경관을 볼 수 있습니다.",
        address: "Shirogane, Biei, Kamikawa District, Hokkaido",
        imagePath: "/images/spot-2-3.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shirahige+Falls+Biei+Hokkaido",
      },
      {
        time: "11:40",
        name: "청의 호수",
        description: "💎 청의 호수(青い池)\n\n세계 각지에서 여행자들이 찾아오는 비에이의 상징, 청의 호수입니다. 코발트블루 빛깔의 신비로운 호수와 노랗게 물든 낙엽송·자작나무가 어우러진 가을의 몽환적인 풍경을 감상합니다. 바람이 없는 날에는 수면에 비친 단풍이 특히 아름답습니다.",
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
        time: "14:00",
        name: "토마무로 이동",
        description: "점심 식사 후 전용버스로 호시노 리조트 토마무로 돌아갑니다. (약 1시간 30분 소요)",
        imagePath: "/images/spot-1-5.jpg",
      },
      {
        time: "15:30",
        name: "호시노 리조트 토마무 더 타워 귀환 · 리조트 자유 시간",
        description: "🏔️ 리조트로 복귀 후 저녁 식사 전까지 자유롭게 리조트 시설을 즐깁니다. 아래 시설은 투숙객이라면 무료로 이용할 수 있습니다.\n\n· ♨️ 기린노유 (노천 온천)\n· 🏊 미나미나 비치 (실내 파도 풀장)\n· 🐄 팜 에어리어 (목장 산책)\n\n일몰 시간: 약 16:50",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/spot-1-6.jpg",
        mapsUrl: HOTEL_TOMAMU_MAPS,
      },
      {
        time: "15:00 ~ 23:00",
        name: "기린노유 (木林の湯) 노천 온천",
        description: "♨️ 기린노유 (木林の湯)\n\n토마무의 숲에 둘러싸인 노천탕으로, 자작나무와 단풍이 물든 숲을 바라보며 온천을 즐길 수 있습니다. 쌀쌀한 10월의 공기 속에서 즐기는 노천탕은 이번 여행의 또 다른 하이라이트입니다.\n\n· 이용 시간: 15:00 ~ 23:00\n· 요금: 투숙객 무료 (일반 대인 800엔)\n· 미나미나 비치 바로 옆에 있어 수영 후 이어서 이용하기 좋습니다.\n· 수건은 객실에서 가져가시면 편리합니다.\n\n※ 운영 시간·기간은 시기에 따라 변경될 수 있으니 현지에서 다시 확인해 주세요.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/kirinnoyu.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kirin+no+Yu+Hoshino+Resorts+Tomamu",
      },
      {
        time: "자유 이용",
        name: "미나미나 비치 (ミナミナビーチ) 실내 수영장",
        description: "🏊 미나미나 비치 (ミナミナビーチ)\n\n일본 최대급 규모의 실내 파도 풀장입니다. 1년 내내 따뜻한 실내에서 파도 풀과 자쿠지를 즐길 수 있어, 바깥이 쌀쌀한 가을에도 여름 리조트 기분을 낼 수 있습니다.\n\n· 요금: 투숙객 무료 (일반 대인 2,600엔)\n· 2026년 운영 기간: 4월 24일 ~ 11월 1일\n· 🩱 수영복을 꼭 챙겨 오세요.\n\n※ 운영 시간·기간은 시기에 따라 변경될 수 있으니 현지에서 다시 확인해 주세요.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/minamina-beach.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mina-Mina+Beach+Hoshino+Resorts+Tomamu",
      },
      {
        time: "자유 이용",
        name: "팜 에어리어 (ファームエリア) 목장 산책",
        description: "🐄 팜 에어리어 (ファームエリア)\n\n약 100헥타르의 드넓은 목초지에서 '팜 호시노'의 젖소들이 풀을 뜯는 리조트 속 목장입니다. 10월에는 노랗게 물든 자작나무와 목초지가 어우러진 고요한 가을 풍경을 만날 수 있습니다.\n\n· 목초지를 바라보며 누울 수 있는 길이 30m의 대형 '목초 침대'가 있습니다.\n· 팜 호시노 우유로 만든 유제품과 디저트도 맛볼 수 있습니다.\n· 일몰(약 16:50) 전 밝을 때 방문하는 것을 추천합니다.\n\n※ 운영 시간·기간은 시기에 따라 변경될 수 있으니 현지에서 다시 확인해 주세요.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/farm-area.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Farm+Area+Hoshino+Resorts+Tomamu",
      },
      {
        time: "19:00",
        name: "저녁식사 (호텔)",
        description: "호텔 내 레스토랑에서 저녁 식사를 즐깁니다.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/nininupuri.jpg",
        mapsUrl: HOTEL_TOMAMU_MAPS,
      },
      {
        time: "20:30 ~ 21:30",
        name: "물의 교회 (저녁 개방)",
        description: "⛪ 안도 다다오가 설계한 물의 교회(水の教会)는 연못 위에 십자가가 서 있고, 유리 벽 너머로 자연이 펼쳐지는 명건축입니다.\n\n조명이 비치는 밤의 물의 교회는 낮과는 전혀 다른 신비로운 분위기를 자아냅니다. 밤에는 기온이 영하 가까이 내려가니 따뜻하게 입고 오세요.\n· 저녁 개방: 20:30 ~ 21:30 (입장 마감 21:25)\n\n※ 영업 기간·시간은 사전 예고 없이 변경될 수 있으니 현지에서 다시 확인해 주세요.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/water-church-night-2.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Church+on+the+Water+Tomamu+Hokkaido",
      },
    ],
  },
  3: {
    dayNumber: 3,
    region: "토마무 / 삿포로",
    transport: "🚌 전용버스 이동",
    summary: "물의 교회 (아침) → 체크아웃 → 에니와시 이치에 (해산물 가마메시) → 두대불전 → 삿포로 예술의 숲 미술관 → 삿포로 호텔 바이 그랑벨 체크인 → 규사브 규스키 젠 (저녁)",
    weather: "🍂 평년 기준 최고 15°C / 최저 6°C (삿포로) · 가을비 대비 우산 권장 · 출발 전 예보를 확인하세요",
    breakfast: "호텔식",
    lunch: "에니와시 이치에 (해산물 가마메시 솥밥)",
    dinner: "규사브 규스키 젠까지",
    accommodation: HOTEL_GRANBELL,
    hotelMapsUrl: HOTEL_GRANBELL_MAPS,
    spots: [
      {
        time: "6:30 ~ 7:30",
        name: "물의 교회 (아침 개방)",
        description: "⛪ 안도 다다오가 설계한 물의 교회(水の教会)는 연못 위에 십자가가 서 있고, 유리 벽 너머로 자연이 펼쳐지는 명건축입니다.\n\n아침 햇살 속 단풍이 물든 숲과 잔잔한 수면이 어우러진 고요한 풍경을 감상합니다.\n· 아침 개방: 6:30 ~ 7:30 (입장 마감 7:15)\n\n※ 영업 기간·시간은 사전 예고 없이 변경될 수 있으니 현지에서 다시 확인해 주세요.",
        address: "Tomamu, Shimukappu, Yufutsu District, Hokkaido",
        imagePath: "/images/water-church-morning-2.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Church+on+the+Water+Tomamu+Hokkaido",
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
        description: "홋카이도의 역사 유적지 두대불전(頭大仏殿)을 방문합니다. 삿포로 마코마나이 타키노 영원에 위치한 대불로, 라벤더 언덕 너머로 불상의 머리 부분만 보이는 독특한 광경이 인상적입니다. 가을에는 라벤더 언덕이 차분한 녹갈색으로 바뀌어 안도 다다오 건축의 절제된 분위기가 더욱 돋보입니다.",
        address: "Makomanai, Minami Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-3-7.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Makomanai+Takino+Cemetery+Head+of+Buddha+Sapporo",
      },
      {
        time: "14:40",
        name: "삿포로 예술의 숲 미술관",
        description: "🎨 삿포로 예술의 숲 미술관 (札幌芸術の森美術館)\n\n약 40헥타르의 숲속에 미술관·공방·야외 조각 공원이 모여 있는 복합 예술 공간 '삿포로 예술의 숲' 안의 미술관입니다. 홋카이도 작가를 중심으로 한 근현대 미술 기획전을 선보입니다.\n\n🍁 야외 미술관에는 국내외 작가들의 조각 작품이 숲속에 자리하고 있어, 10월 중순에는 단풍과 어우러진 작품을 감상하며 산책할 수 있습니다.",
        address: "2-75 Geijutsu-no-mori, Minami Ward, Sapporo, Hokkaido",
        imagePath: "/images/sapporo-art-park.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sapporo+Art+Park+Art+Museum",
      },
      {
        time: "16:40",
        name: "삿포로 호텔 바이 그랑벨 체크인",
        description: "🏨 삿포로 시내 호텔 바이 그랑벨에 체크인합니다. 짐을 풀고 저녁 식사 장소로 이동합니다.",
        address: "Minami 2 Nishi 6, Chuo Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-4-2.jpg",
        mapsUrl: HOTEL_GRANBELL_MAPS,
      },
      {
        time: "17:30",
        name: "규사브 규스키 젠까지 (저녁) · 버스 운행 종료",
        description: "🥩 규사브 규스키 젠까지에서 저녁 식사를 즐깁니다.\n\n⚠️ 전용버스는 스스키노역 주변까지 운행 후 종료됩니다.",
        address: "Susukino, Chuo Ward, Sapporo, Hokkaido",
        imagePath: "/images/spot-4-4.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gyusabu+Gyusuki+Zenkaido+Sapporo",
      },
      {
        time: "저녁 이후",
        name: "🌙 삿포로 자유 시간",
        description: "저녁 식사 후 각자 자유롭게 삿포로 시내를 즐겨보세요!\n\n🍺 스스키노 (すすきの)\n삿포로 최대의 번화가로 음식점, 바, 클럽이 밀집해 있습니다. 홋카이도산 해산물 이자카야, 삿포로 맥주 등 밤 문화를 즐기기 좋습니다.\n\n🗼 오도리 공원 · 삿포로 TV 타워\n오도리 공원은 삿포로 도심을 동서로 가로지르는 1.5km 길이의 공원입니다. 선선한 가을 저녁에는 시민들의 산책 명소이며, 끝자락에 위치한 삿포로 TV 타워(높이 147m)에서는 삿포로 야경을 한눈에 감상할 수 있습니다. (전망대 입장료 별도)\n\n🍜 라멘 요코초\n스스키노 인근에 위치한 라멘 전문 골목으로, 홋카이도 미소·버터콘·쇼유 라멘 등 다양한 삿포로 라멘을 맛볼 수 있습니다.\n\n🍦 파르페 문화\n삿포로는 밤에 파르페를 즐기는 '파르페 문화'로 유명합니다. 스스키노 주변에 전문점이 많으니 야식으로 추천합니다.\n\n※ 호텔(삿포로 호텔 바이 그랑벨)까지는 도보 또는 지하철로 쉽게 이동 가능합니다.",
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
    region: "삿포로 / 귀국",
    transport: "KE  신치토세 14:05 → 인천 17:05",
    summary: "호텔 조식 → 삿포로역 → 신치토세 공항 이동 → 귀국",
    weather: "🍂 평년 기준 최고 15°C / 최저 6°C (삿포로) · 가을비 대비 우산 권장 · 출발 전 예보를 확인하세요",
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
  return Array.from({ length: TRIP_DAYS }, (_, i) => ({ day: String(i + 1) }));
}

export default async function DayPage({ params }: PageProps<"/[team]/day/[day]">) {
  const { team, day: dayParam } = await params;
  const dayNum = parseInt(dayParam, 10);
  const data = dayData[dayNum];

  if (!data || !isTeamId(team)) notFound();
  const tripDay = getTripDay(team, dayNum);

  return (
    <div className="space-y-6 px-4 py-6">
      <DayHeader
        dayNumber={data.dayNumber}
        date={`${tripDay.month}월 ${tripDay.day}일`}
        weekday={tripDay.weekdayKo}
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
