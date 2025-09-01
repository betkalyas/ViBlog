import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor chunks
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'antd-vendor': ['antd', '@ant-design/icons'],
          'firebase-vendor': ['firebase/app', 'firebase/auth', 'firebase/firestore'],
          
          // Separate admin components (lazy loaded)
          'admin-components': [
            './src/components/admin/AdminDashboard',
            './src/components/admin/LandingAdmin',
            './src/components/admin/AboutAdmin',
            './src/components/admin/EducationAdmin',
            './src/components/admin/ExperienceAdmin',
            './src/components/admin/ProjectsAdmin',
            './src/components/admin/BlogAdmin',
            './src/components/admin/footer/FooterAdmin',
            './src/components/admin/users/UsersAdmin',
            './src/components/admin/newsletter/NewsletterAdmin'
          ],
          
          // Separate page components (lazy loaded)
          'page-components': [
            './src/pages/AboutPage',
            './src/pages/ProjectsPage',
            './src/pages/BlogPage',
            './src/pages/ContactPage',
            './src/pages/EducationPage',
            './src/pages/ExperiencePage',
            './src/pages/ProfilePage'
          ]
        }
      }
    },
    chunkSizeWarningLimit: 1000 // Increase limit since we're optimizing
  }
})
