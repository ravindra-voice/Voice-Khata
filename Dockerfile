FROM nginx:alpine
COPY index.html style.css app.js logo.png /usr/share/nginx/html/
EXPOSE 80