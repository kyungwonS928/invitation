import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages 프로젝트 사이트(https://<id>.github.io/<repo>/)에서는 BASE_PATH=/<repo>/ 로 빌드
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  // 배포마다 바뀌는 값: 이미지 주소 뒤에 붙여서 브라우저가 예전 사진을 계속 쓰지 않게
  define: { __BUILD_ID__: JSON.stringify(Date.now().toString(36)) },
})
