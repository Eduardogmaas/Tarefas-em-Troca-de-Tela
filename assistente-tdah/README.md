# Assistente TDAH Infantil

App para ajudar pais/responsáveis a gerenciar atividades dos filhos, com
recompensa de tempo de tela (contador visual) ao concluir e ter aprovadas
as atividades cadastradas.

## Estrutura

- `apps/api` — backend Node.js + TypeScript + Express + Prisma (Postgres)
- `apps/mobile` — app React Native + Expo
- `packages/shared-types` — tipos TypeScript compartilhados entre api e mobile

## Rodando localmente

### Backend + banco (Docker)

```bash
docker compose up --build
```

A API sobe em `http://localhost:3000`. Health check: `GET /health`.

### Web (navegador) — foco principal de desenvolvimento

```bash
cd apps/mobile
cp .env.example .env        # EXPO_PUBLIC_API_URL=http://localhost:3000
npm install
npm run web                 # ou: npx expo start --web
```

O app abre em `http://localhost:8081`. Fluxo para testar tudo no mesmo navegador:

1. Tela de login → **Criar conta de responsável**.
2. Como responsável: **+ Adicionar filho** (nome, e-mail e senha do filho).
3. Toque no filho → **+ Nova atividade** (templates ou personalizada).
4. Clique em **Sair**, entre com o e-mail/senha do filho e marque **Concluí** numa atividade.
5. **Sair**, entre de novo como responsável → **Aprovações pendentes** → aprovar.
6. Toque no filho → **Ver saldo e histórico** para conferir os minutos.

Limitações na web: notificações push não existem no navegador (o app ignora isso
sem erro) e o token de login fica no `localStorage` em vez do armazenamento seguro do celular.

### Mobile (Expo Go)

```bash
cd apps/mobile
npm install
npx expo start
```

Configure a variável `EXPO_PUBLIC_API_URL` (ver `.env.example`) apontando
para a API (em emulador Android use `http://10.0.2.2:3000`, em dispositivo
físico use o IP da sua máquina na rede local).

## Papéis de usuário

- **PARENT** (responsável): cadastra filhos, cadastra atividades, aprova/rejeita
  conclusões, acompanha saldo de tela e histórico.
- **CHILD** (filho/dependente): visualiza as próprias atividades, marca como
  concluídas, acompanha o próprio saldo de tela.

## Stack

React, React Native, React Navigation, Styled Components, Expo, Node.js,
TypeScript, Prisma, Postgres, Docker, GitHub/Git.
