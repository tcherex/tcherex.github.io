// @ts-check
import { defineConfig } from 'astro/config';

// Site da org: publicado em https://tcherex.com (GitHub Pages da org com domínio próprio).
// Cuidado: nenhuma rota de topo pode ter o mesmo nome de um repositório de jogo,
// porque tcherex.com/<repo>/ é o GitHub Pages de cada jogo.
export default defineConfig({
  site: 'https://tcherex.com',
  trailingSlash: 'ignore',
});
