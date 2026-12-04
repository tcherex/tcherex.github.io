# tcherex.github.io

Site da **Tchê-Rex Games**: https://tcherex.com

O domínio está na GoDaddy (registros A/AAAA do `@` apontando para o GitHub Pages e `www` como CNAME
para `tcherex.github.io`) e é configurado em Settings → Pages deste repositório.

Feito com [Astro](https://astro.build). Publicado no GitHub Pages por `.github/workflows/deploy.yml` a cada push no `main`.

## Rodando

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Onde mexer

| O quê | Onde |
|---|---|
| Jogo novo | crie `src/content/jogos/<repo>.md` e ponha a capa em `public/jogos/<repo>.png` (960×540) |
| Post do devlog | crie `src/content/devlog/AAAA-MM-DD-titulo.md` |
| Cores e fontes | `src/styles/global.css` |
| Cabeçalho e rodapé | `src/layouts/Base.astro` |
| Logos e favicons | `src/assets/marca/` (logos das páginas, otimizados no build), `public/marca/` (downloads da página Imprensa) e `public/favicon*`, `public/icon-*`; tudo gerado em `brand/oficial/` |

Os campos de cada jogo e post estão em `src/content.config.ts`. Se faltar um campo, o build avisa.

> Nenhuma página de topo pode ter o nome de um repositório de jogo: `tcherex.com/<repo>/` é o
> GitHub Pages do próprio jogo.

## Licença

Código do site sob [PolyForm Noncommercial 1.0.0](LICENSE.md). Textos, logos e imagens sob
[CC BY-NC-ND 4.0](LICENSE-ASSETS.txt). Nome e logo Tchê-Rex reservados. As fontes Fredoka e Nunito
são da SIL Open Font License.
