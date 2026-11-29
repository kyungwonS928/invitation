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
  { value: '[000]', label: '함께한 날' },
  { value: '[000]', label: '넘긴 마감' },
  { value: '[000]', label: '회의 횟수' },
  { value: '[000]', label: '마신 커피 (잔)' },
]

export const history: { date: string; title: string; description: string }[] = [
  { date: '[YYYY.MM]', title: '프로젝트 킥오프', description: '모든 것이 시작된 첫 회의' },
  { date: '[YYYY.MM]', title: '첫 번째 큰 고비', description: '[어떤 일이 있었는지 한 줄]' },
  { date: '[YYYY.MM]', title: '첫 출시 / 첫 성과', description: '[어떤 일이 있었는지 한 줄]' },
  { date: '[YYYY.MM]', title: '새 멤버 합류', description: '[어떤 일이 있었는지 한 줄]' },
  { date: '2026.12', title: '그리고 오늘, 시상식', description: '2년 가까운 여정에 박수를' },
]

export type Event = typeof event
export type Nominee = (typeof nominees)[number]
export type ScheduleItem = (typeof schedule)[number]
export type Stat = (typeof stats)[number]
export type HistoryItem = (typeof history)[number]
