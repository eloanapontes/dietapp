FROM nginx:1.27-alpine

# Copia a configuração do Nginx
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Copia a pasta dist que você gerou no seu PC para dentro do servidor Nginx
COPY projetofrontend/dist /usr/share/nginx/html

EXPOSE 80 443
