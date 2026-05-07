# InspireMe - API (Back-End)

Este é o repositório Back-End do projeto **InspireMe**, uma API leve e rápida desenvolvida para fornecer citações inspiradoras.

## 💻 Sobre o Projeto

A API foi construída em Node.js utilizando o framework Express.O projeto foi arquitetado para ser simples e de alta performance, portanto, não utiliza um banco de dados externo. As citações são gerenciadas internamente através de uma estrutura de dados em array.

### 🔀 Rotas da API

- `GET /` : Rota raiz para verificação de status (Health Check).
- `GET /api/quote` : Retorna uma citação aleatória no formato JSON contendo o texto e o autor.

## 🔒 Segurança

A API foi configurada com políticas de CORS restritas.Através da variável de ambiente `CORS_ORIGIN`, a aplicação aceita requisições exclusivamente do domínio oficial do Front-End, bloqueando acessos de origens não autorizadas.

## 🚀 Arquitetura de Deploy (CI/CD)

Este repositório possui um fluxo de Integração e Entrega Contínuas automatizado.

- **Hospedagem:** Render.
- **Pipeline:** GitHub Actions (`release.yml`).
- **Gatilho (Trigger):** O deploy em produção ocorre exclusivamente de forma automatizada ao realizar o push de uma tag semântica (SemVer, ex: `v1.0.0`).
- **Autenticação:** O workflow utiliza os secrets `RENDER_API_KEY` e `SERVICE_ID` do GitHub para comunicação segura com a API do Render.
