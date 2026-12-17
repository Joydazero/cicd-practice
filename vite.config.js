import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base는 GitHub 저장소 이름과 똑같이 맞춰야 합니다.
export default defineConfig({
  base: '/cicd-practice/',
  plugins: [react()],
})
