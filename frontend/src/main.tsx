import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

// 화면에 쓰인 웹폰트가 다 받아지면 보여주기 (느린 망에서도 2.5초 넘게 기다리진 않음)
const reveal = () => document.documentElement.classList.remove('fonts-loading')
setTimeout(() => {
  void document.body.offsetHeight // 레이아웃을 한 번 돌려서 화면에 쓰인 폰트 다운로드를 시작시킴
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]).then(reveal, reveal)
})
