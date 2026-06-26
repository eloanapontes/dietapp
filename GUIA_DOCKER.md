# Guia de Execução com Docker 🐳

Este guia explica como rodar o projeto Diet utilizando o Docker. Ao usar o Docker, você não precisa se preocupar com a instalação do MySQL (XAMPP) ou Node.js localmente, pois tudo será executado dentro de containers isolados.

## 📋 Pré-requisitos

1.  **Docker Desktop** instalado e rodando.
2.  **VS Code** para editar o código.
3.  **DBeaver** (opcional) para visualizar o banco de dados.

---

## 🚀 Passo a Passo

### 1. Configuração do Host Local
Para que o domínio `https://meuapp.local` funcione no seu navegador, você precisa adicionar uma linha ao arquivo `hosts` do seu sistema operacional.

*   **No Windows:** Abra o Bloco de Notas como Administrador e abra o arquivo `C:\Windows\System32\drivers\etc\hosts`.
*   **No Linux/Mac:** Abra o terminal e digite `sudo nano /etc/hosts`.

Adicione a seguinte linha ao final do arquivo:
```text
127.0.0.1 meuapp.local
```

### 2. Certificados SSL (HTTPS)
O projeto está configurado para usar HTTPS. Para que o cadeado apareça como seguro, você precisaria gerar certificados. Para fins de desenvolvimento, o Docker já está configurado para procurar os certificados na pasta `nginx/certs`.
*   Se você não tiver certificados, o Nginx pode dar erro ao iniciar. Recomendo usar o comando `mkcert` para gerar certificados para `meuapp.local` e colocá-los na pasta `nginx/certs` com os nomes:
    *   `meuapp.local.pem`
    *   `meuapp.local-key.pem`

### 3. Subindo os Containers
No terminal, na raiz do projeto, execute:
```bash
docker-compose up --build
```
Este comando irá:
1.  Baixar as imagens necessárias.
2.  Compilar o Frontend.
3.  Instalar as dependências do Backend.
4.  Subir o banco de dados MySQL.

### 4. Sincronizando o Banco de Dados
Com os containers rodando, você precisa criar as tabelas no banco de dados. Execute o seguinte comando em um novo terminal:
```bash
docker exec -it dietapp-backend npm run db:sync
```
*(Opcional)* Para inserir dados de teste:
```bash
docker exec -it dietapp-backend npm run db:seed
```

### 5. Acessando a Aplicação
Abra o seu navegador e acesse:
👉 **[https://meuapp.local](https://meuapp.local)**

---

## 🛠️ Ferramentas de Apoio

### Visualizando o Banco no DBeaver
Para conectar ao banco de dados rodando no Docker pelo DBeaver:
*   **Host:** `localhost` (ou `127.0.0.1`)
*   **Porta:** `3306`
*   **Database:** `dietapp`
*   **Usuário:** `root`
*   **Senha:** `rootpassword` (conforme definido no arquivo `.env` da raiz)

### Comandos Úteis do Docker
*   `docker-compose down`: Para parar e remover os containers.
*   `docker-compose logs -f backend`: Para ver os logs do servidor backend em tempo real.
*   `docker-compose restart backend`: Para reiniciar apenas o servidor backend.

---

## ✅ O que foi corrigido?
1.  **Proteção de Rotas:** Agora você só consegue acessar as páginas internas se estiver logado.
2.  **Edição de Perfil:** O e-mail agora é bloqueado para edição, seguindo a regra de negócio.
3.  **Banco de Dados:** Corrigida a incompatibilidade de tipos nas chaves estrangeiras.
4.  **Scripts:** Adicionados scripts de sincronização e seed automatizados.
