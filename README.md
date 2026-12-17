# NEOD20RPG

Site oficial do **NEOD20**, um sistema homebrew de RPG de mesa de fantasia medieval inspirado em Dungeons & Dragons.

## Estrutura

- `site/`: web app em Vue 3 + Vite + Vue Router.
- `site/src/views/`: páginas do sistema.
- `site/src/data/gameData.js`: conteúdo editável de classes, espécies, caminhos, talentos, defeitos, equipamentos e itens.
- `site/src/version.js`: versão exibida no rodapé.
- `.githooks/pre-commit`: incrementa a versão em +0.01 a cada commit.

## Desenvolvimento

```bash
cd site
npm install
npm run dev
```

## Build

```bash
cd site
npm run build
```

## Versionamento automático

Ative o hook uma única vez após clonar o repositório:

```bash
cd site
npm run hooks:install
```

A partir daí, cada commit incrementa a versão do rodapé em `0.01` (por exemplo, `V1.00` → `V1.01`). O hook também adiciona o arquivo de versão ao commit.

Para incrementar manualmente:

```bash
cd site
npm run version:bump
```

## Páginas

- Classes
- Espécies
- Caminhos
- Talentos
- Defeitos
- Equipamentos
- Itens
- Ficha do Jogador
- Guia do Jogo
