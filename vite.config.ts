import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
          notebook: ['./src/data/voTrietThanThanh.ts', './src/data/essayTopics.ts'],
          questionsA: ['./src/data/mcqChapter1.ts', './src/data/mcqChapter2A.ts'],
          questionsB: [
            './src/data/mcqChapter2B.ts',
            './src/data/mcqChapter3.ts',
            './src/data/trueFalseThayThuan.ts',
          ],
        },
      },
    },
  },
});
