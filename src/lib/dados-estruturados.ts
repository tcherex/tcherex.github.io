// Dados estruturados (schema.org em JSON-LD) para o Google e o Bing entenderem o site.
// Teste em https://search.google.com/test/rich-results depois de publicar.

export const SITE = 'https://tcherex.com';

export const estudio = {
  '@type': 'Organization',
  '@id': `${SITE}/#estudio`,
  name: 'Tchê-Rex Games',
  alternateName: ['Tchê-Rex', 'Tche-Rex Games', 'tcherex'],
  url: `${SITE}/`,
  logo: `${SITE}/marca/avatar-512.png`,
  description: 'Estúdio indie do Rio Grande do Sul que faz jogos 2D sobre o folclore gaúcho e as ruínas das Missões.',
  founder: { '@type': 'Person', name: 'Alysson Borges', sameAs: 'https://github.com/dunkelhai' },
  sameAs: ['https://github.com/tcherex'],
};

// Versão curta para citar o estúdio dentro de outra ficha.
const estudioRef = { '@type': 'Organization', '@id': `${SITE}/#estudio`, name: 'Tchê-Rex Games', url: `${SITE}/` };

export function fichaInicio() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      estudio,
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#site`,
        url: `${SITE}/`,
        name: 'Tchê-Rex Games',
        inLanguage: 'pt-BR',
        publisher: { '@id': `${SITE}/#estudio` },
      },
    ],
  };
}

interface Jogo {
  id: string;
  titulo: string;
  repo: string;
  genero: string;
  resumo: string;
  tags: string[];
}

export function fichaJogo(j: Jogo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: j.titulo,
    url: `${SITE}/jogos/${j.id}/`,
    description: j.resumo,
    image: `${SITE}/jogos/${j.repo}.png`,
    genre: j.genero,
    keywords: j.tags.join(', '),
    inLanguage: 'pt-BR',
    gamePlatform: 'Navegador web',
    applicationCategory: 'Game',
    operatingSystem: 'Qualquer navegador moderno',
    isAccessibleForFree: true,
    author: estudioRef,
    publisher: estudioRef,
    potentialAction: { '@type': 'PlayAction', target: `${SITE}/${j.repo}/` },
  };
}

interface Post {
  id: string;
  titulo: string;
  resumo: string;
  data: Date;
}

export function fichaPost(p: Post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.titulo,
    description: p.resumo,
    url: `${SITE}/devlog/${p.id}/`,
    datePublished: p.data.toISOString(),
    inLanguage: 'pt-BR',
    image: `${SITE}/marca/og-1200x630.png`,
    author: estudioRef,
    publisher: { ...estudioRef, logo: `${SITE}/marca/avatar-512.png` },
  };
}

// JSON seguro para ir dentro de <script>: escapa "<" para não fechar a tag por acidente.
export function emJson(dados: unknown) {
  return JSON.stringify(dados).replace(/</g, '\\u003c');
}
