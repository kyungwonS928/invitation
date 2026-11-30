// ─────────────────────────────────────────────────────────────
// 사이트 문구는 이 파일 하나만 고치면 됩니다.
// 목록 순서 = 화면 순서. 문자열 안의 \n 은 줄바꿈입니다.
// ─────────────────────────────────────────────────────────────

export const event = {
  team: 'Applied-AI-3',
  dateLabel: '12월 9일 (수)',
  timeLabel: '오후 4시',
  venue: 'SK U타워 701호',
  footerDate: '12.09 WED 16:00',
  contact: '[담당자 이름]',
  heroMessage: '2026년 한해, 정말 고생 많았습니다.\n올해의 주인공인 당신을 시상식에 초대합니다.',
}

// 올해의 수상 후보 (화면 순서대로)
// image: 캐릭터 이미지 경로. frontend/public/nominees/ 에 파일을 넣고 'nominees/파일명.png' 로 적으면 됩니다.
//        비워두면 기본 실루엣이 보입니다.
export const nominees: { name: string; image?: string }[] = [
  { name: '김보경', image: 'nominees/01.png' },
  { name: '박정우', image: 'nominees/02.png' },
  { name: '최유진', image: 'nominees/03.png' },
  { name: '송재승', image: 'nominees/04.png' },
  { name: '이소연', image: 'nominees/05.png' },
  { name: '송준호', image: 'nominees/06.png' },
  { name: '송효섭', image: 'nominees/07.png' },
  { name: '신경원', image: 'nominees/08.png' },
  { name: '심혜주', image: 'nominees/09.png' },
  { name: '이민아', image: 'nominees/10.png' },
]

export const schedule: { title: string; isMain?: boolean }[] = [
  { title: 'Opening' },
  { title: 'Review 2026' },
  { title: 'The Applied-AI-3 Awards', isMain: true },
  { title: 'Lucky Draw' },
  { title: 'Dinner' },
]

export const stats: { value: string; label: string }[] = [
  { value: '645', label: '함께한 날' },
  { value: '6', label: '함께한 프로젝트' },
  { value: '200+', label: '함께 마신 커피 수' },
]

// 연혁 (비워두면 화면에 표시되지 않음). description 은 선택 — 빼면 제목만 보입니다.
export const history: { date: string; title: string; description?: string }[] = [
  { date: '2025.03', title: '신입 온보딩', description: '모든 것이 시작된 달' },
  { date: '2025.05', title: '진짜 일을 맡게 되다', description: '그리고 첫 CS Wind 출장' },
  { date: '2025.06', title: 'PBAA 구매 · 세무 프로젝트 종료' },
  { date: '2025.06', title: '방탈출', description: '다함께' },
  { date: '2025.07', title: 'CS Wind PoC · MI 프로젝트 종료' },
  { date: '2025.07', title: '보드게임', description: '다함께' },
  { date: '2025.08', title: '콜마 프로젝트 종료' },
  { date: '2025.08', title: 'CS Wind 프로젝트 시작' },
  { date: '2025.09', title: 'BK Best Award 수상' },
  { date: '2025.10', title: '정우 결혼' },
  { date: '2025.11', title: '에버랜드', description: '다함께' },
  { date: '2026.01–03', title: '지옥 같던 시간…', description: '다들 살아남았습니다' },
  { date: '2026.04', title: '롯데월드', description: '다함께' },
  { date: '2026.04', title: 'CS Wind 1차 완료보고' },
  { date: '2026.05', title: '태순 결혼' },
  { date: '2026.06', title: '고기리 보양', description: '다함께' },
  { date: '2026.07', title: 'CS Wind 2차 시작' },
  { date: '2026.10', title: '유진 결혼' },
  { date: '2026.11', title: 'CS Wind 2차 종료' },
]

export type Event = typeof event
export type Nominee = (typeof nominees)[number]
export type ScheduleItem = (typeof schedule)[number]
export type Stat = (typeof stats)[number]
export type HistoryItem = (typeof history)[number]
