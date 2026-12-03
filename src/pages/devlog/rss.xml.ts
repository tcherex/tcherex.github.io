import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://tcherex.github.io');
  const posts = (await getCollection('devlog')).sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());

  const itens = posts
    .map((post) => {
      const link = new URL(`/devlog/${post.id}/`, base).href;
      return `    <item>
      <title>${esc(post.data.titulo)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${post.data.data.toUTCString()}</pubDate>
      <description>${esc(post.data.resumo)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Devlog da Tchê-Rex</title>
    <link>${new URL('/devlog/', base).href}</link>
    <description>Bastidores dos jogos da Tchê-Rex Games.</description>
    <language>pt-BR</language>
${itens}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
