# Ingressos com fila virtual

Mini-plataforma de venda de ingressos com fila virtual. É o projeto-âncora da minha trilha de arquitetura:
as decisões ficam registradas como ADRs em [arquitetura-decisoes](https://github.com/KevinLopes23/arquitetura-decisoes)
(escopo em [00-projeto-ancora.md](https://github.com/KevinLopes23/arquitetura-decisoes/blob/main/docs/00-projeto-ancora.md)).

## Stack

- Node.js 26 LTS + NestJS 12 (TypeScript, strict)
- PostgreSQL 18 (driver `pg`, sem ORM por enquanto: a escolha de acesso a dados vira ADR)
- Docker Compose para banco e API
- Vitest (testes), oxlint (lint), Prettier (formatação)

## Pré-requisitos

Node 26 LTS (`.nvmrc`), Docker com Compose v2, Git e VS Code (extensões recomendadas em `.vscode/extensions.json`). Passo a passo no Windows em [Montar o ambiente](#montar-o-ambiente-windows).

## Montar o ambiente (Windows)

Num PowerShell, uma vez só:

```powershell
winget install --id Git.Git -e
winget install --id Microsoft.VisualStudioCode -e
winget install --id Docker.DockerDesktop -e
winget install --id Schniz.fnm -e
```

Feche e abra o terminal. Depois ative o `fnm` (gerenciador de versões do Node) no PowerShell e instale o Node do projeto:

```powershell
if (-not (Test-Path $PROFILE)) { New-Item -ItemType File -Force $PROFILE }
Add-Content $PROFILE 'fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression'
. $PROFILE
fnm install 26
fnm default 26
node -v   # v26.x
```

Abra o Docker Desktop uma vez (ele pede para ativar o WSL 2 e pode pedir reinício). Por fim:

```powershell
git config --global user.name "Seu Nome"
git config --global user.email "seu-email-do-github"
git clone https://github.com/KevinLopes23/ingressos-fila-virtual.git
cd ingressos-fila-virtual
code .   # o VS Code sugere as extensões recomendadas
```

## Como rodar

Tudo no Docker:

```bash
docker compose up -d --build
curl localhost:3000/health   # {"status":"ok","database":"up"}
```

API local com hot reload e só o banco no Docker:

```bash
cp .env.example .env
npm install
docker compose up -d db
npm run start:dev
```

## Scripts

| Comando | O que faz |
|---|---|
| `npm run start:dev` | API com recarga automática |
| `npm run build` | Compila para `dist/` |
| `npm test` | Testes unitários |
| `npm run test:e2e` | Testes ponta a ponta (precisa do banco no ar) |
| `npm run lint` | oxlint |
| `npm run format` | Prettier |

## Endpoints

| Método | Rota | Resposta |
|---|---|---|
| GET | `/health` | `200 {"status":"ok","database":"up"}` ou `503` com o banco fora |

## Parar e limpar

```bash
docker compose down        # para os containers
docker compose down -v     # também apaga os dados do banco
```
