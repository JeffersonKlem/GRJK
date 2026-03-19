# Trade Journal Pro

Aplicacao web para gerenciamento de operacoes de trade com dashboard, CRUD completo, metricas automaticas, insights de melhoria operacional e relatorios exportaveis.

## Stack

- Next.js 15 com App Router
- React 19
- TypeScript
- Tailwind CSS
- Prisma + SQLite
- Zod
- Recharts

## Funcionalidades entregues

- Dashboard com cards, graficos e filtro por periodo
- Cadastro, edicao, exclusao e visualizacao detalhada de operacoes
- Upload simples de screenshot da operacao
- Listagem com filtros, busca textual, ordenacao e paginacao
- Metricas separadas em servicos
- Insights automaticos em "Onde posso melhorar minhas operacoes"
- Relatorios tematicos por ativo, setup, horario, dia e emocao
- Exportacao CSV
- Seed com trades ficticios para teste
- Separacao entre Indice e Dolar
- Preenchimento automatico do contrato vigente por data
- Calculo automatico de pontos e resultado financeiro

## Estrutura de pastas

```text
.
|-- app/
|   |-- api/
|   |   `-- trades/
|   |-- dashboard/
|   |-- operacoes/
|   `-- relatorios/
|-- components/
|   |-- charts/
|   |-- dashboard/
|   |-- forms/
|   |-- layout/
|   |-- reports/
|   |-- trades/
|   `-- ui/
|-- hooks/
|-- lib/
|-- prisma/
|   |-- migrations/
|   |-- schema.prisma
|   `-- seed.ts
|-- public/
|   `-- uploads/
|-- services/
`-- types/
```

## Como rodar localmente

### 1. Pre-requisitos

- Node.js 20 ou superior
- npm 10 ou superior

### 2. Instalacao

```bash
npm install
copy .env.example .env
```

No macOS/Linux, use:

```bash
cp .env.example .env
```

### 3. Prisma

```bash
npm run prisma:generate
npx prisma migrate dev
npm run prisma:seed
```

### 4. Ambiente de desenvolvimento

```bash
npm run dev
```

Abra:

[http://localhost:3001](http://localhost:3001)

### 5. Producao local

```bash
npm run build
npm run start
```

Abra:

[http://localhost:3001](http://localhost:3001)

## Regras de negocio implementadas

- Operacao positiva: `resultPoints > 0`
- Operacao negativa: `resultPoints < 0`
- Operacao neutra: `resultPoints === 0`
- Taxa de acerto ignora operacoes neutras
- Payoff evita divisao por zero
- Todas as metricas tratam listas vazias
- Resultado em pontos e calculado automaticamente por entrada, saida e direcao
- Resultado financeiro e calculado automaticamente por tipo de ativo e contratos

## Organizacao da logica

- `components/`: interface e blocos visuais reutilizaveis
- `services/`: regras de negocio, metricas, insights, relatorios e contratos
- `lib/`: helpers, normalizacao, validacao e utilidades
- `types/`: tipagens centrais do dominio
- `app/`: paginas e rotas da aplicacao
- `prisma/`: schema, migration e seed

## Observacoes importantes

- A porta da aplicacao foi fixada em `3001`
- Screenshots sao salvas em `public/uploads/`
- O projeto foi estruturado para permitir futura autenticacao sem misturar isso com o dominio atual
- Os insights automaticos sao heuristicos e podem ser evoluidos facilmente em `services/insights-service.ts`
- O sistema tambem pode ser usado como PWA instalavel no celular, sem substituir a versao atual de computador

## Proximos passos sugeridos

- Adicionar autenticacao por usuario
- Criar testes para metricas e APIs
- Implementar filtros salvos
- Evoluir insights com IA ou regras mais avancadas

## Instalar como app no celular

1. Publique a aplicacao em HTTPS ou acesse pela mesma rede local a partir do celular
2. Abra a aplicacao no navegador
3. Use o botao `Instalar app` quando o navegador oferecer a instalacao

Observacao:

- o PWA compartilha o mesmo projeto atual e nao substitui seu uso normal no computador

## App mobile nativo

Foi criada uma base separada em `mobile/` para evoluir um aplicativo React Native com Expo, mantendo este projeto atual no computador.

Passos gerais:

1. manter o projeto web rodando em `http://SEU_IP:3001`
2. entrar na pasta `mobile/`
3. configurar `EXPO_PUBLIC_API_URL` no `.env`
4. rodar `npm install` e `npm run start`

Detalhes completos:

- veja [mobile/README.md](/C:/Users/Jefferson/Documents/Gerenciamento/mobile/README.md)
