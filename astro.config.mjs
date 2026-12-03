// @ts-check
import { defineConfig } from 'astro/config';

// Site da org: publicado em https://tcherex.github.io (raiz, sem base).
// Cuidado: nenhuma rota de topo pode ter o mesmo nome de um repositório de jogo,
// porque tcherex.github.io/<repo>/ é o GitHub Pages de cada jogo.
export default defineConfig({
  site: 'https://tcherex.github.io',
  trailingSlash: 'ignore',
});
