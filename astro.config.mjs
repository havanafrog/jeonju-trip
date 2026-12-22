import { defineConfig } from "astro/config";

// GitHub Pages가 main 브랜치의 docs 폴더를 그대로 서비스합니다.
export default defineConfig({
  site: "https://havanafrog.github.io",
  base: "/jeonju-trip",
  outDir: "./docs",
});
