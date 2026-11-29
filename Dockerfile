FROM nginx:alpine
COPY index.html style.css data.js numbers.js app.js /usr/share/nginx/html/
EXPOSE 80
