FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY frontend/index.html /usr/share/nginx/html

COPY nginx/default.conf ginx/conf.d/default.conf

EXPOSE 80
