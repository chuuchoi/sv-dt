import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),

  kit: {
    // adapter-auto 대신 static 사용
    adapter: adapter({
      // 기본 빌드 폴더 (보통 build)
      pages: 'build',
      assets: 'build',
      fallback: '404.html', // SPA 모드를 위해 설정 (GitHub Pages 필수)
      precompress: false,
      strict: true
    }),
    // GitHub Pages 경로 설정 (중요: 레포지토리 이름이 있으면 추가)
    // paths: {
    //   base: process.env.NODE_ENV === 'production' ? '/your-repo-name' : '',
    // }
  }
};

export default config;