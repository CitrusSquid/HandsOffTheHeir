import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

process.env.NODE_ENV = 'production';

function offlineStandaloneHtmlFix(): Plugin {
  return {
    name: 'offline-standalone-html-fix',
    enforce: 'post',
    transformIndexHtml(html) {
      let updated = html;

      // Inline SVG icon as a data URI and remove external relative icon links that don't exist next to a downloaded .html file
      const svgPath = path.resolve(__dirname, 'public/icon.svg');
      if (fs.existsSync(svgPath)) {
        const svgRaw = fs.readFileSync(svgPath, 'utf-8');
        const encoded = encodeURIComponent(svgRaw);
        updated = updated.replace(
          /<link\s+rel="icon"[^>]*href="\.\/icon\.svg"[^>]*\/?>/i,
          `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encoded}" />`
        );
      }
      updated = updated.replace(/<link\s+rel="apple-touch-icon"[^>]*\/?>\s*/i, '');
      return updated;
    },
    closeBundle() {
      const outDir = path.resolve(__dirname, 'dist-offline');
      const nestedCopy = path.resolve(outDir, 'hands-off-the-heir-offline.html');
      if (fs.existsSync(nestedCopy)) {
        fs.unlinkSync(nestedCopy);
      }
      const outPath = path.resolve(outDir, 'index.html');
      if (!fs.existsSync(outPath)) return;
      let html = fs.readFileSync(outPath, 'utf-8');

      // viteSingleFile escapes any internal </script> inside JS to \x3C/script>, so matching <script ...>...</script> is exact.
      const match = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);
      if (match && match[1].trim().length > 0 && match.index !== undefined) {
        const jsCode = match[1].trim();
        const withoutScript = html.slice(0, match.index) + html.slice(match.index + match[0].length);
        const bodyCloseIdx = withoutScript.lastIndexOf('</body>');
        if (bodyCloseIdx !== -1) {
          html =
            withoutScript.slice(0, bodyCloseIdx) +
            `  <script>${jsCode}</script>\n  ` +
            withoutScript.slice(bodyCloseIdx);
          fs.writeFileSync(outPath, html, 'utf-8');
        }
      }
    },
  };
}

const pkg = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, 'package.json'), 'utf-8')
) as { version: string };

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile(), offlineStandaloneHtmlFix()],
  define: {
    __OFFLINE_SINGLEFILE__: JSON.stringify(true),
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    outDir: 'dist-offline',
    emptyOutDir: true,
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: 'iife',
      },
    },
  },
});
