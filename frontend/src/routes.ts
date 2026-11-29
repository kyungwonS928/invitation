// 내비게이션에 노출할 페이지 목록.
// RSVP·투표 페이지를 추가할 때: pages/ 에 컴포넌트를 만들고 여기에 한 줄 추가하면
// Nav 링크와 라우트가 함께 생깁니다.
import type { ComponentType } from 'react'
import HomePage from './pages/HomePage'
import ReviewPage from './pages/ReviewPage'

export interface AppRoute {
  path: string
  label: string
  title: string
  Component: ComponentType
}

export const ROUTES: AppRoute[] = [
  { path: '/', label: '초대장 · 일정', title: '송년 어워즈 초대장', Component: HomePage },
  { path: '/review', label: '1년 돌아보기', title: '1년 돌아보기', Component: ReviewPage },
]
