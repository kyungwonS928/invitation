import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages 프로젝트 사이트(https://<id>.github.io/<repo>/)에서는 BASE_PATH=/<repo>/ 로 빌드
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
