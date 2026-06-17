# Projeto Tech Academy 6

Aplicação fullstack com foco em controle de dietas, organizada para atender a rubrica de redes, cybersegurança e automação.

## Estrutura

- `backend/`: API Node.js + Express + Sequelize
- `projetofrontend/`: React + Vite
- `docker-compose.yml`: orquestração com rede interna e Nginx como ponto exposto
- `nginx/`: configuração de HTTPS, headers e reverse proxy

## Como executar em desenvolvimento

1. Instale as dependências em `backend/` e `projetofrontend/`.
2. No frontend, rode `npm run dev`.
3. Para a entrega da rubrica, utilize o fluxo com Docker, mkcert e `meuapp.local`.

## Itens cobertos pela rubrica

- Cabeçalhos de segurança no Nginx
- HTTPS com certificado local
- Redirecionamento de HTTP para HTTPS
- Isolamento por Docker Network
- Hooks com Husky
- Testes end-to-end no frontend

## Observações

O backend não foi alterado neste pacote de trabalho. A entrega prioriza a camada de infraestrutura, automação e interface.
