// 일정은 모든 팀이 동일하고 출발일만 다르다.
export const TEAMS = {
  team3: { label: "3차팀", startDate: "2026-10-17" },
  team4: { label: "4차팀", startDate: "2026-10-22" },
} as const;

export type TeamId = keyof typeof TEAMS;

export const TEAM_IDS = Object.keys(TEAMS) as TeamId[];

export const TRIP_DAYS = 4;

export function isTeamId(value: string): value is TeamId {
  return value in TEAMS;
}

const WEEKDAY_KO = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
const WEEKDAY_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export type TripDay = {
  year: number;
  month: number;
  day: number;
  weekdayKo: string; // "토요일"
  weekdayShort: string; // "토"
  weekdayEn: string; // "Sat"
};

// dayNumber: 1 ~ TRIP_DAYS
export function getTripDay(team: TeamId, dayNumber: number): TripDay {
  const [y, m, d] = TEAMS[team].startDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + dayNumber - 1));
  const w = date.getUTCDay();
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    weekdayKo: WEEKDAY_KO[w],
    weekdayShort: WEEKDAY_KO[w][0],
    weekdayEn: WEEKDAY_EN[w],
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

// "10/17"
export const slashDate = (t: TripDay) => `${t.month}/${t.day}`;

// "10.17 (토) ~ 10.20 (화)"
export function tripRange(team: TeamId) {
  const s = getTripDay(team, 1);
  const e = getTripDay(team, TRIP_DAYS);
  return `${s.month}.${pad(s.day)} (${s.weekdayShort}) ~ ${e.month}.${pad(e.day)} (${e.weekdayShort})`;
}

// "2026. 10. 17 Sat → 10. 20 Tue"
export function tripRangeBanner(team: TeamId) {
  const s = getTripDay(team, 1);
  const e = getTripDay(team, TRIP_DAYS);
  return `${s.year}. ${pad(s.month)}. ${pad(s.day)} ${s.weekdayEn} → ${pad(e.month)}. ${pad(e.day)} ${e.weekdayEn}`;
}

// "2026.10.17 ~ 10.20"
export function tripRangeCompact(team: TeamId) {
  const s = getTripDay(team, 1);
  const e = getTripDay(team, TRIP_DAYS);
  return `${s.year}.${pad(s.month)}.${pad(s.day)} ~ ${pad(e.month)}.${pad(e.day)}`;
}
