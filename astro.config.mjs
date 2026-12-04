// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Os 6 jogos são GitHub Pages de outros repositórios, mas respondem no mesmo domínio
// (tcherex.com/<repo>/). Entram no sitemap à mão para o Google achar o "Jogar" direto.
const jogos = ['sepe-souls', 'lendas-do-pampa', 'sete-povos', 'erva-e-sakura', 'eras', 'bronze-e-poeira'];

// Site da org: publicado em https://tcherex.com (GitHub Pages da org com domínio próprio).
// Cuidado: nenhuma rota de topo pode ter o mesmo nome de um repositório de jogo,
// porque tcherex.com/<repo>/ é o GitHub Pages de cada jogo.
export default defineConfig({
  site: 'https://tcherex.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      customPages: jogos.map((repo) => `https://tcherex.com/${repo}/`),
      filter: (pagina) => !pagina.includes('/404'),
    }),
  ],
});
